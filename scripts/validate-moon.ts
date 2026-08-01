/**
 * Validates the lunar maths.
 *
 * Run: node --experimental-strip-types scripts/validate-moon.ts
 *
 * Same discipline as validate-sun.ts: no azimuth/altitude pairs copied from
 * an online calculator. Everything here is either a physical invariant, an
 * internal consistency requirement, or an eclipse — and eclipses are the good
 * anchor, because an eclipse only occurs when the Moon is near BOTH syzygy
 * and a node. So each one simultaneously tests the longitude series (does the
 * syzygy land on the right day?) and the latitude series (is the Moon
 * actually near the ecliptic then?). Neither can be faked by a plausible-
 * looking but wrong coefficient table.
 *
 * The eclipse DATES are certain. Their exact minutes are not recalled with
 * confidence, so no check depends on them — the times are printed for
 * information only.
 */

// The maths returns a phase INDEX; the English names are looked up here just
// so failures print something a human can read.
import { messages } from '../src/i18n/en/messages.ts';
import { DEG, horizontalParallax, meanObliquity, julianCenturies, toHorizontal, toJulianDay } from '../src/lib/celestial.ts';
import { moonPhasePath } from '../src/lib/dial.ts';
import {
  SYNODIC_MONTH,
  moonEcliptic,
  moonEquatorial,
  moonPhase,
  moonPosition,
  moonTimes,
  nextPhase,
} from '../src/lib/moon.ts';
import { sunEclipticLongitude } from '../src/lib/sun.ts';

let failures = 0;
let checks = 0;

function check(ok: boolean, label: string, detail: string): void {
  checks++;
  if (ok) console.log(`  \x1b[32mok\x1b[0m   ${label} — ${detail}`);
  else {
    failures++;
    console.log(`  \x1b[31mFAIL\x1b[0m ${label} — ${detail}`);
  }
}

const DAY = 86400000;

/* ------------------------------------------------------------------------ */
/* 1. Physical invariants over a full sampled decade                        */
/*                                                                          */
/* The Moon's orbit has hard bounds: it never strays more than ~5.3° from   */
/* the ecliptic, its distance stays between perigee and apogee, and its     */
/* horizontal parallax follows directly from that distance. A mistyped      */
/* coefficient anywhere in either series pushes one of these out.           */
/* ------------------------------------------------------------------------ */

console.log('\n1. Orbital invariants, sampled 6-hourly across 10 years\n');
{
  const start = Date.parse('2020-01-01T00:00:00Z');
  const samples = (10 * 365 * 24) / 6;

  let maxLat = 0;
  let minDist = Infinity;
  let maxDist = -Infinity;
  let minPar = Infinity;
  let maxPar = -Infinity;

  for (let i = 0; i < samples; i++) {
    const { latitude, distance } = moonEcliptic(toJulianDay(start + i * 6 * 3600000));
    maxLat = Math.max(maxLat, Math.abs(latitude));
    minDist = Math.min(minDist, distance);
    maxDist = Math.max(maxDist, distance);
    const p = horizontalParallax(distance);
    minPar = Math.min(minPar, p);
    maxPar = Math.max(maxPar, p);
  }

  check(maxLat > 4.9 && maxLat < 5.45, 'Ecliptic latitude range', `peaks at ±${maxLat.toFixed(3)}° (expect ~5.0–5.3)`);
  check(minDist > 356000 && minDist < 357200, 'Perigee distance', `${Math.round(minDist)} km (expect ~356,400–357,000)`);
  check(maxDist > 406200 && maxDist < 407000, 'Apogee distance', `${Math.round(maxDist)} km (expect ~406,500–406,700)`);
  check(minPar > 0.885 && minPar < 0.9, 'Minimum parallax', `${minPar.toFixed(4)}° at apogee`);
  check(maxPar > 1.01 && maxPar < 1.03, 'Maximum parallax', `${maxPar.toFixed(4)}° at perigee`);
}

/* ------------------------------------------------------------------------ */
/* 2. Synodic month                                                         */
/*                                                                          */
/* Consecutive new moons average 29.530589 days. Individual lunations vary  */
/* by up to ±7 hours, so only the mean over a long run is tightly bounded — */
/* which is exactly what makes it a good test of the longitude series.      */
/* ------------------------------------------------------------------------ */

console.log('\n2. Synodic month\n');
{
  const first = nextPhase(Date.parse('2024-01-01T00:00:00Z'), 0);
  let t = first;
  let count = 0;
  let minGap = Infinity;
  let maxGap = -Infinity;

  for (let i = 0; i < 36; i++) {
    const next = nextPhase(t + 2 * DAY, 0);
    if (Number.isNaN(next)) break;
    const gap = (next - t) / DAY;
    minGap = Math.min(minGap, gap);
    maxGap = Math.max(maxGap, gap);
    t = next;
    count++;
  }

  const mean = (t - first) / count / DAY;
  check(
    Math.abs(mean - SYNODIC_MONTH) < 0.02,
    'Mean lunation over 36 cycles',
    `${mean.toFixed(5)} d vs ${SYNODIC_MONTH} d`,
  );
  check(
    minGap > 29.2 && maxGap < 29.9,
    'Individual lunation spread',
    `${minGap.toFixed(2)}–${maxGap.toFixed(2)} d (expect ~29.27–29.83)`,
  );
}

/* ------------------------------------------------------------------------ */
/* 3. Eclipses — syzygy lands on the right day, at a node                   */
/* ------------------------------------------------------------------------ */

console.log('\n3. Eclipse geometry\n');
{
  const ECLIPSES = [
    { label: 'Total solar 2017-08-21', date: '2017-08-21', target: 0, maxLat: 1.0 },
    { label: 'Annular solar 2023-10-14', date: '2023-10-14', target: 0, maxLat: 1.0 },
    { label: 'Total solar 2024-04-08', date: '2024-04-08', target: 0, maxLat: 1.0 },
    { label: 'Total lunar 2022-05-16', date: '2022-05-16', target: 180, maxLat: 0.6 },
    { label: 'Total lunar 2025-03-14', date: '2025-03-14', target: 180, maxLat: 0.6 },
  ];

  for (const e of ECLIPSES) {
    // Search from two days before, so the first crossing found is this one.
    const syzygy = nextPhase(Date.parse(`${e.date}T00:00:00Z`) - 2 * DAY, e.target);
    const offsetHours = (syzygy - Date.parse(`${e.date}T12:00:00Z`)) / 3600000;
    const lat = moonEcliptic(toJulianDay(syzygy)).latitude;

    const onDay = Math.abs(offsetHours) < 24;
    const atNode = Math.abs(lat) < e.maxLat;
    check(
      onDay && atNode,
      e.label,
      `${e.target === 0 ? 'new' : 'full'} moon at ${new Date(syzygy).toISOString().slice(0, 16)}Z, ecliptic latitude ${lat.toFixed(3)}° (needs <${e.maxLat}°)`,
    );
  }

  // A non-eclipse syzygy must NOT sit at a node — otherwise the latitude
  // check above would pass for any date and prove nothing.
  const ordinary = nextPhase(Date.parse('2024-07-04T00:00:00Z') - 2 * DAY, 0);
  const ordLat = Math.abs(moonEcliptic(toJulianDay(ordinary)).latitude);
  check(ordLat > 2, 'Control: non-eclipse new moon is off-node', `latitude ${ordLat.toFixed(3)}° (expect >2°)`);
}

/* ------------------------------------------------------------------------ */
/* 4. Phase consistency                                                     */
/* ------------------------------------------------------------------------ */

console.log('\n4. Illumination matches the point in the cycle\n');
{
  const base = Date.parse('2025-06-01T00:00:00Z');
  for (const [target, label, expected, tol] of [
    [0, 'New moon', 0, 0.01],
    [90, 'First quarter', 0.5, 0.01],
    [180, 'Full moon', 1, 0.01],
    [270, 'Last quarter', 0.5, 0.01],
  ] as const) {
    const t = nextPhase(base, target);
    const p = moonPhase(t);
    check(
      Math.abs(p.illumination - expected) < tol,
      label,
      `illumination ${(p.illumination * 100).toFixed(2)}% vs ${(expected * 100).toFixed(0)}%, named "${messages.moon.phases[p.phaseIndex]}"`,
    );
  }

  // Waxing must run new → full, waning full → new.
  const newMoon = nextPhase(base, 0);
  check(moonPhase(newMoon + 3 * DAY).waxing, 'Three days after new is waxing', 'waxing = true');
  check(!moonPhase(newMoon + 20 * DAY).waxing, 'Twenty days after new is waning', 'waxing = false');
}

/* ------------------------------------------------------------------------ */
/* 5. Transit altitude identity                                             */
/*                                                                          */
/* On the meridian the geocentric altitude is 90° − |φ − δ|, exactly as for */
/* the Sun. Checking it geocentrically isolates the coordinate transform    */
/* from the parallax correction applied on top.                             */
/* ------------------------------------------------------------------------ */

console.log('\n5. Geocentric transit altitude = 90° − |φ − δ|\n');
for (const site of [
  { name: 'London', lat: 51.5074, lon: -0.1278, timezone: 'Europe/London' },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093, timezone: 'Australia/Sydney' },
  { name: 'Quito', lat: -0.1807, lon: -78.4678, timezone: 'America/Guayaquil' },
  { name: 'Reykjavik', lat: 64.1466, lon: -21.9426, timezone: 'Atlantic/Reykjavik' },
]) {
  let worst = 0;
  let tested = 0;
  let skipped = 0;

  // A whole month, so the days that genuinely have no transit are included
  // rather than dodged by picking convenient dates.
  for (let d = 0; d < 31; d++) {
    const t = moonTimes(Date.parse('2025-08-01T12:00:00Z') + d * DAY, site);
    if (t.transit === null) {
      skipped++;
      continue;
    }
    const jd = toJulianDay(t.transit);
    const eq = moonEquatorial(jd);
    const geo = toHorizontal(eq, site.lat, site.lon, jd).altitude;
    worst = Math.max(worst, Math.abs(geo - (90 - Math.abs(site.lat - eq.dec))));
    tested++;
  }
  check(
    worst < 0.05 && skipped <= 2,
    `${site.name} transit altitude`,
    `worst Δ ${worst.toFixed(4)}° over ${tested} transits, ${skipped} day(s) with none`,
  );
}

/* ------------------------------------------------------------------------ */
/* 6. Parallax actually lowers the Moon                                     */
/* ------------------------------------------------------------------------ */

console.log('\n6. Topocentric correction\n');
{
  const lat = 51.5074;
  const lon = -0.1278;
  let maxDrop = 0;
  let minDrop = Infinity;

  for (let i = 0; i < 2000; i++) {
    const ms = Date.parse('2025-01-01T00:00:00Z') + i * 3600000;
    const jd = toJulianDay(ms);
    const eq = moonEquatorial(jd);
    const geo = toHorizontal(eq, lat, lon, jd).altitude;
    if (geo < 5) continue; // near the horizon refraction dominates
    const drop = geo - moonPosition(ms, lat, lon).geometricAltitude;
    maxDrop = Math.max(maxDrop, drop);
    minDrop = Math.min(minDrop, drop);
  }

  check(
    minDrop > 0 && maxDrop < 1.03,
    'Parallax lowers the Moon by up to ~1°',
    `${minDrop.toFixed(3)}°–${maxDrop.toFixed(3)}°, always downward`,
  );
}

/* ------------------------------------------------------------------------ */
/* 7. Rise/set behaviour                                                    */
/* ------------------------------------------------------------------------ */

console.log('\n7. Moonrise and moonset\n');
{
  const site = { lat: 51.5074, lon: -0.1278, timezone: 'Europe/London' };

  // The upper limb must sit exactly on the refracted horizon at the instant
  // the solver reports — this is what breaks if semidiameter or parallax is
  // applied inconsistently between the solver and the position code.
  let worst = 0;
  let counted = 0;
  for (let d = 0; d < 30; d++) {
    const t = moonTimes(Date.parse('2025-05-01T12:00:00Z') + d * DAY, site);
    for (const event of [t.moonrise, t.moonset]) {
      if (event === null) continue;
      const p = moonPosition(event, site.lat, site.lon);
      worst = Math.max(worst, Math.abs(p.geometricAltitude + p.semidiameter + 0.5667));
      counted++;
    }
  }
  check(worst < 0.01, 'Upper limb on the horizon at each event', `worst Δ ${worst.toFixed(5)}° over ${counted} events`);

  // The Moon rises ~50 minutes later each day (24h / 29.53 ≈ 48.8 min), and
  // roughly one day a month has no moonrise at all because of it.
  const rises: number[] = [];
  let missing = 0;
  for (let d = 0; d < 60; d++) {
    const t = moonTimes(Date.parse('2025-05-01T12:00:00Z') + d * DAY, site);
    if (t.moonrise === null) missing++;
    else rises.push(t.moonrise);
  }
  const gaps = rises.slice(1).map((r, i) => (r - (rises[i] as number)) / 60000).filter((g) => g < 3000);
  const meanGap = gaps.reduce((a, b) => a + b, 0) / gaps.length - 1440;
  check(meanGap > 40 && meanGap < 60, 'Daily retardation', `${meanGap.toFixed(1)} min later each day (expect ~50)`);
  check(missing >= 1 && missing <= 3, 'Days with no moonrise in 60', `${missing} (expected ~2)`);
}

/* ------------------------------------------------------------------------ */
/* 8. Obliquity sanity, shared with the solar path                          */
/* ------------------------------------------------------------------------ */

console.log('\n8. Shared primitives\n');
{
  const eps2000 = meanObliquity(julianCenturies(2451545));
  check(Math.abs(eps2000 - 23.43929) < 0.0001, 'Obliquity at J2000.0', `${eps2000.toFixed(5)}° vs 23.43929°`);

  // The Moon's longitude must outrun the Sun's by 360° per synodic month.
  const a = Date.parse('2025-03-01T00:00:00Z');
  const b = a + SYNODIC_MONTH * DAY;
  const driftA = moonEcliptic(toJulianDay(a)).longitude - sunEclipticLongitude(toJulianDay(a));
  const driftB = moonEcliptic(toJulianDay(b)).longitude - sunEclipticLongitude(toJulianDay(b));
  const closure = Math.abs(((driftB - driftA + 540) % 360) - 180);
  check(closure < 3, 'Elongation closes over one synodic month', `residual ${closure.toFixed(3)}°`);
  void DEG;
}

/* ------------------------------------------------------------------------ */
/* 9. Phase glyph arc flags                                                 */
/*                                                                          */
/* The terminator arc starts at the BOTTOM pole, where the SVG sweep flag   */
/* reverses which side it passes through. Getting it backwards draws every  */
/* phase as its own complement — and the quarters still look correct,       */
/* because rx collapses to 0 there and the arc degenerates to a straight    */
/* line whichever way the flag points. So it cannot be caught by eye at the */
/* quarters, and no numeric property of the path distinguishes it either.   */
/*                                                                          */
/* These expectations were fixed by rendering the full cycle in a browser   */
/* and confirming new reads empty and full reads filled. This locks that in.*/
/* ------------------------------------------------------------------------ */

console.log('\n9. Phase glyph sweep flags\n');
{
  const flags = (k: number, waxing: boolean): string => {
    const d = moonPhasePath(10, k, waxing);
    const arcs = [...d.matchAll(/A[\d.]+ [\d.]+ 0 0 (\d)/g)].map((m) => m[1]);
    return arcs.join('');
  };

  for (const [k, waxing, expected, label] of [
    [0.02, true, '10', 'waxing new — terminator retraces the lit limb, area cancels'],
    [0.99, true, '11', 'waxing full — terminator crosses the far side, completing the disc'],
    [0.02, false, '01', 'waning new — mirrored, still cancels'],
    [0.99, false, '00', 'waning full — mirrored, still completes'],
  ] as const) {
    const got = flags(k, waxing);
    check(got === expected, label, `flags ${got}, expected ${expected}`);
  }

  // Area is exactly k·πr² by construction: a half disc plus or minus a half
  // ellipse of semi-minor axis r|1−2k|. This catches a wrong rx even though
  // it cannot catch a wrong sweep.
  for (const k of [0.1, 0.35, 0.5, 0.8, 1]) {
    const rx = Number(/A([\d.]+) [\d.]+ 0 0 \d 0 -10Z$/.exec(moonPhasePath(10, k, true))?.[1]);
    const area = (Math.PI * 100) / 2 + (Math.sign(k - 0.5) * Math.PI * 10 * rx) / 2;
    check(
      Math.abs(area - k * Math.PI * 100) < 1e-6,
      `Lit area at k=${k}`,
      `${area.toFixed(4)} vs ${(k * Math.PI * 100).toFixed(4)}`,
    );
  }
}

console.log(
  failures === 0
    ? `\n\x1b[32mAll ${checks} checks passed.\x1b[0m\n`
    : `\n\x1b[31m${failures} of ${checks} checks failed.\x1b[0m\n`,
);
process.exit(failures === 0 ? 0 : 1);
