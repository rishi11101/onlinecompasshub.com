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

const CARDINALS = [
  'N', 'NNE', 'NE', 'ENE',
  'E', 'ESE', 'SE', 'SSE',
  'S', 'SSW', 'SW', 'WSW',
  'W', 'WNW', 'NW', 'NNW',
] as const;

/** 16-point cardinal for a heading in degrees. */
export const cardinalOf = (deg: number): string =>
  CARDINALS[Math.round(norm360(deg) / 22.5) % 16];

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
 * So we compute both, and use whichever has the larger horizontal projection.
 * Their magnitudes are |cos b| and sqrt(sin²g + sin²b·cos²g) respectively,
 * which cross over smoothly around 45° of tilt.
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

  const useTop = topMag >= backMag;
  const e = useTop ? topE : backE;
  const n = useTop ? topN : backN;

  if (Math.hypot(e, n) < 1e-6) return null;

  return norm360(Math.atan2(e, n) * DEG);
}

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
