/**
 * Sun page.
 *
 * Location, search, scheduling and Facing mode all live in sky-page.ts; this
 * only turns a place and an instant into solar numbers. The cost split is
 * deliberate: `onPlace` runs a ~1400-sample scan for the day's events,
 * `onTick` runs a single ephemeris evaluation.
 */

import { markerPoint } from '../lib/dial.ts';
import { cardinalOf } from '../lib/heading.ts';
import type { Place } from '../lib/location.ts';
import { type SunTimes, sunIsUp, sunPosition, sunTimes } from '../lib/sun.ts';
import { formatDuration, formatTime } from '../lib/time.ts';
import { bundle, num, t } from './i18n-runtime.ts';
// Type-only, so nothing from the dictionary registry reaches this bundle.
import type { SunBundle } from '../i18n/bundle.ts';
import { createSkyPage, el, onReady } from './sky-page.ts';

/** Not language: the same em dash stands for "no value" in every locale. */
const DASH = '—';

onReady(() => {
  const {
    sun: SUN,
    sky: SKY,
    locale: L,
    duration: DUR,
    cardinalNames: NAMES,
  } = bundle<SunBundle>();

  const bodyG = el<SVGGElement>('sky-body');
  const needle = el<SVGGElement>('sky-needle');

  const directionEl = el<HTMLElement>('sun-direction');
  const azimuthEl = el<HTMLElement>('sun-azimuth');
  const noteEl = el<HTMLElement>('sun-note');
  const twilightNote = el<HTMLElement>('sun-twilight-note');

  if (!bodyG || !directionEl) return;

  const stat = (id: string): HTMLElement => el<HTMLElement>(`stat-${id}`);
  const span = (ms: number): string => formatDuration(ms, DUR);

  let times: SunTimes | null = null;

  function onPlace(place: Place, refMs: number): void {
    // The instant the controller is showing, which is the live clock only
    // while the view is following it.
    const t2 = sunTimes(refMs, place);
    times = t2;
    const tz = place.timezone;

    /**
     * Any evening event can land after midnight at high latitude — sunset in
     * Reykjavík in June, civil dusk for much of its summer. Both belong to
     * this day's daylight but carry tomorrow's date, so they get the "+1"
     * that published tables use. Without it "Last light 12:11 AM" reads as
     * twelve hours before it happens.
     */
    const at = (ms: number | null): string =>
      ms === null ? DASH : `${formatTime(ms, tz, L)}${ms >= t2.dayEnd ? SKY.nextDaySuffix : ''}`;

    // Under midnight sun or polar night the sun neither rises NOR sets, so
    // both cells say so. Guarding them with opposite flags read as a glitch:
    // Longyearbyen in July showed "Sunrise —" beside "Sunset None".
    const noEvents = t2.polarDay || t2.polarNight;
    stat('sunrise').textContent = noEvents ? SUN.none : at(t2.sunrise);
    stat('sunset').textContent = noEvents ? SUN.none : at(t2.sunset);
    stat('noon').textContent = at(t2.solarNoon);
    stat('peak').textContent = `${num(t2.noonAltitude, L)}°`;
    stat('daylength').textContent = span(t2.dayLength);

    // A dash means "no value"; these have a reason, and it deserves a word.
    const twilight = (ms: number | null): string =>
      ms !== null ? at(ms) : t2.nightless || t2.polarDay ? SUN.none : DASH;
    stat('dawn').textContent = twilight(t2.dawn);
    stat('dusk').textContent = twilight(t2.dusk);
    stat('nautical-dawn').textContent = twilight(t2.nauticalDawn);
    stat('nautical-dusk').textContent = twilight(t2.nauticalDusk);
    stat('astro-dawn').textContent = twilight(t2.astronomicalDawn);
    stat('astro-dusk').textContent = twilight(t2.astronomicalDusk);
    stat('golden-end').textContent = twilight(t2.goldenEnd);
    stat('golden-start').textContent = twilight(t2.goldenStart);

    // The rows above can only say "None"; this says why.
    twilightNote.textContent = t2.polarDay
      ? SUN.twilightPolarDay
      : t2.polarNight
        ? SUN.twilightPolarNight
        : t2.nightless
          ? SUN.twilightNightless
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

    directionEl.textContent = cardinalOf(p.azimuth, NAMES);
    azimuthEl.textContent = t(SKY.azimuthValue, { deg: Math.round(p.azimuth) % 360 });

    // Plain language beats a signed number: "12.4° below horizon" is
    // immediately clear where "−12.4°" makes you stop and think.
    stat('altitude').textContent =
      p.altitude >= 0
        ? `${num(p.altitude, L)}°`
        : t(SKY.altitudeBelow, { v: num(Math.abs(p.altitude), L) });

    noteEl.textContent = times ? noteFor(times, nowMs, up, live) : '';
  }

  /**
   * Countdowns are only offered while the view is following the clock. Against
   * a time the user picked they would be counting down to nothing — "sunset in
   * 3h" is a statement about now, not about a Saturday afternoon in August. So
   * a pinned view describes the sky at that moment instead.
   */
  function noteFor(t2: SunTimes, nowMs: number, up: boolean, live: boolean): string {
    if (t2.polarDay) return SUN.notePolarDay;
    if (t2.polarNight) return SUN.notePolarNight;

    if (!live) {
      if (up)
        return t2.sunset !== null && nowMs < t2.sunset
          ? t(SUN.pinnedAboveWithSunset, { d: span(t2.sunset - nowMs) })
          : SUN.pinnedAbove;
      return t2.sunrise !== null && nowMs < t2.sunrise
        ? t(SUN.pinnedBelowWithSunrise, { d: span(t2.sunrise - nowMs) })
        : SUN.pinnedBelow;
    }

    if (!up) {
      if (t2.sunrise !== null && nowMs < t2.sunrise)
        return t(SUN.liveBelowWithSunrise, { d: span(t2.sunrise - nowMs) });
      return SUN.liveBelowSet;
    }
    if (t2.sunset !== null && nowMs < t2.sunset)
      return t(SUN.liveAboveWithSunset, { d: span(t2.sunset - nowMs) });
    // Up, with no sunset left in the local day: the day midnight sun begins.
    if (t2.sunset === null) return SUN.liveAboveNoSunset;
    return '';
  }

  createSkyPage({ onPlace, onTick });
});
