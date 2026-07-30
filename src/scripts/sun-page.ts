/**
 * Sun page.
 *
 * Location, search, scheduling and Facing mode all live in sky-page.ts; this
 * only turns a place and an instant into solar numbers. The cost split is
 * deliberate: `onPlace` runs a ~1400-sample scan for the day's events,
 * `onTick` runs a single ephemeris evaluation.
 */

import { markerPoint } from '../lib/dial.ts';
import { cardinalName } from '../lib/heading.ts';
import type { Place } from '../lib/location.ts';
import { type SunTimes, sunPosition, sunTimes } from '../lib/sun.ts';
import { formatDuration, formatTime } from '../lib/time.ts';
import { createSkyPage, el, onReady } from './sky-page.ts';

const DASH = '—';

onReady(() => {
  const bodyG = el<SVGGElement>('sky-body');
  const needle = el<SVGGElement>('sky-needle');

  const directionEl = el<HTMLElement>('sun-direction');
  const azimuthEl = el<HTMLElement>('sun-azimuth');
  const noteEl = el<HTMLElement>('sun-note');

  if (!bodyG || !directionEl) return;

  const stat = (id: string): HTMLElement => el<HTMLElement>(`stat-${id}`);

  let times: SunTimes | null = null;

  function onPlace(place: Place): void {
    const t = sunTimes(Date.now(), place);
    times = t;
    const tz = place.timezone;

    /**
     * Any evening event can land after midnight at high latitude — sunset in
     * Reykjavík in June, civil dusk for much of its summer. Both belong to
     * this day's daylight but carry tomorrow's date, so they get the "+1"
     * that published tables use. Without it "Last light 12:11 AM" reads as
     * twelve hours before it happens.
     */
    const at = (ms: number | null): string =>
      ms === null ? DASH : `${formatTime(ms, tz)}${ms >= t.dayEnd ? ' +1' : ''}`;

    stat('sunrise').textContent = t.polarNight ? 'None' : at(t.sunrise);
    stat('sunset').textContent = t.polarDay ? 'None' : at(t.sunset);
    stat('noon').textContent = at(t.solarNoon);
    stat('peak').textContent = `${t.noonAltitude.toFixed(1)}°`;
    stat('daylength').textContent = formatDuration(t.dayLength);
    stat('dawn').textContent = at(t.dawn);
    stat('dusk').textContent = at(t.dusk);
    stat('golden-end').textContent = at(t.goldenEnd);
    stat('golden-start').textContent = at(t.goldenStart);
  }

  function onTick(place: Place, nowMs: number): void {
    const p = sunPosition(nowMs, place.lat, place.lon);

    const { x, y } = markerPoint(p.azimuth);
    bodyG.setAttribute('transform', `translate(${x} ${y})`);
    delete bodyG.dataset.hidden;
    if (p.altitude < 0) bodyG.dataset.below = 'true';
    else delete bodyG.dataset.below;

    needle.setAttribute('transform', `rotate(${p.azimuth} 100 100)`);
    delete needle.dataset.hidden;

    directionEl.textContent = cardinalName(p.azimuth);
    azimuthEl.textContent = `${Math.round(p.azimuth) % 360}° from north`;

    // Plain language beats a signed number: "12.4° below horizon" is
    // immediately clear where "−12.4°" makes you stop and think.
    stat('altitude').textContent =
      p.altitude >= 0 ? `${p.altitude.toFixed(1)}°` : `${Math.abs(p.altitude).toFixed(1)}° down`;

    noteEl.textContent = times ? noteFor(times, nowMs, p.altitude) : '';
  }

  function noteFor(t: SunTimes, nowMs: number, altitude: number): string {
    if (t.polarDay) return "Midnight sun — the sun doesn't set today.";
    if (t.polarNight) return "Polar night — the sun doesn't rise today.";
    if (altitude < 0) {
      if (t.sunrise !== null && nowMs < t.sunrise) return `Below the horizon. Sunrise in ${formatDuration(t.sunrise - nowMs)}.`;
      return 'Below the horizon — the sun has set for today.';
    }
    if (t.sunset !== null && nowMs < t.sunset) return `Sunset in ${formatDuration(t.sunset - nowMs)}.`;
    return '';
  }

  createSkyPage({ onPlace, onTick });
});
