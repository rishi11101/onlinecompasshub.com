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
}

const GEOCODE = 'https://geocoding-api.open-meteo.com/v1/search';
const ELEVATION = 'https://api.open-meteo.com/v1/elevation';

const PLACE_KEY = 'och:place';
const RECENTS_KEY = 'och:recents';
const MAX_RECENTS = 5;

/* ------------------------------------------------------------ formatting */

export const formatCoords = (lat: number, lon: number): string =>
  `${Math.abs(lat).toFixed(4)}°${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(4)}°${lon >= 0 ? 'E' : 'W'}`;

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
export function placeFromUrl(search: string = location.search): Place | null {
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
    name: q.get('name') || formatCoords(lat, lon),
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

export async function searchPlaces(query: string, signal?: AbortSignal): Promise<Place[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  const url = `${GEOCODE}?name=${encodeURIComponent(q)}&count=6&language=en&format=json`;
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
export async function placeFromCoords(lat: number, lon: number, precise = false): Promise<Place> {
  return {
    lat,
    lon,
    name: formatCoords(lat, lon),
    timezone: deviceTimeZone(),
    elevation: cleanElevation(await lookupElevation(lat, lon)),
    precise,
    // Right when you are standing here, wrong for a coordinate pasted from the
    // other side of the world — and `precise` is exactly how we tell those
    // apart, since the device's own fix is by definition in the device's zone.
    assumedZone: !precise,
  };
}

export async function locateDevice(): Promise<Place> {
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
  return placeFromCoords(pos.coords.latitude, pos.coords.longitude, true);
}
