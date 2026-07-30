/**
 * Clock-skew correction.
 *
 * Sun azimuth moves 0.25° per minute, so a device clock that is five minutes
 * out puts the sun mark 1.25° off — the single largest error source on the
 * page, and the one the user is least likely to suspect. A HEAD against our
 * own origin costs nothing and its `Date` header pins us to real time.
 *
 * The header only has one-second resolution and the round trip adds more, so
 * this is worth ~1s at best. That is two orders of magnitude better than the
 * drift it exists to catch.
 */

let offsetMs = 0;
let synced = false;

/** True time in ms, as best we know it. */
export const now = (): number => Date.now() + offsetMs;

/** How far the device clock is out, in ms. Positive means the device is slow. */
export const skew = (): number => offsetMs;

export const isSynced = (): boolean => synced;

export async function syncClock(): Promise<void> {
  if (synced) return;
  try {
    const sentAt = Date.now();
    const res = await fetch(`${location.origin}/favicon.svg`, {
      method: 'HEAD',
      cache: 'no-store',
    });
    const header = res.headers.get('date');
    if (!header) return;

    const serverMs = Date.parse(header);
    if (Number.isNaN(serverMs)) return;

    const receivedAt = Date.now();
    // The header was written somewhere in the middle of the round trip, so
    // compare it against the midpoint rather than either endpoint.
    const midpoint = sentAt + (receivedAt - sentAt) / 2;
    const delta = serverMs - midpoint;

    // Below a second we're inside the header's own resolution — correcting
    // there would be inventing precision that isn't in the data.
    if (Math.abs(delta) >= 1000) offsetMs = delta;
    synced = true;
  } catch {
    /* offline, blocked, or a host that strips the header — keep device time */
  }
}
