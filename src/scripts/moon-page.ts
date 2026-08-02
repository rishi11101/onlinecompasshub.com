/**
 * Moon page.
 *
 * Mirrors sun-page.ts — same controller, same rose, same cost split. The one
 * real difference is that the marker carries a phase, so the shape of the
 * disc on the dial is itself a reading.
 */

import { markerPoint, moonPhasePath } from '../lib/dial.ts';
import { cardinalOf } from '../lib/heading.ts';
import type { Place } from '../lib/location.ts';
import {
  type MoonPhase,
  type MoonTimes,
  moonIsUp,
  moonPhase,
  moonPosition,
  moonTimes,
  nextPhase,
} from '../lib/moon.ts';
import { formatDuration, formatTime } from '../lib/time.ts';
import { bundle, num, t } from './i18n-runtime.ts';
// Type-only, so nothing from the dictionary registry reaches this bundle.
import type { MoonBundle } from '../i18n/bundle.ts';
import { createSkyPage, el, onReady } from './sky-page.ts';

/** Not language: the same em dash stands for "no value" in every locale. */
const DASH = '—';

/** Matches the unlit disc drawn in SkyDial.astro. */
const DISC_R = 10;

/**
 * First crossing after `ms`, or null when the scan window holds none.
 *
 * The list is ordered, so `find` is the whole search. See `MoonTimes.rises`
 * for why the resolution happens here rather than in the maths.
 */
const nextAfter = (times: readonly number[], ms: number): number | null =>
  times.find((t) => t > ms) ?? null;

onReady(() => {
  const {
    moon: MOON,
    sky: SKY,
    locale: L,
    duration: DUR,
    cardinalNames: NAMES,
  } = bundle<MoonBundle>();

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
  const span = (ms: number): string => formatDuration(ms, DUR);
  /** The phase's name in this language, looked up from the maths' index. */
  const phaseName = (p: MoonPhase): string => MOON.phases[p.phaseIndex] ?? '';

  let times: MoonTimes | null = null;
  let phase: MoonPhase | null = null;

  function onPlace(place: Place, refMs: number): void {
    // The viewed instant, not the wall clock: it decides which local day the
    // rows below describe. It does NOT decide where the countdowns are
    // measured from — those are resolved per tick, in `noteFor`.
    const t2 = moonTimes(refMs, place);
    times = t2;
    const tz = place.timezone;

    // The moon is regularly up across midnight, so any of these can land on
    // the following date — same "+1" convention the sun page uses.
    const at = (ms: number | null): string =>
      ms === null ? DASH : `${formatTime(ms, tz, L)}${ms >= t2.dayEnd ? SKY.nextDaySuffix : ''}`;

    /**
     * Both rows read the same way, and a missing event says so in words.
     *
     * They were guarded by opposite flags, so a day the moon never set showed
     * "Up all day" beside a bare dash — the same mismatch the sun page had.
     * And a dash is doing real work here: the moon rises ~50 minutes later
     * each day, so roughly once a month a calendar date genuinely contains no
     * moonrise at all. That is an answer, not a gap, and it should look like one.
     */
    const row = (ms: number | null): string => {
      if (t2.alwaysUp) return MOON.upAllDay;
      if (t2.neverUp) return MOON.neverUp;
      return ms === null ? MOON.noneToday : at(ms);
    };

    stat('moonrise').textContent = row(t2.moonrise);
    stat('moonset').textContent = row(t2.moonset);
    stat('transit').textContent =
      t2.transit === null || t2.transitAltitude === null
        ? MOON.noneToday
        : t(MOON.transit, { time: at(t2.transit), alt: num(t2.transitAltitude, L) });
  }

  function onTick(place: Place, nowMs: number, live: boolean): void {
    const p = moonPosition(nowMs, place.lat, place.lon);
    const ph = moonPhase(nowMs);
    phase = ph;
    // Upper limb, matching the threshold moonrise and moonset were solved at.
    const up = moonIsUp(p, times?.dip ?? 0);

    const { x, y } = markerPoint(p.azimuth);
    bodyG.setAttribute('transform', `translate(${x} ${y})`);
    delete bodyG.dataset.hidden;
    if (!up) bodyG.dataset.below = 'true';
    else delete bodyG.dataset.below;

    phaseEl.setAttribute('d', moonPhasePath(DISC_R, ph.illumination, ph.waxing));
    // South of the equator the moon appears turned about 180°, so a waxing
    // crescent is lit on the left rather than the right.
    moonG?.setAttribute('transform', place.lat < 0 ? 'scale(-1 1)' : '');

    needle.setAttribute('transform', `rotate(${p.azimuth} 100 100)`);
    delete needle.dataset.hidden;

    directionEl.textContent = cardinalOf(p.azimuth, NAMES);
    azimuthEl.textContent = t(SKY.azimuthValue, { deg: Math.round(p.azimuth) % 360 });

    stat('altitude').textContent =
      p.altitude >= 0
        ? `${num(p.altitude, L)}°`
        : t(SKY.altitudeBelow, { v: num(Math.abs(p.altitude), L) });

    phaseLine.textContent = t(MOON.phaseLine, {
      name: phaseName(ph),
      pct: (ph.illumination * 100).toFixed(0),
    });
    stat('distance').textContent = t(MOON.distance, {
      km: Math.round(p.distance).toLocaleString(L),
    });
    stat('age').textContent = t(MOON.age, { days: num(ph.ageDays, L) });

    renderUpcoming(nowMs, place.timezone);
    noteEl.textContent = times ? noteFor(times, nowMs, up, live) : '';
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
        : `${formatTime(when, tz, L)}, ${new Intl.DateTimeFormat(L, {
            timeZone: tz,
            day: 'numeric',
            month: 'short',
          }).format(new Date(when))}`;
    }
  }

  /**
   * Countdowns run off the crossing lists, not the calendar-day rows.
   *
   * The rows are what a published table lists for this date, and for the Moon
   * that routinely means a set in the morning belonging to the previous night.
   * Counting down to it gave nothing to say for roughly half the hours the
   * moon was actually visible; counting down to the next one always can.
   *
   * The next crossing is resolved HERE, against `nowMs`, rather than being
   * read off a pair `moonTimes` resolved once. The day's events are recomputed
   * only when the place or the date changes, so a pre-resolved pair belonged
   * to whatever instant was being viewed at the time — and every scrub moved
   * the two apart. See `MoonTimes.rises`.
   */
  function noteFor(t2: MoonTimes, nowMs: number, up: boolean, live: boolean): string {
    if (t2.neverUp) return MOON.noteNeverUp;
    if (t2.alwaysUp) return MOON.noteAlwaysUp;

    const nextRise = nextAfter(t2.rises, nowMs);
    const nextSet = nextAfter(t2.sets, nowMs);

    // Against a chosen time a countdown would be counting down to nothing.
    if (!live) {
      if (up)
        return nextSet !== null
          ? t(MOON.pinnedAboveWithSet, { d: span(nextSet - nowMs) })
          : MOON.pinnedAbove;
      return nextRise !== null
        ? t(MOON.pinnedBelowWithRise, { d: span(nextRise - nowMs) })
        : MOON.pinnedBelow;
    }

    if (!up) {
      if (nextRise !== null) return t(MOON.liveBelowWithRise, { d: span(nextRise - nowMs) });
      return MOON.liveBelowSet;
    }
    if (nextSet !== null) return t(MOON.liveAboveWithSet, { d: span(nextSet - nowMs) });
    if (phase)
      return t(MOON.liveAbovePhase, {
        name: phaseName(phase),
        pct: (phase.illumination * 100).toFixed(0),
      });
    return '';
  }

  createSkyPage({ onPlace, onTick });
});
