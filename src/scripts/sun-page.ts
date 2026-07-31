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
import { type SunTimes, sunIsUp, sunPosition, sunTimes } from '../lib/sun.ts';
import { formatDuration, formatTime } from '../lib/time.ts';
import { createSkyPage, el, onReady } from './sky-page.ts';

const DASH = '—';

onReady(() => {
  const bodyG = el<SVGGElement>('sky-body');
  const needle = el<SVGGElement>('sky-needle');

  const directionEl = el<HTMLElement>('sun-direction');
  const azimuthEl = el<HTMLElement>('sun-azimuth');
  const noteEl = el<HTMLElement>('sun-note');
  const twilightNote = el<HTMLElement>('sun-twilight-note');

  if (!bodyG || !directionEl) return;

  const stat = (id: string): HTMLElement => el<HTMLElement>(`stat-${id}`);

  let times: SunTimes | null = null;

  function onPlace(place: Place, refMs: number): void {
    // The instant the controller is showing, which is the live clock only
    // while the view is following it.
    const t = sunTimes(refMs, place);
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

    // Under midnight sun or polar night the sun neither rises NOR sets, so
    // both cells say so. Guarding them with opposite flags read as a glitch:
    // Longyearbyen in July showed "Sunrise —" beside "Sunset None".
    const noEvents = t.polarDay || t.polarNight;
    stat('sunrise').textContent = noEvents ? 'None' : at(t.sunrise);
    stat('sunset').textContent = noEvents ? 'None' : at(t.sunset);
    stat('noon').textContent = at(t.solarNoon);
    stat('peak').textContent = `${t.noonAltitude.toFixed(1)}°`;
    stat('daylength').textContent = formatDuration(t.dayLength);

    // A dash means "no value"; these have a reason, and it deserves a word.
    const twilight = (ms: number | null): string =>
      ms !== null ? at(ms) : t.nightless || t.polarDay ? 'None' : DASH;
    stat('dawn').textContent = twilight(t.dawn);
    stat('dusk').textContent = twilight(t.dusk);
    stat('nautical-dawn').textContent = twilight(t.nauticalDawn);
    stat('nautical-dusk').textContent = twilight(t.nauticalDusk);
    stat('astro-dawn').textContent = twilight(t.astronomicalDawn);
    stat('astro-dusk').textContent = twilight(t.astronomicalDusk);
    stat('golden-end').textContent = twilight(t.goldenEnd);
    stat('golden-start').textContent = twilight(t.goldenStart);

    // The rows above can only say "None"; this says why.
    twilightNote.textContent = t.polarDay
      ? 'The sun stays above the horizon all day, so there is no twilight to report.'
      : t.polarNight
        ? 'The sun stays below the horizon all day.'
        : t.nightless
          ? 'The sun never drops more than 6° below the horizon tonight — it does not get fully dark here today.'
          : '';
    twilightNote.hidden = twilightNote.textContent === '';
  }

  function onTick(place: Place, nowMs: number, live: boolean): void {
    const p = sunPosition(nowMs, place.lat, place.lon);
    // One definition of "up", shared by the marker, the note and the times.
    const up = sunIsUp(p, times?.dip ?? 0);

    const { x, y } = markerPoint(p.azimuth);
    bodyG.setAttribute('transform', `translate(${x} ${y})`);
    delete bodyG.dataset.hidden;
    if (!up) bodyG.dataset.below = 'true';
    else delete bodyG.dataset.below;

    needle.setAttribute('transform', `rotate(${p.azimuth} 100 100)`);
    delete needle.dataset.hidden;

    directionEl.textContent = cardinalName(p.azimuth);
    azimuthEl.textContent = `${Math.round(p.azimuth) % 360}° from north`;

    // Plain language beats a signed number: "12.4° below horizon" is
    // immediately clear where "−12.4°" makes you stop and think.
    stat('altitude').textContent =
      p.altitude >= 0 ? `${p.altitude.toFixed(1)}°` : `${Math.abs(p.altitude).toFixed(1)}° down`;

    noteEl.textContent = times ? noteFor(times, nowMs, up, live) : '';
  }

  /**
   * Countdowns are only offered while the view is following the clock. Against
   * a time the user picked they would be counting down to nothing — "sunset in
   * 3h" is a statement about now, not about a Saturday afternoon in August. So
   * a pinned view describes the sky at that moment instead.
   */
  function noteFor(t: SunTimes, nowMs: number, up: boolean, live: boolean): string {
    if (t.polarDay) return "Midnight sun — the sun doesn't set that day.";
    if (t.polarNight) return "Polar night — the sun doesn't rise that day.";

    if (!live) {
      if (up) return t.sunset !== null && nowMs < t.sunset
        ? `Above the horizon — ${formatDuration(t.sunset - nowMs)} of daylight left at this point.`
        : 'Above the horizon at this time.';
      return t.sunrise !== null && nowMs < t.sunrise
        ? `Below the horizon — ${formatDuration(t.sunrise - nowMs)} before sunrise.`
        : 'Below the horizon at this time.';
    }

    if (!up) {
      if (t.sunrise !== null && nowMs < t.sunrise) return `Below the horizon. Sunrise in ${formatDuration(t.sunrise - nowMs)}.`;
      return 'Below the horizon — the sun has set for today.';
    }
    if (t.sunset !== null && nowMs < t.sunset) return `Sunset in ${formatDuration(t.sunset - nowMs)}.`;
    // Up, with no sunset left in the local day: the day midnight sun begins.
    if (t.sunset === null) return "The sun doesn't set again today.";
    return '';
  }

  createSkyPage({ onPlace, onTick });
});
