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
 * ΔT = TT − UT, in seconds.
 *
 * Ephemeris series are written against Terrestrial Time, a uniform scale.
 * A JS timestamp is UT, which wanders with the Earth's rotation — they differ
 * by about 69 seconds right now. Sidereal time genuinely wants UT (it *is* a
 * rotation angle), so only the series get corrected; `toHorizontal` keeps the
 * raw value.
 *
 * Ignoring this put every moon phase instant ~70 s late, which is a whole
 * minute on a display that rounds to minutes. It is invisible for the Sun,
 * whose longitude moves 2500× slower than the Moon's.
 *
 * Polynomials from Espenak & Meeus (NASA Five Millennium Canon). Good to a
 * second or two over the range this site can address, and the long-term
 * parabola outside it is honest about being an extrapolation.
 */
export function deltaTSeconds(jd: number): number {
  // Decimal year is precise enough — ΔT changes by under a second per year.
  const year = 2000 + (jd - 2451545) / 365.25;

  if (year >= 2005 && year < 2050) {
    const t = year - 2000;
    return 62.92 + t * (0.32217 + t * 0.005589);
  }
  if (year >= 1986 && year < 2005) {
    const t = year - 2000;
    return (
      63.86 +
      t * (0.3345 + t * (-0.060374 + t * (0.0017275 + t * (0.000651814 + t * 0.00002373599))))
    );
  }
  if (year >= 1961 && year < 1986) {
    const t = year - 1975;
    return 45.45 + t * (1.067 + t * (-1 / 260 + t * (-1 / 718)));
  }
  if (year >= 2050 && year < 2150) {
    const u = (year - 1820) / 100;
    return -20 + 32 * u * u - 0.5628 * (2150 - year);
  }
  // Outside the fitted range: the long-term parabola, which is all anyone has.
  const u = (year - 1820) / 100;
  return -20 + 32 * u * u;
}

/**
 * Julian centuries of Terrestrial Time — the argument every ephemeris series
 * below actually wants, given a Julian Day derived from a UT timestamp.
 */
export const ephemerisCenturies = (jd: number): number =>
  julianCenturies(jd + deltaTSeconds(jd) / 86400);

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
/** Below this the formula is held constant rather than extrapolated. */
const REFRACTION_HOLD = -0.9;
/** ...and by this depth it has faded to nothing. */
const REFRACTION_FADE_END = -3;

export function refraction(altitudeDeg: number): number {
  if (altitudeDeg <= REFRACTION_FADE_END) return 0;

  // Bennett stops describing anything real once the body is properly under
  // the horizon, so the correction is held at its horizon value below −0.9°.
  const h = Math.max(altitudeDeg, REFRACTION_HOLD);
  const bennett = 1 / Math.tan((h + 7.31 / (h + 4.4)) * DEG) / 60;
  if (altitudeDeg >= REFRACTION_HOLD) return bennett;

  // ...and then faded out smoothly rather than switched off. Cutting it dead
  // at −1° put an 0.8° STEP in the middle of the altitude readout — two
  // minutes after every sunset the displayed altitude jumped from "0.1° down"
  // to "1.0° down" between one 30-second tick and the next, and the polar
  // night "highest point" fell 1.2° in a day where the truth moves 0.3°.
  const t = (altitudeDeg - REFRACTION_FADE_END) / (REFRACTION_HOLD - REFRACTION_FADE_END);
  return bennett * t * t * (3 - 2 * t);
}

/**
 * Dip of the visible horizon in degrees for an observer `metres` above the
 * ground: 2.076′·√h. At 100 m the sun clears the horizon ~2 minutes early,
 * which is the difference between matching a published table and not.
 */
export const horizonDip = (metres: number): number =>
  metres > 0 ? 0.0347 * Math.sqrt(metres) : 0;
