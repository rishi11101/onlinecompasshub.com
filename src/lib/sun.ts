/**
 * Solar position and day events.
 *
 * Position follows the NOAA formulation of Meeus ch. 25 — good to ~0.01°,
 * which on this page is swamped by the device clock long before it matters.
 *
 * Every threshold below is expressed against the Sun's GEOMETRIC centre
 * altitude, because that is how the standard definitions are written. The
 * −0.833° for sunrise already contains the horizon refraction (34′) and the
 * solar semidiameter (16′), so applying `refraction()` on top of it would
 * count the atmosphere twice and shift sunrise by about two minutes.
 */

import {
  DEG,
  RAD,
  type Equatorial,
  ephemerisCenturies,
  horizonDip,
  meanObliquity,
  norm360,
  refraction,
  toHorizontal,
  toJulianDay,
} from './celestial.ts';
import { culmination, eventsFor, scanDay } from './riseset.ts';
import { startOfLocalDay } from './time.ts';

/** Astronomical unit in kilometres, for the Sun's radius vector. */
const AU_KM = 149597870.7;

/** Geometric centre altitude at each named event, in degrees. */
export const SUN_ANGLE = {
  /** Refraction (34′) + semidiameter (16′) below the true horizon. */
  horizon: -0.833,
  civil: -6,
  nautical: -12,
  astronomical: -18,
  /** Warm, low, long-shadowed light — the top of the golden hour band. */
  golden: 6,
} as const;

/* ------------------------------------------------------------- position */

/** Apparent geocentric equatorial coordinates of the Sun. */
export function sunEquatorial(jd: number): Equatorial {
  const t = ephemerisCenturies(jd);

  // Geometric mean longitude and mean anomaly.
  const L0 = norm360(280.46646 + t * (36000.76983 + t * 0.0003032));
  const M = (357.52911 + t * (35999.05029 - t * 0.0001537)) * DEG;

  // Equation of the centre — the correction for the orbit's eccentricity.
  const C =
    Math.sin(M) * (1.914602 - t * (0.004817 + t * 0.000014)) +
    Math.sin(2 * M) * (0.019993 - t * 0.000101) +
    Math.sin(3 * M) * 0.000289;

  // Nutation and aberration, via the Moon's ascending node.
  const omega = (125.04 - 1934.136 * t) * DEG;
  const apparent = L0 + C - 0.00569 - 0.00478 * Math.sin(omega);
  const lambda = apparent * DEG;
  const eps = (meanObliquity(t) + 0.00256 * Math.cos(omega)) * DEG;

  // Radius vector, Meeus (25.5). Only the Moon's phase angle needs it.
  const e = 0.016708634 - t * (0.000042037 + t * 0.0000001267);
  const nu = M + C * DEG;
  const distance = ((1.000001018 * (1 - e * e)) / (1 + e * Math.cos(nu))) * AU_KM;

  return {
    ra: norm360(Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda)) * RAD),
    dec: Math.asin(Math.sin(eps) * Math.sin(lambda)) * RAD,
    distance,
  };
}

/** Apparent ecliptic longitude of the Sun in degrees — the Moon's phase reference. */
export function sunEclipticLongitude(jd: number): number {
  const t = ephemerisCenturies(jd);
  const L0 = 280.46646 + t * (36000.76983 + t * 0.0003032);
  const M = (357.52911 + t * (35999.05029 - t * 0.0001537)) * DEG;
  const C =
    Math.sin(M) * (1.914602 - t * (0.004817 + t * 0.000014)) +
    Math.sin(2 * M) * (0.019993 - t * 0.000101) +
    Math.sin(3 * M) * 0.000289;
  const omega = (125.04 - 1934.136 * t) * DEG;
  return norm360(L0 + C - 0.00569 - 0.00478 * Math.sin(omega));
}

export interface SunPosition {
  /** Degrees from north, clockwise. */
  azimuth: number;
  /** Degrees above the horizon, with refraction applied — what you'd see. */
  altitude: number;
  /** Degrees above the horizon, unrefracted — what the thresholds use. */
  geometricAltitude: number;
  declination: number;
}

export function sunPosition(ms: number, lat: number, lon: number): SunPosition {
  const jd = toJulianDay(ms);
  const eq = sunEquatorial(jd);
  const { azimuth, altitude } = toHorizontal(eq, lat, lon, jd);
  return {
    azimuth,
    altitude: altitude + refraction(altitude),
    geometricAltitude: altitude,
    declination: eq.dec,
  };
}

/**
 * Is the Sun up, by the same definition that produced sunrise and sunset?
 *
 * Not `altitude > 0`. Sunrise is defined at a GEOMETRIC altitude of −0.833°,
 * whose refracted value is −0.048° — still negative. So the refracted altitude
 * is below zero for a minute or two either side of the event, and testing it
 * made the page announce "the sun has set for today" while the sun was
 * demonstrably up. On the day a polar night begins it did so for the entire
 * 15-minute day.
 *
 * Both facts have to come from one threshold, and this is it.
 */
export const sunIsUp = (p: SunPosition, dip = 0): boolean =>
  p.geometricAltitude > SUN_ANGLE.horizon - dip;

/* --------------------------------------------------------------- events */

export interface SunTimes {
  /** Local midnight the results belong to, as a UTC instant. */
  dayStart: number;
  /** The next local midnight. Not always dayStart+24h — DST days differ. */
  dayEnd: number;
  sunrise: number | null;
  sunset: number | null;
  solarNoon: number;
  /** Altitude at solar noon — the day's ceiling. */
  noonAltitude: number;
  /** Sunrise to sunset. The full day under midnight sun, 0 under polar night. */
  dayLength: number;
  /** Sunset falls on the next calendar date — a solstice-at-high-latitude day. */
  sunsetNextDay: boolean;
  dawn: number | null;
  dusk: number | null;
  nauticalDawn: number | null;
  nauticalDusk: number | null;
  astronomicalDawn: number | null;
  astronomicalDusk: number | null;
  /** Morning golden hour runs sunrise → goldenEnd. */
  goldenEnd: number | null;
  /** Evening golden hour runs goldenStart → sunset. */
  goldenStart: number | null;
  /** Sun up for the whole local day. */
  polarDay: boolean;
  /** Sun down for the whole local day. */
  polarNight: boolean;
  /**
   * The Sun never drops below −6°, so civil twilight runs right through the
   * night and there is no true dawn or dusk to report.
   *
   * Everywhere above about 60° of latitude gets this for weeks around the
   * solstice — Reykjavík has it from late May to mid-July. Without the flag
   * those rows are a bare dash the page cannot explain.
   */
  nightless: boolean;
  /** Horizon depression from observer elevation, in degrees. */
  dip: number;
}

/**
 * How long the Sun is up. Every branch matters somewhere on Earth: the pair
 * is the ordinary case, the "always" flags cover the poles, and a lone rise
 * or set happens on the day either one of those seasons begins.
 */
function daylightSpan(
  day: { rise: number | null; set: number | null; alwaysAbove: boolean; alwaysBelow: boolean },
  dayStart: number,
  dayEnd: number,
): number {
  if (day.rise !== null && day.set !== null) return day.set - day.rise;
  if (day.alwaysAbove) return dayEnd - dayStart;
  if (day.alwaysBelow) return 0;
  if (day.rise !== null) return dayEnd - day.rise;
  if (day.set !== null) return day.set - dayStart;
  return 0;
}

export interface SunTimesInput {
  lat: number;
  lon: number;
  timezone: string;
  /** Metres above sea level. Lifts the observer, so sunrise comes earlier. */
  elevation?: number;
}

export function sunTimes(ms: number, place: SunTimesInput): SunTimes {
  const { lat, lon, timezone, elevation = 0 } = place;

  const dayStart = startOfLocalDay(ms, timezone);
  // 25 hours lands inside the next local day whether or not DST shortened
  // or lengthened this one, so this is always the true end of the day.
  const dayEnd = startOfLocalDay(dayStart + 25 * 3600000, timezone);

  const altAt = (t: number): number => {
    const jd = toJulianDay(t);
    return toHorizontal(sunEquatorial(jd), lat, lon, jd).altitude;
  };

  // Scanned a day past the end so a sunset can be paired with the sunrise it
  // belongs to, even when it lands after midnight.
  const scan = scanDay(altAt, dayStart, dayEnd + 24 * 3600000);
  const dip = horizonDip(elevation);

  const day = eventsFor(scan, SUN_ANGLE.horizon - dip, dayEnd);
  const civil = eventsFor(scan, SUN_ANGLE.civil, dayEnd);
  const nautical = eventsFor(scan, SUN_ANGLE.nautical, dayEnd);
  const astro = eventsFor(scan, SUN_ANGLE.astronomical, dayEnd);
  const golden = eventsFor(scan, SUN_ANGLE.golden, dayEnd);
  const noon = culmination(scan, dayEnd);

  return {
    dayStart,
    dayEnd,
    sunrise: day.rise,
    sunset: day.set,
    solarNoon: noon.time,
    noonAltitude: noon.altitude + refraction(noon.altitude),
    dayLength: daylightSpan(day, dayStart, dayEnd),
    sunsetNextDay: day.set !== null && day.set >= dayEnd,
    dawn: civil.rise,
    dusk: civil.set,
    nauticalDawn: nautical.rise,
    nauticalDusk: nautical.set,
    astronomicalDawn: astro.rise,
    astronomicalDusk: astro.set,
    goldenEnd: golden.rise,
    goldenStart: golden.set,
    polarDay: day.alwaysAbove,
    polarNight: day.alwaysBelow,
    nightless: civil.alwaysAbove,
    dip,
  };
}

