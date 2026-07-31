/**
 * Generic rise/set solver.
 *
 * Rather than transcribing a closed-form sunrise equation — which hard-codes
 * the Sun's motion and quietly breaks for the Moon — this brackets sign
 * changes of (altitude − target) across the day and bisects them. The body
 * only has to say where it is at a given instant.
 *
 * That buys three things: the Moon reuses it untouched despite moving 13× as
 * fast, every twilight threshold is the same call with a different number,
 * and the awkward cases (a Sun that never sets, a Moon that skips a rise)
 * fall out as "no crossing found" instead of NaN.
 *
 * Cost is ~720 position evaluations per day at the default step. That is
 * microseconds, and it is paid once per location change, not per frame.
 */

/** Geometric altitude in degrees at an instant. Refraction is NOT applied — * every threshold below is defined against the true altitude. */
export type AltitudeAt = (ms: number) => number;

export interface DayScan {
  readonly start: number;
  readonly step: number;
  readonly values: Float64Array;
  readonly altAt: AltitudeAt;
}

/**
 * Sample altitude across a window once, so every threshold can be resolved
 * from the same pass.
 *
 * A 2-minute step cannot skip a crossing for the Sun (0.25°/min at most) or
 * the Moon (~0.27°/min), even where they graze the horizon at high latitude.
 */
export function scanDay(altAt: AltitudeAt, start: number, end: number, step = 120000): DayScan {
  const count = Math.ceil((end - start) / step) + 1;
  const values = new Float64Array(count);
  for (let i = 0; i < count; i++) values[i] = altAt(start + i * step);
  return { start, step, values, altAt };
}

export interface Events {
  /** Upward crossing of the target — first of the window. */
  rise: number | null;
  /** Downward crossing — first of the window. */
  set: number | null;
  /** Never dropped to the target: polar day, or a circumpolar Moon. */
  alwaysAbove: boolean;
  /** Never reached it: polar night. */
  alwaysBelow: boolean;
}

/**
 * Narrow a bracketed crossing to the second.
 *
 * ~11 halvings clear the 2-minute bracket; the cap is slack for safety.
 */
function bisect(altAt: AltitudeAt, target: number, lo: number, hi: number): number {
  let a = lo;
  let b = hi;
  let fa = altAt(a) - target;

  for (let i = 0; i < 40 && b - a > 1000; i++) {
    const m = (a + b) / 2;
    const fm = altAt(m) - target;
    if (fa < 0 === fm < 0) {
      a = m;
      fa = fm;
    } else {
      b = m;
    }
  }
  return Math.round((a + b) / 2);
}

/**
 * Rise and the set that *ends the same daylight period*.
 *
 * Taking the first rise and the first set independently breaks near the
 * solstice at high latitude: Reykjavík on 21 June sets at 00:04 and rises
 * again at 02:55, so the first set of the calendar day belongs to the
 * previous night and `set − rise` comes out negative.
 *
 * So `scan` should cover roughly two days, `dayEnd` marks the local day the
 * answer belongs to, and the set is taken as the first one *after* the rise —
 * which is why a published table lists that day as "sunset 00:04 (+1)".
 */
export interface EventOptions {
  /**
   * Pair the set with the rise that precedes it (the default), rather than
   * reporting whichever set falls on the calendar day.
   *
   * Right for the Sun, where the pair defines day length. Wrong for the Moon:
   * it rises ~50 minutes later each day, so a date routinely carries a set in
   * the morning and a rise at night belonging to *different* passes, and
   * published tables list both against that date.
   */
  pair?: boolean;
}

export interface Crossings {
  /** Upward crossings of the target, in order, across the whole scan window. */
  ups: number[];
  /** Downward crossings, likewise. */
  downs: number[];
}

/**
 * Every crossing of `target` in the scanned window.
 *
 * Exposed separately from `eventsFor` because the two callers want different
 * slices of it: the stat rows want the ones belonging to the local day, while
 * a "sets in 3h 20m" countdown wants the next one after *now*, which is
 * routinely tomorrow's.
 */
export function crossings(scan: DayScan, target: number): Crossings {
  const { values, start, step, altAt } = scan;
  const ups: number[] = [];
  const downs: number[] = [];

  for (let i = 1; i < values.length; i++) {
    const before = values[i - 1] - target;
    const after = values[i] - target;
    if (before < 0 === after < 0) continue;
    const t = bisect(altAt, target, start + (i - 1) * step, start + i * step);
    (after > before ? ups : downs).push(t);
  }

  return { ups, downs };
}

export function eventsFor(
  scan: DayScan,
  target: number,
  dayEnd: number,
  { pair = true }: EventOptions = {},
): Events {
  const { values, start, step } = scan;
  const { ups, downs } = crossings(scan, target);

  const rise = ups.find((t) => t < dayEnd) ?? null;
  const set =
    pair && rise !== null
      ? (downs.find((t) => t > rise) ?? null)
      : (downs.find((t) => t < dayEnd) ?? null);

  // "Always" is a statement about the local day, not the padded scan window.
  const lastIndex = Math.min(values.length - 1, Math.ceil((dayEnd - start) / step));
  let above = 0;
  let below = 0;
  for (let i = 0; i <= lastIndex; i++) {
    if (values[i] > target) above++;
    else below++;
  }

  const quiet = rise === null && set === null;
  return {
    rise,
    set,
    alwaysAbove: quiet && below === 0,
    alwaysBelow: quiet && above === 0,
  };
}

export interface Culmination {
  time: number;
  altitude: number;
  /**
   * The peak sat on the edge of the window, so it is the highest point
   * *sampled* rather than a genuine meridian crossing.
   *
   * The Sun always transits once per local day, so this is never set for it.
   * The Moon transits ~50 minutes later each day and therefore skips a
   * calendar day about once a month — on those days the highest sampled
   * altitude is just the window boundary, and reporting it as "highest point"
   * would be a quiet lie.
   */
  clamped: boolean;
}

/**
 * Highest point of the window — solar noon, or the Moon's transit.
 *
 * Altitude is unimodal around its peak, so a ternary search on the bracket
 * either side of the coarse maximum converges without derivatives.
 */
/** Narrow a bracketed peak by ternary search — no derivatives needed. */
function refinePeak(altAt: AltitudeAt, lo: number, hi: number): { time: number; altitude: number } {
  let a = lo;
  let b = hi;
  for (let i = 0; i < 40 && b - a > 1000; i++) {
    const m1 = a + (b - a) / 3;
    const m2 = b - (b - a) / 3;
    if (altAt(m1) < altAt(m2)) a = m1;
    else b = m2;
  }
  const time = Math.round((a + b) / 2);
  return { time, altitude: altAt(time) };
}

export function culmination(scan: DayScan, before = Infinity): Culmination {
  const { values, start, step, altAt } = scan;

  // The scan may run past midnight so rises and sets can be paired, but the
  // day's peak must not be allowed to come from tomorrow.
  const lastIndex = Math.min(values.length - 1, Math.floor((before - start) / step));

  // The transit is the first INTERIOR peak, which is not always the highest
  // point in the window. On a day whose transit falls just after midnight,
  // the Moon can be climbing toward an even higher transit as the day ends —
  // a plain global maximum picks that boundary instead, throws away the real
  // crossing, and reports the day as having no transit at all.
  for (let i = 1; i < lastIndex; i++) {
    if (values[i] >= values[i - 1] && values[i] > values[i + 1]) {
      return { ...refinePeak(altAt, start + (i - 1) * step, start + (i + 1) * step), clamped: false };
    }
  }

  // No interior peak: the body rose or fell monotonically across the whole
  // window, so no meridian crossing happened inside it.
  let best = 0;
  for (let i = 1; i <= lastIndex; i++) if (values[i] > values[best]) best = i;
  const time = start + best * step;
  return { time, altitude: altAt(time), clamped: true };
}
