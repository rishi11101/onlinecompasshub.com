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

/**
 * UTC instant of local midnight on a given calendar date in `tz`.
 *
 * Noon UTC on the requested date is only guaranteed to fall on that same date
 * for zones inside ±12; Kiritimati (+14) and Baker Island (−12) push it onto
 * the neighbouring day. So the guess is walked a day at a time until the local
 * date matches — ISO date strings compare correctly as plain strings, which is
 * the whole reason this format is used as the key.
 */
export function startOfLocalDate(dateKey: string, tz: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  let guess = Date.UTC(y, m - 1, d, 12, 0, 0);

  for (let i = 0; i < 3; i++) {
    const key = localDateKey(guess, tz);
    if (key === dateKey) break;
    guess += (key < dateKey ? 1 : -1) * 86400000;
  }
  return startOfLocalDay(guess, tz);
}

/** Shift an ISO date key by whole calendar days, without touching a zone. */
export function addLocalDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const shifted = new Date(Date.UTC(y, m - 1, d + days));
  return shifted.toISOString().slice(0, 10);
}

/** Is this ISO date key a real calendar date, and inside the supported range? */
export function isValidDateKey(key: string | null): key is string {
  if (!key || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  const [y, m, d] = key.split('-').map(Number);
  if (y < MIN_YEAR || y > MAX_YEAR) return false;
  // Round-tripping catches 31 February and friends, which the regex allows.
  const probe = new Date(Date.UTC(y, m - 1, d));
  return probe.toISOString().slice(0, 10) === key;
}

/**
 * Outside this the ΔT polynomials become extrapolation and the Meeus series
 * lose the accuracy the rest of the site is built on. Well beyond any date a
 * person is realistically checking sunrise for.
 */
export const MIN_YEAR = 1900;
export const MAX_YEAR = 2100;

/**
 * Every formatter below takes the PAGE's locale explicitly.
 *
 * They used to pass `undefined`, which resolves to the browser's locale — so a
 * Spanish page opened in a German browser rendered its dates in German. The
 * page's language is a property of the page, not of the reader, and passing it
 * is the only way to say so.
 */

/** "Fri, 31 Jul 2026" — the date being viewed, in the place's own zone. */
export function formatDateLabel(ms: number, tz: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    timeZone: tz,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(ms));
}

/**
 * Clock time. Whether it comes out 12- or 24-hour follows the locale's own
 * convention, which is the right default in both directions — an English page
 * says 5:42 PM and a German one 17:42 without either being configured.
 */
export function formatTime(ms: number, tz: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    timeZone: tz,
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(ms));
}

/** Short zone label for the place, e.g. "JST" or "GMT+5:30". */
export function formatZoneLabel(ms: number, tz: string, locale: string): string {
  const parts = new Intl.DateTimeFormat(locale, {
    timeZone: tz,
    timeZoneName: 'short',
  }).formatToParts(new Date(ms));
  return parts.find((p) => p.type === 'timeZoneName')?.value ?? '';
}

/** The two forms a span can take, from the locale's dictionary. */
export interface DurationForms {
  /** Both parts, with `{h}` and `{m}` placeholders. */
  hoursMinutes: string;
  /** Under an hour, with `{m}`. */
  minutes: string;
}

/**
 * "13h 42m" — day length and similar spans.
 *
 * Built from a template rather than concatenation because the unit is not
 * always a suffix and not always a letter: German wants "13 Std. 42 Min.",
 * Japanese "13時間42分". The sub-hour case is separate because "0h 42m" is not
 * something anyone writes in any language.
 */
export function formatDuration(ms: number, forms: DurationForms): string {
  const total = Math.round(ms / 60000);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h > 0
    ? forms.hoursMinutes.replace('{h}', String(h)).replace('{m}', String(m))
    : forms.minutes.replace('{m}', String(m));
}
