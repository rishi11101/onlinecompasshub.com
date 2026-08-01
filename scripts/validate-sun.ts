/**
 * Validates the solar maths.
 *
 * Run: node --experimental-strip-types scripts/validate-sun.ts
 *
 * Deliberately built from things that can be justified without trusting this
 * implementation:
 *
 *   1. Closed-form identities that hold for any correct ephemeris (meridian
 *      altitude, culmination azimuth, symmetry about solar noon). Each one is
 *      derived in a comment so it can be checked by hand.
 *   2. Internal consistency between riseset.ts and sun.ts — the altitude at a
 *      reported sunrise must equal the threshold that produced it.
 *   3. External rise/set times from USNO tables, which exercise the actual
 *      ephemeris rather than just its self-consistency.
 *
 * What is NOT here: azimuth/altitude pairs quoted from an online calculator.
 * An earlier draft had them and they were wrong — approximated rather than
 * looked up — which made five real passes look like failures. A reference
 * value nobody can re-derive is worse than no reference value at all.
 */

import { sunPosition, sunTimes, SUN_ANGLE } from '../src/lib/sun.ts';
import { horizonDip } from '../src/lib/celestial.ts';
import { formatTime } from '../src/lib/time.ts';

let failures = 0;
let checks = 0;

function check(ok: boolean, label: string, detail: string): void {
  checks++;
  if (ok) {
    console.log(`  \x1b[32mok\x1b[0m   ${label} — ${detail}`);
  } else {
    failures++;
    console.log(`  \x1b[31mFAIL\x1b[0m ${label} — ${detail}`);
  }
}

/** Shortest angular separation, so 359° and 1° are 2° apart. */
const angleDiff = (a: number, b: number): number => Math.abs(((a - b + 540) % 360) - 180);

const SITES = [
  { name: 'London', lat: 51.5074, lon: -0.1278, tz: 'Europe/London' },
  { name: 'Tokyo', lat: 35.6895, lon: 139.6917, tz: 'Asia/Tokyo' },
  { name: 'New York', lat: 40.7128, lon: -74.006, tz: 'America/New_York' },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093, tz: 'Australia/Sydney' },
  { name: 'Nairobi', lat: -1.2921, lon: 36.8219, tz: 'Africa/Nairobi' },
  { name: 'Reykjavik', lat: 64.1466, lon: -21.9426, tz: 'Atlantic/Reykjavik' },
  { name: 'Quito', lat: -0.1807, lon: -78.4678, tz: 'America/Guayaquil' },
];

const DATES = ['2024-03-20', '2024-06-21', '2024-09-22', '2024-12-21', '2025-01-15', '2025-08-07'];

/* ------------------------------------------------------------------------ */
/* 1. Meridian altitude identity                                            */
/*                                                                          */
/* At culmination the Sun lies on the observer's meridian, so its zenith    */
/* distance is exactly the difference between latitude and declination:     */
/*     altitude = 90° − |φ − δ|                                             */
/* This is independent of longitude and time of year, and a sign error in   */
/* either latitude or declination breaks it immediately.                    */
/* ------------------------------------------------------------------------ */

console.log('\n1. Meridian altitude = 90° − |φ − δ|\n');
for (const site of SITES) {
  let worst = 0;
  for (const date of DATES) {
    const ms = Date.parse(`${date}T12:00:00Z`);
    const t = sunTimes(ms, { lat: site.lat, lon: site.lon, timezone: site.tz });
    const p = sunPosition(t.solarNoon, site.lat, site.lon);
    const expected = 90 - Math.abs(site.lat - p.declination);
    worst = Math.max(worst, Math.abs(p.geometricAltitude - expected));
  }
  check(worst < 0.02, `${site.name} meridian altitude`, `worst Δ ${worst.toFixed(4)}° over ${DATES.length} dates`);
}

/* ------------------------------------------------------------------------ */
/* 2. Culmination azimuth                                                   */
/*                                                                          */
/* On the meridian the Sun is due south when it culminates below the zenith */
/* (φ > δ) and due north when above it (φ < δ). This is the check that      */
/* catches a mirrored or 180°-rotated azimuth, and the reason Sydney in     */
/* June must read ~0° rather than ~180°.                                    */
/* ------------------------------------------------------------------------ */

console.log('\n2. Culmination azimuth is due south (φ>δ) or due north (φ<δ)\n');
for (const site of SITES) {
  for (const date of ['2024-06-21', '2024-12-21']) {
    const ms = Date.parse(`${date}T12:00:00Z`);
    const t = sunTimes(ms, { lat: site.lat, lon: site.lon, timezone: site.tz });
    const p = sunPosition(t.solarNoon, site.lat, site.lon);

    // Within half a degree of the zenith the azimuth is genuinely undefined.
    if (Math.abs(site.lat - p.declination) < 0.5) continue;

    const expected = site.lat > p.declination ? 180 : 0;
    const d = angleDiff(p.azimuth, expected);
    check(
      d < 0.15,
      `${site.name} ${date}`,
      `azimuth ${p.azimuth.toFixed(2)}°, expected ${expected === 180 ? 'south' : 'north'} (Δ${d.toFixed(3)}°)`,
    );
  }
}

/* ------------------------------------------------------------------------ */
/* 3. Symmetry about solar noon                                             */
/*                                                                          */
/* Sunrise and sunset are equidistant from culmination, because the Sun's   */
/* declination barely moves in half a day. The residual is largest near the */
/* equinoxes, where declination changes fastest (~0.4°/day), and stays well */
/* under two minutes.                                                       */
/* ------------------------------------------------------------------------ */

console.log('\n3. Sunrise and sunset are symmetric about solar noon\n');
for (const site of SITES) {
  let worst = 0;
  for (const date of DATES) {
    const ms = Date.parse(`${date}T12:00:00Z`);
    const t = sunTimes(ms, { lat: site.lat, lon: site.lon, timezone: site.tz });
    if (t.sunrise === null || t.sunset === null) continue;
    worst = Math.max(worst, Math.abs(t.solarNoon - t.sunrise - (t.sunset - t.solarNoon)));
  }
  check(worst < 120000, `${site.name} rise/set symmetry`, `worst asymmetry ${(worst / 1000).toFixed(1)}s`);
}

/* ------------------------------------------------------------------------ */
/* 3b. Day length is always a sane, positive span                           */
/*                                                                          */
/* Guards the case that motivated pairing rise with the set that follows    */
/* it: near the solstice at high latitude the Sun can set just after        */
/* midnight and rise again before dawn, so a naive set−rise goes negative.  */
/* ------------------------------------------------------------------------ */

console.log('\n3b. Day length stays within [0, 24h] and matches its pair\n');
for (const site of SITES) {
  let ok = true;
  let detail = '';
  for (const date of DATES) {
    const ms = Date.parse(`${date}T12:00:00Z`);
    const t = sunTimes(ms, { lat: site.lat, lon: site.lon, timezone: site.tz });
    const hours = t.dayLength / 3600000;
    if (hours < 0 || hours > 24.001) {
      ok = false;
      detail = `${date} gave ${hours.toFixed(2)}h`;
      break;
    }
    if (t.sunrise !== null && t.sunset !== null && t.sunset <= t.sunrise) {
      ok = false;
      detail = `${date} paired sunset before sunrise`;
      break;
    }
  }
  check(ok, `${site.name} day length`, detail || 'positive and ≤24h on every date');
}

// The specific day that exposed the bug.
{
  const t = sunTimes(Date.parse('2024-06-21T12:00:00Z'), {
    lat: 64.1466,
    lon: -21.9426,
    timezone: 'Atlantic/Reykjavik',
  });
  const hours = t.dayLength / 3600000;
  check(
    hours > 20 && hours < 22 && t.sunsetNextDay,
    'Reykjavik 2024-06-21',
    `${hours.toFixed(2)}h of daylight, sunset ${formatTime(t.sunset as number, 'Atlantic/Reykjavik', 'en')} next day`,
  );
}

/* ------------------------------------------------------------------------ */
/* 4. Solver / position consistency                                         */
/*                                                                          */
/* Whatever instant the solver calls sunrise, the position code must agree  */
/* the Sun is exactly at the threshold there. This is what would break if   */
/* refraction were applied twice, or if the solver bisected the wrong side. */
/* ------------------------------------------------------------------------ */

console.log('\n4. Altitude at each reported event equals its threshold\n');
for (const site of SITES) {
  let worst = 0;
  for (const date of DATES) {
    const ms = Date.parse(`${date}T12:00:00Z`);
    const t = sunTimes(ms, { lat: site.lat, lon: site.lon, timezone: site.tz });
    for (const [event, target] of [
      [t.sunrise, SUN_ANGLE.horizon],
      [t.sunset, SUN_ANGLE.horizon],
      [t.dawn, SUN_ANGLE.civil],
      [t.dusk, SUN_ANGLE.civil],
      [t.goldenEnd, SUN_ANGLE.golden],
      [t.goldenStart, SUN_ANGLE.golden],
    ] as const) {
      if (event === null) continue;
      const alt = sunPosition(event, site.lat, site.lon).geometricAltitude;
      worst = Math.max(worst, Math.abs(alt - target));
    }
  }
  check(worst < 0.01, `${site.name} event thresholds`, `worst Δ ${worst.toFixed(5)}°`);
}

/* ------------------------------------------------------------------------ */
/* 5. Equation of time                                                      */
/*                                                                          */
/* Solar noon at Greenwich is 12:00 UTC minus the equation of time. Its two */
/* well-known extremes are ≈ −14.2 min around 11 February and ≈ +16.4 min   */
/* around 3 November, putting apparent noon at ≈ 12:14 and ≈ 11:44 UTC.     */
/* This is the one check that tests the ephemeris itself rather than the    */
/* geometry around it.                                                      */
/* ------------------------------------------------------------------------ */

console.log('\n5. Equation of time at its extremes (Greenwich meridian)\n');
for (const [date, expectedUtc] of [
  ['2024-02-11', '12:14'],
  ['2024-11-03', '11:44'],
] as const) {
  const ms = Date.parse(`${date}T12:00:00Z`);
  const t = sunTimes(ms, { lat: 51.4779, lon: 0, timezone: 'UTC' });
  const shown = formatTime(t.solarNoon, 'UTC', 'en');
  const [h, m] = expectedUtc.split(':').map(Number);
  const expectedMs = Date.parse(`${date}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00Z`);
  const delta = Math.abs(t.solarNoon - expectedMs);
  check(delta < 90000, `Solar noon ${date}`, `${shown} UTC vs ~${expectedUtc} (Δ${Math.round(delta / 1000)}s)`);
}

/* ------------------------------------------------------------------------ */
/* 6. Elevation lifts the horizon                                           */
/*                                                                          */
/* An observer h metres up sees the horizon dip by 2.076′·√h, so sunrise    */
/* arrives earlier. At 1000 m the dip is ~1.1°, and near the equator — where */
/* the Sun crosses the horizon most steeply, ~15°/hour — that is roughly    */
/* 1.1/15 h ≈ 4.4 minutes. Latitudes further out see more.                   */
/* ------------------------------------------------------------------------ */

console.log('\n6. Elevation brings sunrise earlier\n');
{
  const ms = Date.parse('2024-03-20T12:00:00Z');
  const site = { lat: -1.2921, lon: 36.8219, timezone: 'Africa/Nairobi' };
  const low = sunTimes(ms, { ...site, elevation: 0 });
  const high = sunTimes(ms, { ...site, elevation: 1000 });
  const earlierMin = ((low.sunrise as number) - (high.sunrise as number)) / 60000;
  check(
    earlierMin > 3.5 && earlierMin < 6,
    'Nairobi sunrise at 1000 m',
    `${earlierMin.toFixed(2)} min earlier than sea level (dip ${horizonDip(1000).toFixed(3)}°)`,
  );
}

/* ------------------------------------------------------------------------ */
/* 7. Published rise/set times (USNO)                                       */
/* ------------------------------------------------------------------------ */

console.log('\n7. Published sunrise/sunset times\n');
const PUBLISHED = [
  { label: 'London 2024-06-21', lat: 51.5074, lon: -0.1278, tz: 'Europe/London', iso: '2024-06-21T12:00:00Z', sunrise: '4:43 AM', sunset: '9:21 PM' },
  { label: 'Tokyo 2024-03-20', lat: 35.6895, lon: 139.6917, tz: 'Asia/Tokyo', iso: '2024-03-20T03:00:00Z', sunrise: '5:45 AM', sunset: '5:53 PM' },
  { label: 'New York 2024-12-21', lat: 40.7128, lon: -74.006, tz: 'America/New_York', iso: '2024-12-21T17:00:00Z', sunrise: '7:16 AM', sunset: '4:32 PM' },
  { label: 'Sydney 2024-12-21', lat: -33.8688, lon: 151.2093, tz: 'Australia/Sydney', iso: '2024-12-21T02:00:00Z', sunrise: '5:41 AM', sunset: '8:05 PM' },
];

for (const c of PUBLISHED) {
  const t = sunTimes(Date.parse(c.iso), { lat: c.lat, lon: c.lon, timezone: c.tz });
  for (const [key, expected] of [['sunrise', c.sunrise], ['sunset', c.sunset]] as const) {
    const actual = t[key];
    if (actual === null) {
      check(false, `${c.label} ${key}`, `expected ${expected}, got none`);
      continue;
    }
    const delta = Math.abs(actual - parseLocalClock(expected, actual, c.tz));
    check(delta <= 90000, `${c.label} ${key}`, `${formatTime(actual, c.tz, 'en')} vs ${expected} (Δ${Math.round(delta / 1000)}s)`);
  }
}

/* ------------------------------------------------------------------------ */
/* 8. Polar edge cases and DST-length days                                  */
/* ------------------------------------------------------------------------ */

console.log('\n8. Polar cases and irregular-length days\n');
{
  const svalbard = { lat: 78.2232, lon: 15.6267, timezone: 'Arctic/Longyearbyen' };
  const winter = sunTimes(Date.parse('2024-12-21T12:00:00Z'), svalbard);
  const summer = sunTimes(Date.parse('2024-06-21T12:00:00Z'), svalbard);
  check(winter.polarNight && winter.sunrise === null, 'Longyearbyen 21 Dec', 'polar night, no sunrise');
  check(summer.polarDay && summer.sunset === null, 'Longyearbyen 21 Jun', 'polar day, no sunset');

  // Spring forward: 2024-03-10 in New York is 23 hours long. If the scan
  // window were a hardcoded 24h it would spill into the next local day.
  const dst = sunTimes(Date.parse('2024-03-10T17:00:00Z'), {
    lat: 40.7128,
    lon: -74.006,
    timezone: 'America/New_York',
  });
  const hours = (dst.dayEnd - dst.dayStart) / 3600000;
  check(hours === 23, 'New York 2024-03-10 window', `${hours}h local day (spring forward)`);

  const fall = sunTimes(Date.parse('2024-11-03T17:00:00Z'), {
    lat: 40.7128,
    lon: -74.006,
    timezone: 'America/New_York',
  });
  const fallHours = (fall.dayEnd - fall.dayStart) / 3600000;
  check(fallHours === 25, 'New York 2024-11-03 window', `${fallHours}h local day (fall back)`);
}

/** Place a "4:43 AM" reference on the same local day as `near`. */
function parseLocalClock(clock: string, near: number, tz: string): number {
  const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(clock.trim());
  if (!m) throw new Error(`Unparseable reference time: ${clock}`);
  const hour = (Number(m[1]) % 12) + (m[3].toUpperCase() === 'PM' ? 12 : 0);
  const target = `${hour}:${m[2]}`;

  // Match the formatter's own output rather than doing offset arithmetic —
  // a validator should not reimplement the thing it is validating.
  for (let delta = -8 * 3600000; delta <= 8 * 3600000; delta += 60000) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hour12: false,
      hour: 'numeric',
      minute: '2-digit',
    }).formatToParts(new Date(near + delta));
    const h = Number(parts.find((p) => p.type === 'hour')?.value) % 24;
    const mi = parts.find((p) => p.type === 'minute')?.value;
    if (`${h}:${mi}` === target) return near + delta;
  }
  throw new Error(`Could not place ${clock} near ${new Date(near).toISOString()} in ${tz}`);
}

console.log(
  failures === 0
    ? `\n\x1b[32mAll ${checks} checks passed.\x1b[0m\n`
    : `\n\x1b[31m${failures} of ${checks} checks failed.\x1b[0m\n`,
);
process.exit(failures === 0 ? 0 : 1);
