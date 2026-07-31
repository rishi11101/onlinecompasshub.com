/**
 * Turns Cloudflare's per-request geo fields into the payload the pages consume.
 *
 * Split out from the fetch handler so it can be tested in plain Node — the
 * Workers runtime has no build for every dev machine, and the part worth
 * testing is this mapping, not the routing around it.
 */

/** The subset of `request.cf` this uses. Every field is optional in practice. */
export interface EdgeGeo {
  city?: string;
  region?: string;
  country?: string;
  timezone?: string;
  /** Cloudflare sends these as STRINGS, and sometimes not at all. */
  latitude?: string | number;
  longitude?: string | number;
}

export interface EdgePlace {
  lat: number;
  lon: number;
  /** "Mumbai, Maharashtra, IN" — whatever parts Cloudflare actually supplied. */
  name: string;
  /** IANA zone, e.g. "Asia/Kolkata". */
  timezone: string;
}

const num = (v: string | number | undefined): number =>
  typeof v === 'number' ? v : v === undefined || v.trim() === '' ? Number.NaN : Number(v);

const inRange = (v: number, limit: number): boolean => Number.isFinite(v) && Math.abs(v) <= limit;

/**
 * A label from whatever Cloudflare gave us.
 *
 * Region is dropped when it repeats the city — "Singapore, Singapore, SG" reads
 * badly — matching how the geocoder's own labels are built.
 */
function labelFor(geo: EdgeGeo): string | null {
  const parts: string[] = [];
  if (geo.city) parts.push(geo.city);
  if (geo.region && geo.region !== geo.city) parts.push(geo.region);
  if (geo.country && geo.country !== geo.city) parts.push(geo.country);
  return parts.length ? parts.join(', ') : null;
}

/**
 * `null` whenever the request cannot support a usable guess.
 *
 * That is not an edge case to code around — it is normal. Cloudflare omits geo
 * for some IP ranges, `wrangler dev` supplies none of it by default, and any
 * other host supplies none of it ever. The pages fall back to asking, so the
 * only wrong move here would be inventing a coordinate.
 */
export function edgePlaceFrom(geo: EdgeGeo | undefined): EdgePlace | null {
  if (!geo) return null;

  const lat = num(geo.latitude);
  const lon = num(geo.longitude);
  if (!inRange(lat, 90) || !inRange(lon, 180)) return null;

  // 0,0 is Null Island — the sea off Ghana, and the classic tell of a
  // placeholder record rather than a real fix.
  if (lat === 0 && lon === 0) return null;

  const timezone = geo.timezone;
  if (!timezone) return null;

  const name = labelFor(geo);
  if (!name) return null;

  return { lat, lon, name, timezone };
}

/** JSON, never cached: this response differs per visitor. */
export function whereResponse(geo: EdgeGeo | undefined): Response {
  const place = edgePlaceFrom(geo);

  // 204 carries no body by spec, so nothing is serialised when there is no
  // guess to give. The client treats any non-200 as "ask the user instead".
  return new Response(place ? JSON.stringify(place) : null, {
    status: place ? 200 : 204,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      /* The single most important header here. These pages are static and
         cached at the edge; if this response were cacheable the first
         visitor's city would be served to everyone behind the same PoP. */
      'cache-control': 'no-store, no-cache, must-revalidate',
      /* Same reason, for any proxy that ignores cache-control. */
      vary: '*',
    },
  });
}
