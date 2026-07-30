/**
 * Shared celestial primitives: time scales, coordinate transforms, refraction.
 *
 * Conventions, fixed once here so nothing downstream has to guess:
 *   - Angles cross module boundaries in DEGREES. Radians exist only inside
 *     a function body.
 *   - Longitude is EAST positive, latitude NORTH positive.
 *   - Azimuth is measured from NORTH, increasing CLOCKWISE (so E=90, S=180),
 *     which is what a compass shows and therefore what the dial wants.
 *   - Altitude is degrees above the true horizon; negative is below.
 *
 * Sources are Meeus, *Astronomical Algorithms* (2nd ed.), cited per formula.
 */

export const DEG = Math.PI / 180;
export const RAD = 180 / Math.PI;

export const norm360 = (d: number): number => ((d % 360) + 360) % 360;

const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));

/* ------------------------------------------------------------ time scales */

/** Julian Day for an instant. JS epoch 1970-01-01T00:00Z is JD 2440587.5. */
export const toJulianDay = (ms: number): number => ms / 86400000 + 2440587.5;

export const fromJulianDay = (jd: number): number => (jd - 2440587.5) * 86400000;

/** Julian centuries since J2000.0 — the argument of every series below. */
export const julianCenturies = (jd: number): number => (jd - 2451545) / 36525;

/**
 * Greenwich Mean Sidereal Time in degrees. Meeus (12.4).
 *
 * This is what converts "where the sky is" into "where the sky is *from
 * here*", so an error here rotates every result about the pole.
 */
export function gmst(jd: number): number {
  const d = jd - 2451545;
  const t = d / 36525;
  return norm360(
    280.46061837 + 360.98564736629 * d + 0.000387933 * t * t - (t * t * t) / 38710000,
  );
}

/** Mean obliquity of the ecliptic in degrees. Meeus (22.2). */
export const meanObliquity = (t: number): number =>
  23.43929111 - t * (0.013004167 + t * (0.00000016389 - t * 0.0000005036));

/* ----------------------------------------------------------- coordinates */

export interface Equatorial {
  /** Right ascension, degrees. */
  ra: number;
  /** Declination, degrees. */
  dec: number;
  /** Distance in km. Only the Moon needs it (for parallax). */
  distance?: number;
}

export interface Horizontal {
  /** Degrees from north, clockwise. */
  azimuth: number;
  /** Degrees above the horizon, geometric (no refraction applied). */
  altitude: number;
}

/**
 * Equatorial → horizontal.
 *
 * With local hour angle H, declination δ and latitude φ:
 *   sin h        = sin φ sin δ + cos φ cos δ cos H
 *   cos h · sin A = −cos δ sin H
 *   cos h · cos A =  sin δ cos φ − cos δ sin φ cos H
 *
 * Taking atan2 of the last two gives A directly in the north-clockwise
 * convention, with no quadrant patching and no ±180° fixup — which is where
 * the south-referenced form of this formula usually goes wrong.
 */
export function toHorizontal(eq: Equatorial, lat: number, lon: number, jd: number): Horizontal {
  const H = (gmst(jd) + lon - eq.ra) * DEG;
  const d = eq.dec * DEG;
  const p = lat * DEG;

  const sinH = Math.sin(H);
  const cosH = Math.cos(H);
  const sinD = Math.sin(d);
  const cosD = Math.cos(d);
  const sinP = Math.sin(p);
  const cosP = Math.cos(p);

  const altitude = Math.asin(clamp(sinP * sinD + cosP * cosD * cosH, -1, 1)) * RAD;
  const azimuth = Math.atan2(-cosD * sinH, sinD * cosP - cosD * sinP * cosH) * RAD;

  return { azimuth: norm360(azimuth), altitude };
}

/**
 * Ecliptic → equatorial. Meeus (13.3), (13.4).
 *
 * The Sun's ecliptic latitude is ~0 so its conversion collapses to a special
 * case, but the Moon rides up to 5.3° off the ecliptic and needs the general
 * form.
 */
export function eclipticToEquatorial(lambda: number, beta: number, eps: number): Equatorial {
  const l = lambda * DEG;
  const b = beta * DEG;
  const e = eps * DEG;

  const sinE = Math.sin(e);
  const cosE = Math.cos(e);
  const sinL = Math.sin(l);

  return {
    ra: norm360(Math.atan2(sinL * cosE - Math.tan(b) * sinE, Math.cos(l)) * RAD),
    dec: Math.asin(clamp(Math.sin(b) * cosE + Math.cos(b) * sinE * sinL, -1, 1)) * RAD,
  };
}

/**
 * Equatorial horizontal parallax in degrees — how far a body shifts between
 * being seen from the Earth's centre and from its surface.
 *
 * Negligible for the Sun (9 arcseconds). Not for the Moon, which at 60 Earth
 * radii shifts by nearly a degree near the horizon: skipping this is why many
 * quick web implementations put moonrise several minutes out.
 */
export const horizontalParallax = (distanceKm: number): number =>
  Math.asin(6378.14 / distanceKm) * RAD;

/**
 * Correct a geocentric altitude to the observer's position on the surface.
 * First-order in the parallax, which is good to well under an arcminute.
 */
export const applyParallax = (altitude: number, parallax: number): number =>
  altitude - parallax * Math.cos(altitude * DEG);

/**
 * Atmospheric refraction in degrees, to be ADDED to a geometric altitude.
 * Bennett's formula, accurate to ~0.07° across the whole range.
 *
 * At the horizon this is 0.57° — more than the Sun's own diameter, which is
 * why sunrise is defined against a depressed geometric altitude rather than
 * zero.
 */
export function refraction(altitudeDeg: number): number {
  // Below the horizon the formula diverges, and nothing visible is happening.
  if (altitudeDeg < -1) return 0;
  const h = Math.max(altitudeDeg, -0.9);
  return 1 / Math.tan((h + 7.31 / (h + 4.4)) * DEG) / 60;
}

/**
 * Dip of the visible horizon in degrees for an observer `metres` above the
 * ground: 2.076′·√h. At 100 m the sun clears the horizon ~2 minutes early,
 * which is the difference between matching a published table and not.
 */
export const horizonDip = (metres: number): number =>
  metres > 0 ? 0.0347 * Math.sqrt(metres) : 0;
