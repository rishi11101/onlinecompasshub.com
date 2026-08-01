/**
 * Where the user is looking from.
 *
 * A place needs four things before the sun maths mean anything: coordinates,
 * an IANA timezone (so times read correctly for *that* place, not the
 * device's), and ground elevation (which moves sunrise by a couple of minutes
 * per hundred metres). Open-Meteo's geocoder returns all four in one call and
 * needs no API key — which matters on a static site, where any key would ship
 * in the bundle for anyone to lift.
 */

import { deviceTimeZone } from './time.ts';

export interface Place {
  lat: number;
  lon: number;
  /** Human label: "Tokyo, Japan", or a coordinate string when unnamed. */
  name: string;
  /** IANA zone, e.g. "Asia/Tokyo". */
  timezone: string;
  /** Ground elevation in metres. 0 when unknown. */
  elevation: number;
  /** Came from the device's own sensor, so worth trusting over a search hit. */
  precise?: boolean;
  /**
   * The zone is the device's, not this place's — true for pasted coordinates,
   * where nothing available can resolve a point to a timezone. Every time on
   * the page is then in the WRONG zone, so the UI has to say so out loud.
   */
  assumedZone?: boolean;
  /**
   * Came from the network edge rather than from the user or a sensor, so it is
   * a city-level guess: right town, not right street, and wrong entirely
   * behind a VPN. Good enough to fill the instrument on arrival, not good
   * enough to present as fact — the UI labels it.
   */
  approximate?: boolean;
}

const GEOCODE = 'https://geocoding-api.open-meteo.com/v1/search';
const ELEVATION = 'https://api.open-meteo.com/v1/elevation';

const PLACE_KEY = 'och:place';
const RECENTS_KEY = 'och:recents';
const MAX_RECENTS = 5;

/* ------------------------------------------------------------ formatting */

/**
 * Hemisphere letters, from the page's dictionary.
 *
 * These are the initials of the direction words, so they are language and not
 * notation: a Spanish page writes O for oeste where English writes W, and an
 * Indonesian one writes U/S/T/B throughout.
 */
export interface Hemispheres {
  north: string;
  south: string;
  east: string;
  west: string;
}

export const formatCoords = (lat: number, lon: number, h: Hemispheres): string =>
  `${Math.abs(lat).toFixed(4)}°${lat >= 0 ? h.north : h.south}, ${Math.abs(lon).toFixed(4)}°${lon >= 0 ? h.east : h.west}`;

const isFiniteIn = (v: number, limit: number): boolean => Number.isFinite(v) && Math.abs(v) <= limit;

/** Parse a query value, mapping missing and blank to NaN rather than 0. */
const numeric = (raw: string | null): number =>
  raw === null || raw.trim() === '' ? Number.NaN : Number(raw);

/**
 * Metres above sea level, kept inside the range a person can actually stand
 * at. The horizon dip goes as √h, so an unchecked query string was enough to
 * break the maths outright: `?elev=1000000` depresses the horizon by 34.7°,
 * which put the Sun above it around the clock and had the page announce
 * midnight sun in London.
 */
const ELEVATION_LIMIT = 9000;
const cleanElevation = (v: number): number =>
  Number.isFinite(v) ? Math.min(Math.max(v, 0), ELEVATION_LIMIT) : 0;

export const isValidPlace = (p: Partial<Place> | null): p is Place =>
  !!p &&
  typeof p.timezone === 'string' &&
  p.timezone.length > 0 &&
  isFiniteIn(p.lat as number, 90) &&
  isFiniteIn(p.lon as number, 180);

/* -------------------------------------------------------------- URL state */

/**
 * Shareable state. A URL that carries the place means a link to "sunset in
 * Reykjavík" opens showing Reykjavík, which is the whole point of sharing one.
 */
export function placeFromUrl(hemi: Hemispheres, search: string = location.search): Place | null {
  const q = new URLSearchParams(search);
  // Number(null) and Number('') are both 0, and 0 is a legitimate latitude —
  // so a bare /sun-position would otherwise resolve to Null Island instead of
  // asking where the user is. Absence has to be checked before parsing.
  const lat = numeric(q.get('lat'));
  const lon = numeric(q.get('lon'));
  if (!isFiniteIn(lat, 90) || !isFiniteIn(lon, 180)) return null;

  const tz = q.get('tz') || deviceTimeZone();
  const known = isKnownTimeZone(tz);
  const place: Place = {
    lat,
    lon,
    name: q.get('name') || formatCoords(lat, lon, hemi),
    timezone: known ? tz : deviceTimeZone(),
    elevation: cleanElevation(Number(q.get('elev'))),
    // A link that carried no usable zone falls back to the reader's own, which
    // is the same wrong-times trap that pasted coordinates have.
    assumedZone: !known,
  } satisfies Place;
  return place;
}

export function placeToQuery(p: Place): string {
  const q = new URLSearchParams({
    lat: p.lat.toFixed(4),
    lon: p.lon.toFixed(4),
    tz: p.timezone,
    name: p.name,
  });
  if (p.elevation) q.set('elev', Math.round(p.elevation).toString());
  return q.toString();
}

/** A zone string from a URL is user input, so it has to be checked. */
function isKnownTimeZone(tz: string): boolean {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/* ---------------------------------------------------------------- storage */

export function loadPlace(): Place | null {
  try {
    const raw = localStorage.getItem(PLACE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Place>;
    return isValidPlace(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function savePlace(p: Place): void {
  try {
    localStorage.setItem(PLACE_KEY, JSON.stringify(p));
    if (!p.precise) {
      const kept = loadRecents().filter((r) => r.name !== p.name);
      kept.unshift(p);
      localStorage.setItem(RECENTS_KEY, JSON.stringify(kept.slice(0, MAX_RECENTS)));
    }
  } catch {
    /* private mode, or storage full — the tool still works, just forgetfully */
  }
}

export function loadRecents(): Place[] {
  try {
    const raw = localStorage.getItem(RECENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Partial<Place>[];
    return Array.isArray(parsed) ? parsed.filter(isValidPlace) : [];
  } catch {
    return [];
  }
}

/* -------------------------------------------------------------- geocoding */

interface GeocodeHit {
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  timezone?: string;
  country?: string;
  admin1?: string;
}

/** "Kyoto, Kyoto, Japan" reads badly, so drop a region that repeats the name. */
function labelFor(hit: GeocodeHit): string {
  const parts = [hit.name];
  if (hit.admin1 && hit.admin1 !== hit.name) parts.push(hit.admin1);
  if (hit.country) parts.push(hit.country);
  return parts.join(', ');
}

/**
 * `language` is the page's, not English.
 *
 * Open-Meteo returns localized place names, so a French page asking for
 * "Allemagne" gets French labels back — "Munich, Bavière, Allemagne" rather
 * than "Munich, Bavaria, Germany". Without it a translated page would fill its
 * one user-visible piece of fetched data with English.
 */
export async function searchPlaces(
  query: string,
  language: string,
  signal?: AbortSignal,
): Promise<Place[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  const url = `${GEOCODE}?name=${encodeURIComponent(q)}&count=6&language=${encodeURIComponent(language)}&format=json`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Geocoding failed (${res.status})`);

  const data = (await res.json()) as { results?: GeocodeHit[] };
  // The API omits `results` entirely on no match rather than sending [].
  if (!data.results?.length) return [];

  return data.results.map((hit) => ({
    lat: hit.latitude,
    lon: hit.longitude,
    name: labelFor(hit),
    timezone: hit.timezone && isKnownTimeZone(hit.timezone) ? hit.timezone : 'UTC',
    elevation: hit.elevation ?? 0,
  }));
}

/* ------------------------------------------------------------- the device */

/** Has the user already granted location, so we can skip the prompt? */
export async function geolocationAlreadyGranted(): Promise<boolean> {
  if (!('permissions' in navigator)) return false;
  try {
    const status = await navigator.permissions.query({ name: 'geolocation' });
    return status.state === 'granted';
  } catch {
    return false;
  }
}

async function lookupElevation(lat: number, lon: number): Promise<number> {
  try {
    const res = await fetch(`${ELEVATION}?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}`);
    if (!res.ok) return 0;
    const data = (await res.json()) as { elevation?: number[] };
    return data.elevation?.[0] ?? 0;
  } catch {
    // Sea level is the conventional assumption and costs ~2 min at 100 m.
    return 0;
  }
}

/**
 * Build a place from bare coordinates.
 *
 * Elevation can be looked up, but nothing here can resolve a timezone from a
 * point — that needs a boundary dataset far too large to ship. So this uses
 * the device's zone, which is right when you're standing there and wrong for
 * a coordinate pasted from the other side of the world. The UI shows the zone
 * it settled on so the discrepancy is visible rather than silent.
 */
export async function placeFromCoords(
  lat: number,
  lon: number,
  hemi: Hemispheres,
  precise = false,
): Promise<Place> {
  return {
    lat,
    lon,
    name: formatCoords(lat, lon, hemi),
    timezone: deviceTimeZone(),
    elevation: cleanElevation(await lookupElevation(lat, lon)),
    precise,
    // Right when you are standing here, wrong for a coordinate pasted from the
    // other side of the world — and `precise` is exactly how we tell those
    // apart, since the device's own fix is by definition in the device's zone.
    assumedZone: !precise,
  };
}

/* ---------------------------------------------------------------- the edge */

/** Served by the Worker in front of these pages. Absent anywhere else. */
const EDGE = '/api/where';

/**
 * How long to wait for the edge before giving up and asking the user.
 *
 * The response comes from the same node that just served the page, so it is
 * normally tens of milliseconds; two seconds is slack for a bad mobile
 * connection, not a budget. It exists because `fetch` has no timeout of its
 * own: a Worker that accepts the connection and then never answers would
 * otherwise block startup forever and leave the page on an empty dial. Giving
 * up costs nothing worse than the location prompt that used to be there.
 */
const EDGE_TIMEOUT_MS = 2000;

/**
 * A city-level guess from the request itself.
 *
 * Cloudflare tags every request with an approximate origin, so this needs no
 * permission prompt, no sensor and no third party — the data is already in the
 * connection. It exists so the instrument arrives populated instead of blank.
 *
 * Returns null freely: the route is missing in local dev and on any other
 * host, Cloudflare omits geo for some address ranges, and a VPN makes it
 * meaningless. Every one of those falls back to asking, which is why nothing
 * here ever substitutes a default coordinate for a missing one.
 *
 * Elevation is deliberately left at 0 rather than costing another round trip:
 * it moves sunrise by about two minutes per hundred metres, which is noise
 * beside the city-level error already baked into the guess. Picking a real
 * location brings the real elevation with it.
 */
export async function placeFromEdge(hemi: Hemispheres): Promise<Place | null> {
  // AbortController rather than AbortSignal.timeout(): the latter needs
  // Safari 15.4, and there is no reason to drop the guess on an older browser
  // when the plain controller has been everywhere since 2019.
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), EDGE_TIMEOUT_MS);

  try {
    const res = await fetch(EDGE, { signal: abort.signal, cache: 'no-store' });
    if (res.status !== 200) return null;

    const d = (await res.json()) as Partial<{ lat: number; lon: number; name: string; timezone: string }>;
    // Re-validated here rather than trusted: the page should not be able to
    // plot a coordinate just because something answered on that route.
    const lat = Number(d.lat);
    const lon = Number(d.lon);
    if (!isFiniteIn(lat, 90) || !isFiniteIn(lon, 180)) return null;
    if (!d.timezone || !isKnownTimeZone(d.timezone)) return null;

    return {
      lat,
      lon,
      name: d.name || formatCoords(lat, lon, hemi),
      timezone: d.timezone,
      elevation: 0,
      approximate: true,
    };
  } catch {
    // Offline, blocked, timed out, or not deployed behind the Worker.
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function locateDevice(hemi: Hemispheres): Promise<Place> {
  if (!('geolocation' in navigator)) throw new Error('This browser has no location support.');

  const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: false,
      timeout: 12000,
      maximumAge: 600000,
    });
  });

  // GPS altitude is usually null and, when present, is height above the
  // ellipsoid rather than the terrain. The lookup is the better source.
  return placeFromCoords(pos.coords.latitude, pos.coords.longitude, hemi, true);
}
