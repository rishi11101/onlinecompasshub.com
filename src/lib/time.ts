/**
 * Timezone-aware formatting.
 *
 * Every time on these pages belongs to the *place being looked at*, not to
 * the device. Someone in Delhi checking sunrise in Tokyo wants 5:42 AM JST,
 * not the 2:12 AM that the same instant reads on their own clock. So all of
 * this takes an explicit IANA zone and never falls back to the device's.
 */

/** The device's own zone — the right answer only when you're actually there. */
export const deviceTimeZone = (): string =>
  Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';

/**
 * Offset of `tz` from UTC at instant `ms`, in minutes (east positive).
 *
 * There is no direct API for this, so we format the instant in the target
 * zone, re-read those wall-clock fields as if they were UTC, and take the
 * difference. Handles DST because we ask about a specific instant.
 */
export function tzOffsetMinutes(ms: number, tz: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(new Date(ms));

  const f = (type: string): number => Number(parts.find((p) => p.type === type)?.value ?? 0);
  // hour12:false still reports midnight as "24" under some ICU builds.
  const asIfUtc = Date.UTC(f('year'), f('month') - 1, f('day'), f('hour') % 24, f('minute'), f('second'));

  // The formatted fields carry no milliseconds, so compare whole seconds.
  return (asIfUtc - Math.floor(ms / 1000) * 1000) / 60000;
}

/** UTC instant of the most recent local midnight in `tz`. */
export function startOfLocalDay(ms: number, tz: string): number {
  const off = tzOffsetMinutes(ms, tz);
  const midnightLocal = Math.floor((ms + off * 60000) / 86400000) * 86400000;
  const candidate = midnightLocal - off * 60000;

  // If a DST transition falls between `ms` and midnight, the offset we used
  // belongs to the wrong side of it. Re-resolving at the candidate settles it.
  const off2 = tzOffsetMinutes(candidate, tz);
  return off2 === off ? candidate : midnightLocal - off2 * 60000;
}

/** Local calendar date in `tz`, as an ISO yyyy-mm-dd string. */
export function localDateKey(ms: number, tz: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date(ms));
  const f = (type: string): string => parts.find((p) => p.type === type)?.value ?? '';
  return `${f('year')}-${f('month')}-${f('day')}`;
}

/** Locale-respecting clock time — 12h or 24h follows the user's own setting. */
export function formatTime(ms: number, tz: string): string {
  return new Intl.DateTimeFormat(undefined, {
    timeZone: tz,
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(ms));
}

/** Short zone label for the place, e.g. "JST" or "GMT+5:30". */
export function formatZoneLabel(ms: number, tz: string): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    timeZoneName: 'short',
  }).formatToParts(new Date(ms));
  return parts.find((p) => p.type === 'timeZoneName')?.value ?? '';
}

/** "13h 42m" — day length and similar spans. */
export function formatDuration(ms: number): string {
  const total = Math.round(ms / 60000);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}
