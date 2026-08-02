/**
 * Heading maths.
 *
 * Everything here works in *magnetic* degrees, 0 = north, increasing clockwise.
 * True north is only ever derived at the edge, by adding declination.
 */

const DEG = 180 / Math.PI;
const RAD = Math.PI / 180;

/** Normalise any angle into [0, 360). */
export const norm360 = (d: number): number => ((d % 360) + 360) % 360;

/** Signed shortest angular distance from `a` to `b`, in [-180, 180). */
export const shortestDelta = (a: number, b: number): number =>
  ((b - a + 540) % 360) - 180;

/** Which of the 16 points a heading falls in. 0 is north, clockwise. */
export const cardinalIndex = (deg: number): number => Math.round(norm360(deg) / 22.5) % 16;

/**
 * 16-point label for a heading, from a caller-supplied set.
 *
 * The labels are a parameter rather than a constant because they are language,
 * not maths. Spanish and French write O where English writes W; German writes
 * O where English writes E, so the same glyph means opposite directions one
 * border apart. Indonesian drops the Latin initials entirely (U/T/S/B). A
 * compass that hard-codes one alphabet is a compass that points wrong in
 * another language.
 *
 * The same function serves both the abbreviations on the dial and the
 * spelled-out names in the sun and moon readouts — both are 16-point arrays,
 * and "West-northwest" is what someone standing outside can act on where 287°
 * is not, unless they already think in bearings.
 */
export const cardinalOf = (deg: number, labels: readonly string[]): string =>
  labels[cardinalIndex(deg)] ?? '';

/**
 * Tilt-compensated compass heading from DeviceOrientationEvent Euler angles.
 *
 * The W3C rotation is intrinsic Z-X'-Y'' (alpha, beta, gamma), giving
 *   R = Rz(a)·Rx(b)·Ry(g)
 * in a world frame of +X east, +Y north, +Z up.
 *
 * The naive `360 - alpha` that most web compasses use is the horizontal
 * projection of the device's +Y (top edge) axis. That is correct while the
 * phone is flat, but its horizontal component collapses to zero as the phone
 * is raised upright — which is exactly how people hold a phone to sight a
 * bearing. There the meaningful direction is the device's -Z axis (where the
 * rear camera points).
 *
 * So we compute both, with magnitudes |cos b| and sqrt(sin²g + sin²b·cos²g),
 * and CROSS-FADE between them by relative confidence.
 *
 * Picking whichever was larger — the obvious thing, and what this used to do —
 * put a step discontinuity exactly where the two swap over. The size of the
 * step is how much the axes disagree at that moment, which grows with roll:
 * 14° at 10° of roll, 41° at 30°, 90° with the phone on its side. A 0.05°
 * change in tilt would swing the needle 41°, which on a compass reads as the
 * instrument being broken. Fading removes the seam without changing either
 * endpoint — flat still uses the top edge, upright still uses the camera.
 *
 * Returns null when the device is oriented such that neither axis yields a
 * usable horizontal direction.
 */
export function headingFromEuler(
  alpha: number,
  beta: number,
  gamma: number,
): number | null {
  const a = alpha * RAD;
  const b = beta * RAD;
  const g = gamma * RAD;

  const sa = Math.sin(a), ca = Math.cos(a);
  const sb = Math.sin(b), cb = Math.cos(b);
  const sg = Math.sin(g), cg = Math.cos(g);

  // Device +Y (top edge) in world coords → (east, north)
  const topE = -sa * cb;
  const topN = ca * cb;
  const topMag = Math.abs(cb);

  // Device -Z (rear camera) in world coords → (east, north)
  const backE = -(ca * sg + sa * sb * cg);
  const backN = -(sa * sg - ca * sb * cg);
  const backMag = Math.hypot(sg, sb * cg);

  const total = topMag + backMag;
  if (total < 1e-6) return null;

  // Blend in ANGLE space, not by summing the vectors: past vertical the two
  // axes point opposite ways, and a vector sum would cancel to nothing there.
  const topH = Math.atan2(topE, topN);
  const backH = Math.atan2(backE, backN);

  // The fade is deliberately confined to a narrow band either side of the
  // crossover. Spreading it across the whole range would change the answer in
  // poses that were never ambiguous — a phone lying flat but rolled 45° has a
  // top edge that is still perfectly horizontal, and it should read straight
  // off that edge, exactly as before. Outside the band this returns bit-for-bit
  // what picking the larger axis returned; inside it, the seam is gone.
  const raw = clamp01((backMag / total - 0.5 + CROSSOVER_BAND) / (2 * CROSSOVER_BAND));
  const w = raw * raw * (3 - 2 * raw);

  // Shortest way round, so the fade never takes the long path through south.
  const delta = ((backH - topH + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
  return norm360((topH + delta * w) * DEG);
}

/** Half-width of the cross-fade, as a fraction of backMag/(topMag+backMag). */
const CROSSOVER_BAND = 0.06;

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Circular low-pass filter.
 *
 * Averaging degrees directly is wrong across the 359°/0° seam — the mean of
 * 359 and 1 is 180, pointing due south. Filtering the unit vector instead
 * makes the wrap-around a non-event.
 */
export class AngleSmoother {
  private x = 0;
  private y = 0;
  private primed = false;
  private readonly k: number;

  constructor(k = 0.25) {
    this.k = k;
  }

  push(deg: number): number {
    const r = deg * RAD;
    const sx = Math.sin(r);
    const sy = Math.cos(r);

    if (!this.primed) {
      this.x = sx;
      this.y = sy;
      this.primed = true;
    } else {
      this.x += (sx - this.x) * this.k;
      this.y += (sy - this.y) * this.k;
    }

    return norm360(Math.atan2(this.x, this.y) * DEG);
  }

  reset(): void {
    this.primed = false;
  }
}

/**
 * Scores how much of the orientation sphere the device has been through.
 *
 * Magnetometer calibration needs samples from many attitudes — that is the
 * whole reason for the figure-8. The browser never exposes raw magnetometer
 * readings (`Magnetometer` is flag-gated in Chrome and absent in Safari), so
 * we cannot watch the OS solve its ellipsoid. What we *can* do is watch the
 * device's own attitude and measure whether the user has covered enough
 * ground, which turns "wave your phone until something happens" into a task
 * with a visible finish line.
 *
 * The screen normal (device +Z) in world coordinates is binned onto a coarse
 * sphere: a cap at each pole plus 8 azimuth sectors × 2 elevation bands.
 */
export class OrientationCoverage {
  private readonly seen = new Set<string>();
  private readonly target: number;
  private readonly sweeps: number;

  /** Bin the previous sample fell in, for counting crossings between them. */
  private lastBin = '';
  /** How many times the device has passed from one bin into another. */
  private crossings = 0;

  /**
   * Two gates, and BOTH have to be cleared. They do different jobs: `target`
   * says the gesture had the right SHAPE, `sweeps` says it lasted.
   *
   * Breadth alone was the bug. Six bins is about two thirds of ONE lap, so the
   * overlay declared itself finished roughly a second after it opened —
   * before the user had really done anything, and long before sensor fusion
   * could re-solve anything. It looked like the guide was refusing to stay up.
   *
   * `sweeps` fixes that: crossings BETWEEN bins, which only a device actually
   * being moved accumulates. Counted rather than timed on purpose — a clock
   * runs down just as happily with the phone face-up on a desk, which is the
   * one thing that definitely does not calibrate it.
   *
   * `target` then had to come DOWN, which is the counter-intuitive half. 18
   * bins exist but a figure-8 reaches far fewer, because it is performed in
   * one general attitude: simulated at 60 Hz across lap times of 1.5–3 s and
   * yaw amplitudes of 30–85°, the variants land between 5 and 10 distinct
   * bins. At 6 the small tilted figure-8 tops out at 5 and could NEVER
   * finish — the same unreachable-target trap that once left the ring stuck
   * at "Keep going… 88%". 4 sits a full bin below the worst real gesture.
   *
   * It still excludes everything it needs to, because the degenerate motions
   * are nowhere near: motionless, a phone spun flat on a table and rolling it
   * side to side all score 1 bin, and nodding it back and forth — the one
   * that racks up crossings without being a figure-8 — reaches only 3.
   *
   * Measured completion, both gates in force: 2.2 s for a big vigorous
   * figure-8, 3.0–3.8 s for an ordinary one, 7.5 s for a timid slow one. The
   * crossings gate is what binds in every case, which is the intent — the
   * duration should scale with how little the gesture is giving the sensor.
   */
  constructor(target = 4, sweeps = 20) {
    this.target = target;
    this.sweeps = sweeps;
  }

  /** Record a bin, and any crossing into it from the last one. */
  private mark(bin: string): void {
    this.seen.add(bin);
    if (bin === this.lastBin) return;
    // The first sample establishes a starting bin; it is not a crossing.
    if (this.lastBin !== '') this.crossings++;
    this.lastBin = bin;
  }

  add(alpha: number, beta: number, gamma: number): void {
    const a = alpha * (Math.PI / 180);
    const b = beta * (Math.PI / 180);
    const g = gamma * (Math.PI / 180);
    const sa = Math.sin(a), ca = Math.cos(a);
    const sb = Math.sin(b), cb = Math.cos(b);
    const sg = Math.sin(g), cg = Math.cos(g);

    // Device +Z (screen normal) expressed in world axes.
    const x = ca * sg + sa * sb * cg;
    const y = sa * sg - ca * sb * cg;
    const z = cb * cg;

    // Near the poles azimuth is meaningless, so collapse it to one cap.
    if (z > 0.85) {
      this.mark('up');
      return;
    }
    if (z < -0.85) {
      this.mark('down');
      return;
    }
    const sector = Math.floor(((Math.atan2(y, x) + Math.PI) / (2 * Math.PI)) * 8) % 8;
    this.mark(`${sector}:${z >= 0 ? 1 : 0}`);
  }

  /**
   * 0–1, reported against whichever gate is furthest from being met.
   *
   * The ring therefore tracks the thing still holding the gesture up, and
   * cannot sit at 100% while the other gate is unmet — which is the only
   * honest way to draw a two-gate condition on one dial.
   */
  get progress(): number {
    return Math.min(1, this.seen.size / this.target, this.crossings / this.sweeps);
  }

  get complete(): boolean {
    return this.seen.size >= this.target && this.crossings >= this.sweeps;
  }

  reset(): void {
    this.seen.clear();
    this.lastBin = '';
    this.crossings = 0;
  }
}

/**
 * Adaptive damper for a DISPLAYED heading.
 *
 * `AngleSmoother` above filters per SAMPLE, which is the right shape for the
 * facing feed but the wrong one for a dial: `deviceorientation` fires anywhere
 * from 10 Hz to 60 Hz depending on device, browser and how busy the system is,
 * so a fixed per-sample factor means the smoothing strength — and therefore the
 * feel — drifts around with the reporting rate. This works in TIME instead: the
 * factor is derived from the elapsed milliseconds, so a given setting settles
 * over the same number of milliseconds whatever the sensor is doing.
 *
 * It is also ADAPTIVE, which is the part that matters perceptually. One fixed
 * strength cannot both hold still against a magnetometer's ±1° of noise and
 * follow a real turn without feeling like treacle. So the cutoff rises with the
 * distance left to travel:
 *
 *   - gap of ~1° (noise, phone flat on a table) — cutoff stays near the floor
 *     and roughly 6% of it is closed per frame, so zero-mean noise is
 *     attenuated to a fraction of a degree. At r=100 that is under half a
 *     pixel: invisible.
 *   - gap of 30° (a real turn) — cutoff is an order of magnitude higher and
 *     over half the gap is closed per frame, so it tracks the hand.
 *
 * The same idea as the "1€ filter", with the gap standing in for its velocity
 * estimate. That substitution is deliberate: a velocity term has to attribute a
 * change to an interval, and this is fed the newest sample every frame whether
 * or not one arrived, so the interval would be a frame while the change spans a
 * whole sensor period. That overestimates speed by however late the sample was
 * and hands back exactly the jumpiness this exists to remove. The gap needs no
 * timing at all.
 *
 * Deliberately NOT paired with a CSS transition. Two smoothers in series was
 * the original problem: a 100 ms transition restarted every frame never reaches
 * its target, so the dial chases and lurches, and how badly depends on the
 * sensor rate. Whatever drives the transform must own the motion outright.
 */
export class HeadingDamper {
  private current: number | null = null;
  /** How far the last `push` actually moved, for settle detection. */
  private step = 0;

  private readonly minCutoff: number;
  private readonly beta: number;
  private readonly knee: number;

  /**
   * `minCutoff` (Hz) sets how hard it holds still; `beta` how sharply it wakes
   * up as the gap grows. These are the two numbers to turn if the feel is
   * wrong — lower `minCutoff` for a calmer needle, raise `beta` for a more
   * eager one.
   *
   * `knee` is the degrees of gap that do not count as movement at all, and it
   * is not cosmetic. Without it the scheme partly defeats itself: noise IS a
   * gap, so a couple of degrees of it raised the cutoff above the floor and let
   * more of the next wobble through. Measured on a simulated still phone that
   * cost 2.5° of visible wander at ±2° of sensor noise — around 4px of crawl on
   * a dial that should be stone dead. Discounting the first few degrees leaves
   * noise seeing the floor and nothing else, while a real turn clears the knee
   * within one sample and is unaffected.
   */
  constructor(minCutoff = 0.6, beta = 0.35, knee = 2.5) {
    this.minCutoff = minCutoff;
    this.beta = beta;
    this.knee = knee;
  }

  /** Ease toward `target`, `dtMs` after the previous frame. */
  push(target: number, dtMs: number): number {
    const goal = norm360(target);

    if (this.current === null) {
      this.current = goal;
      this.step = 0;
      return goal;
    }

    // Clamped: a backgrounded tab or a stalled frame can hand over an
    // arbitrarily long gap, and an unclamped dt makes the factor ~1, which
    // would snap the needle the instant the page came back.
    const dt = Math.min(Math.max(dtMs, 1), 100) / 1000;

    // Shortest way round, so easing never takes the long path through south.
    const gap = shortestDelta(this.current, goal);
    // Everything inside the knee is treated as noise and gets the floor.
    const moving = Math.max(0, Math.abs(gap) - this.knee);
    const tau = 1 / (2 * Math.PI * (this.minCutoff + this.beta * moving));
    this.step = gap * (1 / (1 + tau / dt));

    this.current = norm360(this.current + this.step);
    return this.current;
  }

  /** Movement in the last frame — near zero once the dial has come to rest. */
  get lastStep(): number {
    return this.step;
  }

  reset(): void {
    this.current = null;
    this.step = 0;
  }
}

export type StuckVerdict = 'stuck' | 'ok' | null;

/**
 * Detects a frozen or wrong magnetometer.
 *
 * Android exposes no accuracy value at all — `webkitCompassAccuracy` is
 * iOS-only — so on most devices a broken compass has to be inferred. A
 * heading that barely moves is not itself suspicious: a phone lying on a
 * desk should read constant. It is only suspicious when the accelerometer
 * says the device *is* moving and the heading still refuses to follow.
 *
 * Feeding it accumulated (unwrapped) headings means the 359°/0° seam can't
 * masquerade as a huge spread.
 *
 * Returns 'stuck' or 'ok' once per completed window, and null while the
 * current window is still filling.
 */
export class StuckDetector {
  private samples: { t: number; h: number }[] = [];
  private motion = 0;
  private lastAccel: number | null = null;

  private readonly windowMs: number;
  private readonly spreadDeg: number;
  private readonly motionSum: number;
  private readonly minSamples: number;

  constructor(windowMs = 4500, spreadDeg = 3, motionSum = 22, minSamples = 20) {
    this.windowMs = windowMs;
    this.spreadDeg = spreadDeg;
    this.motionSum = motionSum;
    this.minSamples = minSamples;
  }

  /** Feed accelerometer magnitude (m/s², gravity included). */
  addMotion(magnitude: number): void {
    if (this.lastAccel !== null) this.motion += Math.abs(magnitude - this.lastAccel);
    this.lastAccel = magnitude;
  }

  addHeading(t: number, accumulated: number): StuckVerdict {
    this.samples.push({ t, h: accumulated });

    // No sliding-window trim here. There used to be one, and it fought the
    // gate below: it discarded anything older than `windowMs`, guaranteeing
    // the span was AT MOST windowMs, while the gate requires AT LEAST that —
    // so only an exact tie got through. It survived purely because browsers
    // coarsen performance.now() to a value that divides 4500 evenly, and even
    // then it dropped 44% of its checks on Chrome and effectively all of them
    // under the finer 5 µs clock a cross-origin-isolated page gets.
    // The window is emptied after every verdict anyway, so it self-limits.
    if (this.samples.length < this.minSamples) return null;
    if (t - this.samples[0].t < this.windowMs) return null;

    let lo = Infinity;
    let hi = -Infinity;
    for (const s of this.samples) {
      if (s.h < lo) lo = s.h;
      if (s.h > hi) hi = s.h;
    }
    const spread = hi - lo;
    const moved = this.motion > this.motionSum;

    this.samples = [];
    this.motion = 0;

    if (spread < this.spreadDeg && moved) return 'stuck';
    if (spread > this.spreadDeg * 3) return 'ok';
    return null;
  }

  reset(): void {
    this.samples = [];
    this.motion = 0;
    this.lastAccel = null;
  }
}

/**
 * Turns a wrapping 0–360 heading into a continuously accumulating rotation.
 *
 * Handing raw degrees to CSS makes the dial unwind 358° the long way round
 * every time the user crosses north. Accumulating the shortest delta keeps
 * every transition a short one.
 */
export class RotationAccumulator {
  private accumulated = 0;
  private last: number | null = null;

  push(deg: number): number {
    if (this.last === null) {
      this.last = deg;
      this.accumulated = deg;
      return this.accumulated;
    }
    this.accumulated += shortestDelta(this.last, deg);
    this.last = deg;
    return this.accumulated;
  }

  reset(): void {
    this.last = null;
    this.accumulated = 0;
  }
}
