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

/**
 * How long to wait for the timestamp before giving up and using device time.
 *
 * The response comes from the same origin that just served the page, so it is
 * normally tens of milliseconds. This is not a budget — it is a stop, because
 * `fetch` has none of its own.
 *
 * A request that FAILS was always handled: offline, blocked, or a stripped
 * header all reject or return early, and the catch below keeps device time. A
 * request that HANGS was not. A captive portal accepts the connection and then
 * answers nothing, and every sky page awaits this call before it resolves a
 * location at all — so a stalled socket held up the URL, the stored place, the
 * device fix, the edge guess and the search prompt behind it, and left the
 * instrument on its placeholder dashes indefinitely.
 *
 * Tighter than the 2s `placeFromEdge` allows itself, and deliberately: that
 * one is racing to avoid a permission prompt, while missing this costs at most
 * the device's own clock error. Cheap to lose, so it is not waited on for long.
 */
const SYNC_TIMEOUT_MS = 1500;

export async function syncClock(): Promise<void> {
  if (synced) return;

  // AbortController rather than AbortSignal.timeout(), for the reason given in
  // `location.ts`: the latter needs Safari 15.4, and the plain controller has
  // been everywhere since 2019.
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), SYNC_TIMEOUT_MS);

  try {
    const sentAt = Date.now();
    const res = await fetch(`${location.origin}/favicon.svg`, {
      method: 'HEAD',
      cache: 'no-store',
      signal: abort.signal,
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
    /* offline, blocked, aborted, or a host that strips the header — keep
       device time. `synced` is left false, so a later call may retry. */
  } finally {
    clearTimeout(timer);
  }
}
