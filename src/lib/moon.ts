/**
 * Lunar position, phase and events.
 *
 * Meeus ch. 47 (truncated ELP-2000/82): the 60-term longitude/distance series
 * and the 60-term latitude series, which give ~10″ in longitude and ~4″ in
 * latitude — far finer than anything this page displays.
 *
 * Two things here that quick implementations usually skip, both of which are
 * visible rather than academic:
 *
 *   1. TOPOCENTRIC correction. The Moon is only 60 Earth radii away, so where
 *      you stand on the surface moves it by up to a degree near the horizon.
 *      Ignoring it puts moonrise several minutes out.
 *   2. A semidiameter that varies with distance. The Moon's apparent radius
 *      swings between 14.7′ and 16.8′ over a month, and rise/set is defined
 *      against the upper limb.
 */

import {
  DEG,
  RAD,
  type Equatorial,
  applyParallax,
  eclipticToEquatorial,
  ephemerisCenturies,
  horizonDip,
  horizontalParallax,
  meanObliquity,
  norm360,
  refraction,
  toHorizontal,
  toJulianDay,
} from './celestial.ts';
import { crossings, culmination, eventsFor, scanDay } from './riseset.ts';
import { sunEclipticLongitude, sunEquatorial } from './sun.ts';
import { startOfLocalDay } from './time.ts';

/* ------------------------------------------------------------------ series */

/**
 * Meeus Table 47.A — arguments (D, M, M′, F) with coefficients for Σl in
 * units of 1e-6 degrees and Σr in units of 1e-3 km.
 */
const TERMS_LR: readonly (readonly number[])[] = [
  [0, 0, 1, 0, 6288774, -20905355],
  [2, 0, -1, 0, 1274027, -3699111],
  [2, 0, 0, 0, 658314, -2955968],
  [0, 0, 2, 0, 213618, -569925],
  [0, 1, 0, 0, -185116, 48888],
  [0, 0, 0, 2, -114332, -3149],
  [2, 0, -2, 0, 58793, 246158],
  [2, -1, -1, 0, 57066, -152138],
  [2, 0, 1, 0, 53322, -170733],
  [2, -1, 0, 0, 45758, -204586],
  [0, 1, -1, 0, -40923, -129620],
  [1, 0, 0, 0, -34720, 108743],
  [0, 1, 1, 0, -30383, 104755],
  [2, 0, 0, -2, 15327, 10321],
  [0, 0, 1, 2, -12528, 0],
  [0, 0, 1, -2, 10980, 79661],
  [4, 0, -1, 0, 10675, -34782],
  [0, 0, 3, 0, 10034, -23210],
  [4, 0, -2, 0, 8548, -21636],
  [2, 1, -1, 0, -7888, 24208],
  [2, 1, 0, 0, -6766, 30824],
  [1, 0, -1, 0, -5163, -8379],
  [1, 1, 0, 0, 4987, -16675],
  [2, -1, 1, 0, 4036, -12831],
  [2, 0, 2, 0, 3994, -10445],
  [4, 0, 0, 0, 3861, -11650],
  [2, 0, -3, 0, 3665, 14403],
  [0, 1, -2, 0, -2689, -7003],
  [2, 0, -1, 2, -2602, 0],
  [2, -1, -2, 0, 2390, 10056],
  [1, 0, 1, 0, -2348, 6322],
  [2, -2, 0, 0, 2236, -9884],
  [0, 1, 2, 0, -2120, 5751],
  [0, 2, 0, 0, -2069, 0],
  [2, -2, -1, 0, 2048, -4950],
  [2, 0, 1, -2, -1773, 4130],
  [2, 0, 0, 2, -1595, 0],
  [4, -1, -1, 0, 1215, -3958],
  [0, 0, 2, 2, -1110, 0],
  [3, 0, -1, 0, -892, 3258],
  [2, 1, 1, 0, -810, 2616],
  [4, -1, -2, 0, 759, -1897],
  [0, 2, -1, 0, -713, -2117],
  [2, 2, -1, 0, -700, 2354],
  [2, 1, -2, 0, 691, 0],
  [2, -1, 0, -2, 596, 0],
  [4, 0, 1, 0, 549, -1423],
  [0, 0, 4, 0, 537, -1117],
  [4, -1, 0, 0, 520, -1571],
  [1, 0, -2, 0, -487, -1739],
  [2, 1, 0, -2, -399, 0],
  [0, 0, 2, -2, -381, -4421],
  [1, 1, 1, 0, 351, 0],
  [3, 0, -2, 0, -340, 0],
  [4, 0, -3, 0, 330, 0],
  [2, -1, 2, 0, 327, 0],
  [0, 2, 1, 0, -323, 1165],
  [1, 1, -1, 0, 299, 0],
  [2, 0, 3, 0, 294, 0],
  [2, 0, -1, -2, 0, 8752],
];

/** Meeus Table 47.B — Σb in units of 1e-6 degrees. */
const TERMS_B: readonly (readonly number[])[] = [
  [0, 0, 0, 1, 5128122],
  [0, 0, 1, 1, 280602],
  [0, 0, 1, -1, 277693],
  [2, 0, 0, -1, 173237],
  [2, 0, -1, 1, 55413],
  [2, 0, -1, -1, 46271],
  [2, 0, 0, 1, 32573],
  [0, 0, 2, 1, 17198],
  [2, 0, 1, -1, 9266],
  [0, 0, 2, -1, 8822],
  [2, -1, 0, -1, 8216],
  [2, 0, -2, -1, 4324],
  [2, 0, 1, 1, 4200],
  [2, 1, 0, -1, -3359],
  [2, -1, -1, 1, 2463],
  [2, -1, 0, 1, 2211],
  [2, -1, -1, -1, 2065],
  [0, 1, -1, -1, -1870],
  [4, 0, -1, -1, 1828],
  [0, 1, 0, 1, -1794],
  [0, 0, 0, 3, -1749],
  [0, 1, -1, 1, -1565],
  [1, 0, 0, 1, -1491],
  [0, 1, 1, 1, -1475],
  [0, 1, 1, -1, -1410],
  [0, 1, 0, -1, -1344],
  [1, 0, 0, -1, -1335],
  [0, 0, 3, 1, 1107],
  [4, 0, 0, -1, 1021],
  [4, 0, -1, 1, 833],
  [0, 0, 1, -3, 777],
  [4, 0, -2, 1, 671],
  [2, 0, 0, -3, 607],
  [2, 0, 2, -1, 596],
  [2, -1, 1, -1, 491],
  [2, 0, -2, 1, -451],
  [0, 0, 3, -1, 439],
  [2, 0, 2, 1, 422],
  [2, 0, -3, -1, 421],
  [2, 1, -1, 1, -366],
  [2, 1, 0, 1, -351],
  [4, 0, 0, 1, 331],
  [2, -1, 1, 1, 315],
  [2, -2, 0, -1, 302],
  [0, 0, 1, 3, -283],
  [2, 1, 1, -1, -229],
  [1, 1, 0, -1, 223],
  [1, 1, 0, 1, 223],
  [0, 1, -2, -1, -220],
  [2, 1, -1, -1, -220],
  [1, 0, 1, 1, -185],
  [2, -1, -2, -1, 181],
  [0, 1, 2, 1, -177],
  [4, 0, -2, -1, 176],
  [4, -1, -1, -1, 166],
  [1, 0, 1, -1, -164],
  [4, 0, 1, -1, 132],
  [1, 0, -1, -1, -119],
  [4, -1, 0, -1, 115],
  [2, -2, 0, 1, 107],
];

export interface MoonEcliptic {
  /** Apparent ecliptic longitude, degrees. */
  longitude: number;
  /** Ecliptic latitude, degrees. Reaches ±5.3°. */
  latitude: number;
  /** Earth-to-Moon centre distance, km. */
  distance: number;
}

/** Geocentric ecliptic coordinates of the Moon. Meeus (47). */
export function moonEcliptic(jd: number): MoonEcliptic {
  const t = ephemerisCenturies(jd);

  // Mean elements, Meeus (47.1)–(47.5).
  const Lp = norm360(
    218.3164477 + 481267.88123421 * t - 0.0015786 * t * t + (t * t * t) / 538841 - (t ** 4) / 65194000,
  );
  const D = norm360(
    297.8501921 + 445267.1114034 * t - 0.0018819 * t * t + (t * t * t) / 545868 - (t ** 4) / 113065000,
  );
  const M = norm360(357.5291092 + 35999.0502909 * t - 0.0001536 * t * t + (t * t * t) / 24490000);
  const Mp = norm360(
    134.9633964 + 477198.8675055 * t + 0.0087414 * t * t + (t * t * t) / 69699 - (t ** 4) / 14712000,
  );
  const F = norm360(
    93.272095 + 483202.0175233 * t - 0.0036539 * t * t - (t * t * t) / 3526000 + (t ** 4) / 863310000,
  );

  const A1 = norm360(119.75 + 131.849 * t);
  const A2 = norm360(53.09 + 479264.29 * t);
  const A3 = norm360(313.45 + 481266.484 * t);

  // Terms involving M come from the Sun and so scale with the eccentricity
  // of Earth's orbit, which is slowly decreasing.
  const E = 1 - 0.002516 * t - 0.0000074 * t * t;

  let sumL = 0;
  let sumR = 0;
  for (const [d, m, mp, f, cl, cr] of TERMS_LR) {
    const arg = (d * D + m * M + mp * Mp + f * F) * DEG;
    const e = m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E;
    sumL += cl * e * Math.sin(arg);
    sumR += cr * e * Math.cos(arg);
  }

  let sumB = 0;
  for (const [d, m, mp, f, cb] of TERMS_B) {
    const arg = (d * D + m * M + mp * Mp + f * F) * DEG;
    const e = m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E;
    sumB += cb * e * Math.sin(arg);
  }

  // Additive terms for Venus (A1), Jupiter (A2) and Earth's flattening.
  sumL += 3958 * Math.sin(A1 * DEG) + 1962 * Math.sin((Lp - F) * DEG) + 318 * Math.sin(A2 * DEG);
  sumB +=
    -2235 * Math.sin(Lp * DEG) +
    382 * Math.sin(A3 * DEG) +
    175 * Math.sin((A1 - F) * DEG) +
    175 * Math.sin((A1 + F) * DEG) +
    127 * Math.sin((Lp - Mp) * DEG) -
    115 * Math.sin((Lp + Mp) * DEG);

  return {
    longitude: norm360(Lp + sumL / 1e6),
    latitude: sumB / 1e6,
    distance: 385000.56 + sumR / 1000,
  };
}

export function moonEquatorial(jd: number): Equatorial {
  const { longitude, latitude, distance } = moonEcliptic(jd);
  const eq = eclipticToEquatorial(longitude, latitude, meanObliquity(ephemerisCenturies(jd)));
  return { ...eq, distance };
}

/* ---------------------------------------------------------------- position */

export interface MoonPosition {
  /** Degrees from north, clockwise. */
  azimuth: number;
  /** Topocentric altitude with refraction — what you would actually see. */
  altitude: number;
  /** Topocentric, unrefracted. */
  geometricAltitude: number;
  /** Distance to the observer's horizon plane, km. */
  distance: number;
  /** Equatorial horizontal parallax, degrees. */
  parallax: number;
  /** Apparent radius of the disc, degrees. */
  semidiameter: number;
  declination: number;
}

/** Apparent radius of the lunar disc. Meeus: s = 0.2725 · π. */
const semidiameterOf = (parallax: number): number => 0.2725 * parallax;

/**
 * Altitude of the Moon's UPPER LIMB at rise and set: 34′ of horizon
 * refraction below the true horizon, matching the standard definition.
 */
export const MOON_HORIZON = -0.5667;

export function moonPosition(ms: number, lat: number, lon: number): MoonPosition {
  const jd = toJulianDay(ms);
  const eq = moonEquatorial(jd);
  const { azimuth, altitude } = toHorizontal(eq, lat, lon, jd);

  const parallax = horizontalParallax(eq.distance as number);
  const topo = applyParallax(altitude, parallax);

  return {
    azimuth,
    altitude: topo + refraction(topo),
    geometricAltitude: topo,
    distance: eq.distance as number,
    parallax,
    semidiameter: semidiameterOf(parallax),
    declination: eq.dec,
  };
}

/**
 * Is the Moon up, by the same definition that produced moonrise and moonset?
 *
 * Rise and set are solved against the upper limb, so the disc CENTRE is still
 * a semidiameter (~16′) below the refracted horizon at the moment of the
 * event. Testing the centre's refracted altitude instead disagreed with the
 * reported times for up to five minutes at high latitude — long enough to
 * read "the moon has set" while it is climbing.
 */
export const moonIsUp = (p: MoonPosition, dip = 0): boolean =>
  p.geometricAltitude + p.semidiameter > MOON_HORIZON - dip;

/* ------------------------------------------------------------------- phase */

export interface MoonPhase {
  /** Illuminated fraction of the disc, 0–1. */
  illumination: number;
  /** Phase angle Sun–Moon–Earth, degrees. 0 is full, 180 is new. */
  phaseAngle: number;
  /** Position in the cycle, degrees. 0 new, 90 first quarter, 180 full. */
  age: number;
  /** Days since the last new moon. */
  ageDays: number;
  /** Growing towards full. */
  waxing: boolean;
  /**
   * Which of the eight named phases, 0 = new and running forwards through the
   * cycle. An index rather than a name, so the astronomy carries no language —
   * the caller looks the word up in its own dictionary.
   */
  phaseIndex: number;
}

/** Mean length of a lunation, days. */
export const SYNODIC_MONTH = 29.530588861;

/**
 * The eight phases are not eight equal slices.
 *
 * New, full and the two quarters are narrow 22.5° bands centred on the exact
 * event, because "first quarter" means the quarter, not the week around it.
 * The crescent and gibbous phases fill the 67.5° gaps between them. Rounding
 * to the nearest eighth would spread all eight evenly and call a moon three
 * days past new a "first quarter".
 */
function phaseIndexFor(age: number): number {
  if (age < 11.25 || age >= 348.75) return 0;
  if (age < 78.75) return 1;
  if (age < 101.25) return 2;
  if (age < 168.75) return 3;
  if (age < 191.25) return 4;
  if (age < 258.75) return 5;
  if (age < 281.25) return 6;
  return 7;
}

export function moonPhase(ms: number): MoonPhase {
  const jd = toJulianDay(ms);
  const sun = sunEquatorial(jd);
  const moon = moonEquatorial(jd);

  // Geocentric elongation, Meeus (48.2).
  const sd = sun.dec * DEG;
  const md = moon.dec * DEG;
  const psi = Math.acos(
    Math.min(1, Math.max(-1, Math.sin(sd) * Math.sin(md) + Math.cos(sd) * Math.cos(md) * Math.cos((sun.ra - moon.ra) * DEG))),
  );

  // Phase angle, Meeus (48.3). Uses both distances, so it stays correct at
  // perigee where the small-angle shortcut drifts.
  const R = sun.distance as number;
  const delta = moon.distance as number;
  const phaseAngle = Math.atan2(R * Math.sin(psi), delta - R * Math.cos(psi));
  const illumination = (1 + Math.cos(phaseAngle)) / 2;

  // Elongation in ecliptic longitude carries the sign that the phase angle
  // loses to the arccosine — it is what separates waxing from waning.
  const age = norm360(moonEcliptic(jd).longitude - sunEclipticLongitude(jd));

  return {
    illumination,
    phaseAngle: phaseAngle * RAD,
    age,
    ageDays: (age / 360) * SYNODIC_MONTH,
    waxing: age < 180,
    phaseIndex: phaseIndexFor(age),
  };
}

/**
 * Next instant the Moon reaches a given point in its cycle.
 *
 * `targetAge` is the Sun–Moon ecliptic longitude difference: 0 for new, 180
 * for full. Scanned coarsely then bisected, on the same principle as the
 * rise/set solver — the elongation advances ~12°/day and never reverses, so
 * a 6-hour step cannot skip a crossing.
 */
export function nextPhase(fromMs: number, targetAge: number): number {
  const gap = (t: number): number => {
    const jd = toJulianDay(t);
    // Centre the difference on zero so bisection has a clean sign change.
    return ((norm360(moonEcliptic(jd).longitude - sunEclipticLongitude(jd)) - targetAge + 540) % 360) - 180;
  };

  const step = 6 * 3600000;
  let prev = gap(fromMs);

  // 32 days, not 30. The longest gap actually required is 29.856 days (a last
  // quarter in December 2024), which left barely three hours of slack — close
  // enough that a slightly different starting instant could return NaN and
  // put a dash on the page. Eight more iterations buys real margin.
  for (let i = 1; i <= 4 * 32; i++) {
    const t = fromMs + i * step;
    const cur = gap(t);
    // Rising through zero is the crossing; the wrap from +180 to −180 is not.
    if (prev < 0 && cur >= 0) {
      let lo = t - step;
      let hi = t;
      for (let k = 0; k < 40 && hi - lo > 1000; k++) {
        const mid = (lo + hi) / 2;
        if (gap(mid) < 0) lo = mid;
        else hi = mid;
      }
      return Math.round((lo + hi) / 2);
    }
    prev = cur;
  }
  return Number.NaN;
}

/* ------------------------------------------------------------------ events */

export interface MoonTimes {
  dayStart: number;
  dayEnd: number;
  moonrise: number | null;
  moonset: number | null;
  /**
   * Meridian crossing during the local day, or null when there isn't one —
   * the Moon skips a calendar day roughly once a month.
   */
  transit: number | null;
  transitAltitude: number | null;
  /** Up for the whole local day. */
  alwaysUp: boolean;
  /** Never up during the local day. */
  neverUp: boolean;
  /**
   * Every rise and set in the scanned window, in order — what a countdown is
   * resolved from, and usually not the same as the two rows above.
   *
   * `moonrise`/`moonset` are the events belonging to the calendar date,
   * because that is what a published table lists. But the Moon rises ~50
   * minutes later each day, so a date's set routinely happens in the morning,
   * hours before the rise that same evening. Driving "Moonset in 3h 20m" off
   * `moonset` therefore had nothing to say for 48% of the hours the Moon was
   * actually in the sky — it had already passed.
   *
   * LISTS, not a resolved `nextRise`/`nextSet` pair, and that distinction is
   * the whole point. A pair has to be resolved against some instant, and the
   * only one available here is the reference this function was called with —
   * while the page recomputes these rows solely when the place or the day
   * changes, because scrubbing the time slider deliberately does not pay for
   * the ~1400-sample scan. So a pair resolved here went stale the moment the
   * viewed instant moved off that reference, and every backwards scrub skipped
   * an entire pass: London at midnight reported "rises 33h 14m later" where
   * the answer was nine, and a scrub past a stale crossing produced a negative
   * duration outright.
   *
   * The caller resolves against the instant it is actually drawing. The
   * crossings are already in memory, so that costs a linear find.
   *
   * Both span `dayStart` → `dayEnd + 24h`, so there is always at least a day
   * of window ahead of any instant inside the viewed day. The Moon's ~24h50m
   * cycle can still leave nothing in that tail; the caller then says so
   * without a countdown, which is the honest answer rather than a wrong one.
   */
  rises: number[];
  sets: number[];
  /** Horizon depression from observer elevation, in degrees. */
  dip: number;
}

export interface MoonTimesInput {
  lat: number;
  lon: number;
  timezone: string;
  elevation?: number;
}

export function moonTimes(ms: number, place: MoonTimesInput): MoonTimes {
  const { lat, lon, timezone, elevation = 0 } = place;

  const dayStart = startOfLocalDay(ms, timezone);
  const dayEnd = startOfLocalDay(dayStart + 25 * 3600000, timezone);
  const dip = horizonDip(elevation);

  /**
   * Upper limb of the topocentric disc, so a single fixed threshold works
   * despite the semidiameter varying by two arcminutes across the month.
   * Solving against `−refraction` then means "upper limb on the horizon".
   */
  const limbAt = (t: number): number => {
    const jd = toJulianDay(t);
    const eq = moonEquatorial(jd);
    const geo = toHorizontal(eq, lat, lon, jd).altitude;
    const parallax = horizontalParallax(eq.distance as number);
    return applyParallax(geo, parallax) + semidiameterOf(parallax);
  };

  // Scanned a day past the end so the NEXT rise or set can be found even when
  // it lands after midnight — which, for the Moon, is most of the time.
  const scan = scanDay(limbAt, dayStart, dayEnd + 24 * 3600000, 120000);
  // 34′ of horizon refraction, plus whatever the observer's height adds.
  const target = MOON_HORIZON - dip;

  const events = eventsFor(scan, target, dayEnd, { pair: false });
  const peak = culmination(scan, dayEnd);
  const { ups, downs } = crossings(scan, target);

  return {
    dayStart,
    dayEnd,
    moonrise: events.rise,
    moonset: events.set,
    transit: peak.clamped ? null : peak.time,
    transitAltitude: peak.clamped ? null : moonPosition(peak.time, lat, lon).altitude,
    alwaysUp: events.alwaysAbove,
    neverUp: events.alwaysBelow,
    rises: ups,
    sets: downs,
    dip,
  };
}
