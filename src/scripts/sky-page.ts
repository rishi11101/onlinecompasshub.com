/**
 * Shared controller for the sky pages.
 *
 * The Sun and Moon pages differ only in what they compute; resolving a place,
 * driving the search box, scheduling the tick and invalidating on a date
 * change are identical. That logic lives here so the two pages stay honest
 * about being the same instrument pointed at different bodies.
 *
 * The page supplies two hooks. `onPlace` fires when the location or the viewed
 * day changes and is where the expensive day-scoped work belongs. `onTick`
 * fires with the instant being VIEWED — every 30 seconds while that is the
 * live clock, and once per drag while it is pinned to a chosen time.
 */

import { now, syncClock } from '../lib/clock.ts';
import { C } from '../lib/dial.ts';
import { RotationAccumulator } from '../lib/heading.ts';
import {
  type Place,
  formatCoords,
  geolocationAlreadyGranted,
  loadPlace,
  loadRecents,
  locateDevice,
  placeFromCoords,
  placeFromEdge,
  placeFromUrl,
  placeToQuery,
  savePlace,
  searchPlaces,
} from '../lib/location.ts';
import { canOfferFacing, createHeadingFeed } from '../lib/orientation.ts';
import { uprightLabels } from '../lib/upright-labels.ts';
import {
  MAX_YEAR,
  MIN_YEAR,
  addLocalDays,
  formatDateLabel,
  formatTime,
  formatZoneLabel,
  isValidDateKey,
  localDateKey,
  startOfLocalDate,
  startOfLocalDay,
} from '../lib/time.ts';
import { bundle } from './i18n-runtime.ts';
// Type-only, so nothing from the dictionary registry reaches this bundle.
import type { SunBundle } from '../i18n/bundle.ts';

export const el = <T extends Element>(id: string): T => document.getElementById(id) as unknown as T;

/** "35.68, 139.65" and friends — a paste, not a search. */
const COORD_PAIR = /^\s*(-?\d{1,3}(?:\.\d+)?)\s*[,;\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/;

const TICK_MS = 30000;

export interface SkyPageHooks {
  /**
   * Location or viewed day changed — recompute the day's events.
   * `refMs` is an instant inside the viewed local day.
   */
  onPlace(place: Place, refMs: number): void;
  /**
   * The instant being viewed. `live` is false once the user has pinned a
   * time, which is what tells a page to drop its "sunset in 3h" countdowns —
   * a countdown against a moment you chose is not counting down to anything.
   */
  onTick(place: Place, viewMs: number, live: boolean): void;
}

export function createSkyPage(hooks: SkyPageHooks): void {
  /**
   * Only the shared half of the bundle is read here. `SunBundle` is named
   * purely because it and `MoonBundle` have an identical base and TypeScript
   * needs one of them; nothing below touches the body-specific slice.
   */
  const {
    sky: SKY,
    locale: L,
    searchLanguage: SEARCH_LANG,
    hemisphere: HEMI,
  } = bundle<SunBundle>();

  const nameEl = el<HTMLElement>('loc-name');
  const subEl = el<HTMLElement>('loc-sub');
  const changeBtn = el<HTMLButtonElement>('loc-change');
  const panel = el<HTMLElement>('loc-panel');
  const searchInput = el<HTMLInputElement>('loc-search');
  const locateBtn = el<HTMLButtonElement>('loc-locate');
  const msgEl = el<HTMLElement>('loc-msg');
  const resultsEl = el<HTMLUListElement>('loc-results');
  const zoneWarnEl = el<HTMLElement>('loc-zone-warn');

  const datePrev = el<HTMLButtonElement>('date-prev');
  const dateNext = el<HTMLButtonElement>('date-next');
  const dateInput = el<HTMLInputElement>('date-input');
  const dateLabel = el<HTMLElement>('date-label');
  const dateToday = el<HTMLButtonElement>('date-today');
  const timeRange = el<HTMLInputElement>('time-range');
  const timeLabel = el<HTMLElement>('time-label');
  const timeNow = el<HTMLButtonElement>('time-now');

  let place: Place | null = null;
  /** ISO date being viewed, in the PLACE's zone. */
  let dayKey = '';
  /** Local midnight of `dayKey`, and the next one. */
  let dayStart = 0;
  let dayEnd = 0;
  /** Following the clock, versus pinned to a scrubbed instant. */
  let live = true;
  /** Minutes past local midnight, only meaningful while pinned. */
  let pinnedMinutes = 0;
  let timer = 0;

  /* --------------------------------------------------------------- state */

  /** The instant the page is currently showing. */
  function viewMs(): number {
    return live ? now() : dayStart + pinnedMinutes * 60000;
  }

  /** Is the viewed day the place's own today? */
  const viewingToday = (): boolean =>
    place !== null && dayKey === localDateKey(now(), place.timezone);

  function tick(): void {
    if (!place || !live) return;
    // The place's midnight is what invalidates the day's events, not the
    // viewer's — someone in Delhi watching Reykjavík rolls over at Icelandic
    // midnight.
    const key = localDateKey(now(), place.timezone);
    if (key !== dayKey) {
      setDay(key, { rerender: false });
      hooks.onPlace(place, viewMs());
    }
    hooks.onTick(place, viewMs(), true);
    paintDateBar();
  }

  /**
   * Point the view at a calendar date.
   *
   * `live` and the viewed day are not independent: "the current instant" is
   * only a coherent thing to draw while the current instant is inside the day
   * on screen. Stepping to any other date therefore pins the clock, keeping
   * the same time of day so the view reads as "this time, that day" — which
   * is how someone checks whether the light will work next Saturday.
   */
  function setDay(key: string, { rerender = true } = {}): void {
    if (!place) return;
    dayKey = key;
    dayStart = startOfLocalDate(key, place.timezone);
    // A whole calendar day later, which is 23h or 25h across a DST change.
    dayEnd = startOfLocalDate(addLocalDays(key, 1), place.timezone);

    // The slider spans the actual local day. A fixed 1439 would clip an hour
    // off a 25-hour day, or run past midnight into the next one on a 23-hour.
    const lastMinute = Math.round((dayEnd - dayStart) / 60000) - 1;
    timeRange.max = String(lastMinute);

    if (live && !viewingToday()) {
      live = false;
      // Carry today's time of day across, rather than jumping to midnight.
      const todayStart = startOfLocalDay(now(), place.timezone);
      pinnedMinutes = Math.round((now() - todayStart) / 60000);
    }
    pinnedMinutes = Math.min(Math.max(pinnedMinutes, 0), lastMinute);

    if (rerender) refresh();
  }

  /** Recompute the day and redraw, after any change to place or date. */
  function refresh(): void {
    if (!place) return;
    hooks.onPlace(place, viewMs());
    hooks.onTick(place, viewMs(), live);
    paintDateBar();
    writeUrl();
  }

  function setPlace(next: Place, remember = true, dateKey?: string): void {
    place = next;
    if (remember) savePlace(next);

    nameEl.textContent = next.name;
    // "Approximate" leads the sub-line rather than getting its own banner: the
    // sub-line already reserves its height, so saying it here costs no layout
    // shift, and it sits directly beside the Change button that fixes it.
    const bits = next.approximate ? [SKY.approximate] : [];
    bits.push(formatCoords(next.lat, next.lon, HEMI), formatZoneLabel(now(), next.timezone, L));
    if (next.elevation) bits.push(`${Math.round(next.elevation)} m`);
    subEl.textContent = bits.join(' · ');

    // Persistent, because the consequence is persistent: every clock time on
    // the page is in the wrong zone until the user picks a real city.
    zoneWarnEl.hidden = !next.assumedZone;

    // A pinned date survives a location change — comparing sunset in two
    // cities on the same evening is the obvious next thing to do. A live view
    // re-resolves "today" in the new zone, which can be a different date.
    setDay(dateKey || (live ? localDateKey(now(), next.timezone) : dayKey), { rerender: false });
    refresh();

    clearInterval(timer);
    timer = window.setInterval(tick, TICK_MS);
  }

  /* -------------------------------------------------------------- date UI */

  function paintDateBar(): void {
    if (!place) return;
    const today = viewingToday();

    dateLabel.textContent = today ? SKY.todayLabel : formatDateLabel(dayStart, place.timezone, L);
    dateInput.value = dayKey;
    dateToday.hidden = today && live;

    const shown = viewMs();
    const clock = formatTime(shown, place.timezone, L);
    timeLabel.textContent = clock;
    // What the slider IS, rather than the minute count it stores. Without it a
    // screen reader reads the raw value — "720" — which is the one number on
    // this page that means nothing to anybody. Same string the sighted label
    // beside it shows, so the two can never describe different times.
    timeRange.setAttribute('aria-valuetext', clock);
    // Don't fight the user's finger mid-drag.
    if (document.activeElement !== timeRange) {
      timeRange.value = String(Math.round((shown - dayStart) / 60000));
    }
    timeNow.setAttribute('aria-pressed', String(live));
  }

  /** Only non-default view state goes in the URL, so a plain link stays clean. */
  function writeUrl(): void {
    if (!place) return;
    const q = new URLSearchParams(placeToQuery(place));
    if (!viewingToday()) q.set('date', dayKey);
    if (!live) q.set('time', String(pinnedMinutes));
    history.replaceState(null, '', `${location.pathname}?${q.toString()}`);
  }

  function goToDate(key: string): void {
    if (!isValidDateKey(key)) return;
    setDay(key);
  }

  datePrev.addEventListener('click', () => goToDate(addLocalDays(dayKey, -1)));
  dateNext.addEventListener('click', () => goToDate(addLocalDays(dayKey, 1)));
  dateInput.addEventListener('change', () => goToDate(dateInput.value));

  dateToday.addEventListener('click', () => {
    if (!place) return;
    live = true;
    setDay(localDateKey(now(), place.timezone));
  });

  timeRange.addEventListener('input', () => {
    if (!place) return;
    live = false;
    pinnedMinutes = Number(timeRange.value);
    // Position only — the day's rise/set times do not depend on the instant,
    // so a drag never pays for the ~1400-sample scan.
    hooks.onTick(place, viewMs(), false);
    paintDateBar();
  });
  // The URL is only rewritten when the drag settles, not 60× per second.
  timeRange.addEventListener('change', writeUrl);

  timeNow.addEventListener('click', () => {
    if (!place || live) return;
    live = true;
    // Returning to "now" also means returning to today, or the live clock
    // would be rendered against a day it does not belong to.
    setDay(localDateKey(now(), place.timezone));
  });

  dateInput.min = `${MIN_YEAR}-01-01`;
  dateInput.max = `${MAX_YEAR}-12-31`;

  /* ------------------------------------------------------------------ UI */

  /**
   * `focus` is opt-out for exactly one caller: the startup fallback, which
   * opens this panel when nothing could resolve a place on its own.
   *
   * Focusing an input raises the on-screen keyboard, and doing that from a
   * page load — before the visitor has touched anything — buries half the
   * instrument behind a keyboard nobody asked for. Every OTHER open here
   * follows a tap on Change, where the cursor landing in the box is precisely
   * what was asked for. So the focus follows the gesture, not the panel.
   */
  function setPanel(open: boolean, { focus = true } = {}): void {
    panel.hidden = !open;
    changeBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      if (focus) searchInput.focus();
      if (!searchInput.value) renderRecents();
    }
  }

  // `hidden` reads as `boolean | string` now that it can be "until-found",
  // so coerce rather than pass it straight through as the toggle.
  changeBtn.addEventListener('click', () => setPanel(panel.hidden !== false));

  async function withBusy<T>(btn: HTMLButtonElement, label: string, fn: () => Promise<T>): Promise<T> {
    const original = btn.textContent;
    btn.dataset.busy = 'true';
    btn.setAttribute('aria-busy', 'true');
    btn.textContent = label;
    try {
      return await fn();
    } finally {
      delete btn.dataset.busy;
      btn.removeAttribute('aria-busy');
      btn.textContent = original;
    }
  }

  locateBtn.addEventListener('click', async () => {
    msgEl.textContent = '';
    try {
      setPlace(await withBusy(locateBtn, SKY.locating, () => locateDevice(HEMI)));
      setPanel(false);
    } catch {
      msgEl.textContent = SKY.locateFailed;
    }
  });

  function renderOptions(places: Place[]): void {
    resultsEl.textContent = '';

    for (const p of places) {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'flex w-full items-baseline gap-2 rounded-[10px] px-3 py-2.5 text-left text-[13.5px] text-ink transition-colors duration-150 hover:bg-bg';

      const label = document.createElement('span');
      label.className = 'min-w-0 flex-1 truncate';
      label.textContent = p.name;

      const meta = document.createElement('span');
      meta.className = 'shrink-0 text-[11.5px] text-ink-4';
      meta.textContent = formatZoneLabel(now(), p.timezone, L);

      btn.append(label, meta);
      btn.addEventListener('click', () => {
        setPlace(p);
        setPanel(false);
        searchInput.value = '';
        resultsEl.textContent = '';
        msgEl.textContent = '';
      });

      li.append(btn);
      resultsEl.append(li);
    }
  }

  function renderRecents(): void {
    const recents = loadRecents();
    msgEl.textContent = recents.length ? SKY.recent : '';
    renderOptions(recents);
  }

  let searchToken = 0;
  let debounce = 0;
  let inflight: AbortController | null = null;

  searchInput.addEventListener('input', () => {
    clearTimeout(debounce);
    const query = searchInput.value.trim();
    if (!query) {
      inflight?.abort();
      renderRecents();
      return;
    }
    debounce = window.setTimeout(() => void runSearch(query), 250);
  });

  /**
   * Enter takes the first result.
   *
   * The input carries `enterkeyhint="search"`, so iOS puts a Search key on the
   * keyboard — and pressing it did nothing at all, because this input is not
   * in a form and there was nothing listening. A promised key that no-ops is
   * worse than no key, and on a phone it is the natural way to finish typing.
   *
   * The first row is exactly what a tap would pick, so this is a shortcut to
   * the existing path rather than a second way of choosing a place: clicking
   * the button runs the handler `renderOptions` already bound to it. If the
   * debounce has not fired yet there is no row to take, so the search is run
   * immediately instead and the next Enter lands on its result.
   */
  searchInput.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Enter') return;
    ev.preventDefault();

    const first = resultsEl.querySelector('button');
    if (first) {
      first.click();
      return;
    }

    const query = searchInput.value.trim();
    if (!query) return;
    clearTimeout(debounce);
    void runSearch(query);
  });

  async function runSearch(query: string): Promise<void> {
    const coords = COORD_PAIR.exec(query);
    if (coords) {
      const lat = Number(coords[1]);
      const lon = Number(coords[2]);
      if (Math.abs(lat) > 90 || Math.abs(lon) > 180) {
        msgEl.textContent = SKY.coordsOutOfRange;
        resultsEl.textContent = '';
        return;
      }
      // Said BEFORE the await, which is the only window in which it can be
      // read: `placeFromCoords` looks the elevation up over the network and
      // can take seconds, and the panel sat frozen for all of them. Anything
      // said AFTER is still pointless — the panel closes on the next line —
      // which is what the note here used to record. setPlace raises the
      // persistent zone banner for the outcome.
      //
      // `locating`, not `searching`: this is resolving a fixed point into a
      // place, which is the job the Locate button labels the same way. Reusing
      // it also keeps this fix out of ten dictionaries.
      msgEl.textContent = SKY.locating;
      resultsEl.textContent = '';
      setPlace(await placeFromCoords(lat, lon, HEMI));
      msgEl.textContent = '';
      setPanel(false);
      searchInput.value = '';
      return;
    }

    // Only the newest query may write results — a slow response for "to"
    // must not overwrite the results already shown for "tokyo".
    const token = ++searchToken;
    inflight?.abort();
    inflight = new AbortController();

    msgEl.textContent = SKY.searching;
    try {
      const hits = await searchPlaces(query, SEARCH_LANG, inflight.signal);
      if (token !== searchToken) return;
      msgEl.textContent = hits.length ? '' : SKY.noResults;
      renderOptions(hits);
    } catch (err) {
      if ((err as Error).name === 'AbortError' || token !== searchToken) return;
      msgEl.textContent = SKY.searchFailed;
      resultsEl.textContent = '';
    }
  }

  /* -------------------------------------------------------- facing mode */

  /**
   * Rotating the rose and the marker together by −heading puts the body at
   * the top of the dial exactly when the device points at it: a marker at
   * absolute bearing A lands at screen angle A − heading, which is zero when
   * heading equals A. So "turn until it's at the top" is literally true.
   */
  const rotateG = el<SVGGElement>('sky-rotate');
  const facingGroup = el<HTMLElement>('oc-facing');
  const facingMark = el<SVGPathElement>('sky-facing-mark');
  const facingHint = el<HTMLElement>('oc-facing-hint');

  const rotation = new RotationAccumulator();
  /** Read once — the glyphs are fixed markup, only their tilt changes. */
  const labels = uprightLabels(rotateG);

  const feed = createHeadingFeed((deg) => {
    /**
     * Two things this line has to get right, both of which it used to get
     * wrong — see the note in SkyDial.astro for the first.
     *
     * The pivot is named explicitly rather than left to `transform-origin`,
     * which cannot express the face centre unambiguously under this viewBox.
     *
     * And the angle is ACCUMULATED, not the raw 0–360 heading. Handing a
     * value that wraps to a transition makes the dial take the long way round
     * every time the user crosses north — a full 359° spin in 120ms, over and
     * over. The compass page has always accumulated for exactly this reason;
     * the sky pages were the ones feeding it raw.
     */
    const accumulated = rotation.push(deg);
    rotateG.setAttribute('transform', `rotate(${-accumulated} ${C} ${C})`);
    // Same angle back the other way, so the cardinal letters stay upright as
    // the card turns under them — see `lib/upright-labels.ts`.
    labels.set(accumulated);
  });

  function setFacing(on: boolean): void {
    for (const b of facingGroup.querySelectorAll<HTMLButtonElement>('[data-facing]')) {
      b.setAttribute('aria-pressed', String((b.dataset.facing === 'device') === on));
    }
    if (on) {
      delete facingMark.dataset.hidden;
      // Turns the transition on only while a heading is actually driving the
      // rose. The first reading has already been written by now, so it lands
      // instantly instead of sweeping in from north.
      rotateG.dataset.tracking = '';
    } else {
      feed.stop();
      facingMark.dataset.hidden = '';
      // Order matters: dropping the transition before clearing the rotation
      // means north-up snaps back rather than unwinding through the last
      // heading. The glyphs are cleared inside the same window, so they land
      // level in the same frame the card lands north-up.
      delete rotateG.dataset.tracking;
      rotateG.removeAttribute('transform');
      labels.clear();
      rotation.reset();
      facingHint.textContent = '';
    }
  }

  const canFace = facingGroup ? canOfferFacing() : false;

  /**
   * CSS has already hidden this wherever a pointer says there is no
   * magnetometer — see `FacingToggle.astro`. What is left for the script is
   * the one test a media query cannot make: a touch device carrying no
   * `DeviceOrientationEvent` at all.
   *
   * Note the direction. This only ever HIDES. The line it replaces was
   * `hidden = false`, which REVEALED the control a moment after load on every
   * phone and pushed 60px of readout, stats and copy down the page with it.
   * Hiding collapses a box instead of growing one, so nothing below can move
   * down — and on a desktop it re-hides something already `display: none`,
   * which changes nothing at all.
   */
  if (facingGroup && !canFace) facingGroup.hidden = true;

  if (facingGroup && canFace) {
    facingGroup.addEventListener('click', async (ev) => {
      const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-facing]');
      if (!btn) return;

      if (btn.dataset.facing === 'north') return setFacing(false);
      if (btn.getAttribute('aria-pressed') === 'true') return;

      btn.dataset.busy = 'true';
      facingHint.textContent = SKY.facingStarting;
      // Must be inside the click: iOS only grants motion access from a gesture.
      const state = await feed.start();
      delete btn.dataset.busy;

      if (state === 'live') {
        setFacing(true);
        facingHint.textContent = SKY.facingLive;
        return;
      }
      setFacing(false);
      facingHint.textContent = state === 'blocked' ? SKY.facingBlocked : SKY.facingUnsupported;
    });
  }

  /* --------------------------------------------------------------- start */

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInterval(timer);
    } else if (place) {
      tick();
      timer = window.setInterval(tick, TICK_MS);
    }
  });

  async function start(): Promise<void> {
    // Correct the clock before the first draw: five minutes of skew is 1.25°
    // of solar azimuth, which is visible on the dial.
    await syncClock();

    // A link may carry a moment as well as a place. `time` is only honoured
    // alongside a `date`, since a pinned minute with no day to hang it on
    // would silently reinterpret itself as today.
    const q = new URLSearchParams(location.search);
    const urlDate = q.get('date');
    const sharedDate = isValidDateKey(urlDate) ? urlDate : undefined;
    if (sharedDate) {
      const minutes = Number(q.get('time'));
      if (Number.isFinite(minutes) && minutes >= 0 && minutes < 1500) {
        live = false;
        pinnedMinutes = Math.floor(minutes);
      }
    }

    const fromUrl = placeFromUrl(HEMI);
    if (fromUrl) {
      // A shared link shouldn't quietly overwrite the recipient's own place.
      setPlace(fromUrl, false, sharedDate);
      return;
    }

    const stored = loadPlace();
    if (stored) {
      setPlace(stored, false, sharedDate);
      return;
    }

    // Only auto-locate when permission is already granted. Firing a prompt on
    // page load is how sites train people to reflexively hit Block.
    if (await geolocationAlreadyGranted()) {
      try {
        setPlace(await locateDevice(HEMI));
        return;
      } catch {
        /* fall through */
      }
    }

    // Last resort before making the visitor do the work: the approximate
    // origin already attached to their request. Costs no permission, no
    // sensor and no third party, and turns a blank instrument into a working
    // one. It is labelled as approximate and not remembered, so it never
    // hardens into a place the user appears to have chosen.
    const guess = await placeFromEdge(HEMI);
    if (guess) {
      setPlace(guess, false, sharedDate);
      return;
    }

    // Opened, but not focused — see `setPanel`. The prompt says what to do;
    // the visitor decides when the keyboard comes up.
    setPanel(true, { focus: false });
    msgEl.textContent = SKY.startPrompt;
  }

  void start();
}

/** Run `init` once the DOM is parsed. */
export function onReady(init: () => void): void {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
}
