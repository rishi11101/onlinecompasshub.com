/**
 * Moon page.
 *
 * Mirrors sun-page.ts — same controller, same rose, same cost split. The one
 * real difference is that the marker carries a phase, so the shape of the
 * disc on the dial is itself a reading.
 */

import { markerPoint, moonPhasePath } from '../lib/dial.ts';
import { cardinalName } from '../lib/heading.ts';
import type { Place } from '../lib/location.ts';
import {
  type MoonPhase,
  type MoonTimes,
  moonPhase,
  moonPosition,
  moonTimes,
  nextPhase,
} from '../lib/moon.ts';
import { formatDuration, formatTime } from '../lib/time.ts';
import { createSkyPage, el, onReady } from './sky-page.ts';

const DASH = '—';

/** Matches the unlit disc drawn in SkyDial.astro. */
const DISC_R = 10;

onReady(() => {
  const bodyG = el<SVGGElement>('sky-body');
  const moonG = el<SVGGElement>('sky-moon');
  const phaseEl = el<SVGPathElement>('sky-phase');
  const needle = el<SVGGElement>('sky-needle');

  const directionEl = el<HTMLElement>('moon-direction');
  const azimuthEl = el<HTMLElement>('moon-azimuth');
  const noteEl = el<HTMLElement>('moon-note');
  const phaseLine = el<HTMLElement>('moon-phase-line');

  if (!bodyG || !directionEl) return;

  const stat = (id: string): HTMLElement => el<HTMLElement>(`stat-${id}`);

  let times: MoonTimes | null = null;
  let phase: MoonPhase | null = null;

  function onPlace(place: Place): void {
    const t = moonTimes(Date.now(), place);
    times = t;
    const tz = place.timezone;

    // The moon is regularly up across midnight, so any of these can land on
    // the following date — same "+1" convention the sun page uses.
    const at = (ms: number | null): string =>
      ms === null ? DASH : `${formatTime(ms, tz)}${ms >= t.dayEnd ? ' +1' : ''}`;

    stat('moonrise').textContent = t.alwaysUp ? 'Up all day' : at(t.moonrise);
    stat('moonset').textContent = t.neverUp ? 'Never up' : at(t.moonset);
    stat('transit').textContent =
      t.transit === null || t.transitAltitude === null
        ? 'None today'
        : `${at(t.transit)} · ${t.transitAltitude.toFixed(1)}°`;
  }

  function onTick(place: Place, nowMs: number): void {
    const p = moonPosition(nowMs, place.lat, place.lon);
    const ph = moonPhase(nowMs);
    phase = ph;

    const { x, y } = markerPoint(p.azimuth);
    bodyG.setAttribute('transform', `translate(${x} ${y})`);
    delete bodyG.dataset.hidden;
    if (p.altitude < 0) bodyG.dataset.below = 'true';
    else delete bodyG.dataset.below;

    phaseEl.setAttribute('d', moonPhasePath(DISC_R, ph.illumination, ph.waxing));
    // South of the equator the moon appears turned about 180°, so a waxing
    // crescent is lit on the left rather than the right.
    moonG?.setAttribute('transform', place.lat < 0 ? 'scale(-1 1)' : '');

    needle.setAttribute('transform', `rotate(${p.azimuth} 100 100)`);
    delete needle.dataset.hidden;

    directionEl.textContent = cardinalName(p.azimuth);
    azimuthEl.textContent = `${Math.round(p.azimuth) % 360}° from north`;

    stat('altitude').textContent =
      p.altitude >= 0 ? `${p.altitude.toFixed(1)}°` : `${Math.abs(p.altitude).toFixed(1)}° down`;

    phaseLine.textContent = `${ph.name} · ${(ph.illumination * 100).toFixed(0)}% lit`;
    stat('distance').textContent = `${Math.round(p.distance).toLocaleString()} km`;
    stat('age').textContent = `${ph.ageDays.toFixed(1)} days`;

    renderUpcoming(nowMs, place.timezone);
    noteEl.textContent = times ? noteFor(times, nowMs, p.altitude) : '';
  }

  /**
   * Next full and new moon. These are global instants, not local ones, but
   * they are shown in the place's timezone so they line up with the rise and
   * set times above.
   */
  function renderUpcoming(nowMs: number, tz: string): void {
    for (const [id, target] of [
      ['next-full', 180],
      ['next-new', 0],
    ] as const) {
      const when = nextPhase(nowMs, target);
      stat(id).textContent = Number.isNaN(when)
        ? DASH
        : `${formatTime(when, tz)}, ${new Intl.DateTimeFormat(undefined, {
            timeZone: tz,
            day: 'numeric',
            month: 'short',
          }).format(new Date(when))}`;
    }
  }

  function noteFor(t: MoonTimes, nowMs: number, altitude: number): string {
    if (t.neverUp) return 'The moon stays below the horizon all day here.';
    if (t.alwaysUp) return 'The moon is above the horizon all day here.';
    if (altitude < 0) {
      if (t.moonrise !== null && nowMs < t.moonrise) return `Below the horizon. Moonrise in ${formatDuration(t.moonrise - nowMs)}.`;
      return 'Below the horizon — the moon has set.';
    }
    if (t.moonset !== null && nowMs < t.moonset) return `Moonset in ${formatDuration(t.moonset - nowMs)}.`;
    if (phase) return `${phase.name}, ${(phase.illumination * 100).toFixed(0)}% lit.`;
    return '';
  }

  createSkyPage({ onPlace, onTick });
});
