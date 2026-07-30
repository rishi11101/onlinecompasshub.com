/**
 * Shared controller for the sky pages.
 *
 * The Sun and Moon pages differ only in what they compute; resolving a place,
 * driving the search box, scheduling the tick and invalidating on a date
 * change are identical. That logic lives here so the two pages stay honest
 * about being the same instrument pointed at different bodies.
 *
 * The page supplies two hooks. `onPlace` fires when the location or the local
 * calendar date changes and is where the expensive day-scoped work belongs.
 * `onTick` fires every 30 seconds with the current instant.
 */

import { now, syncClock } from '../lib/clock.ts';
import {
  type Place,
  formatCoords,
  geolocationAlreadyGranted,
  loadPlace,
  loadRecents,
  locateDevice,
  placeFromCoords,
  placeFromUrl,
  placeToQuery,
  savePlace,
  searchPlaces,
} from '../lib/location.ts';
import { canOfferFacing, createHeadingFeed } from '../lib/orientation.ts';
import { formatZoneLabel, localDateKey } from '../lib/time.ts';

export const el = <T extends Element>(id: string): T => document.getElementById(id) as unknown as T;

/** "35.68, 139.65" and friends — a paste, not a search. */
const COORD_PAIR = /^\s*(-?\d{1,3}(?:\.\d+)?)\s*[,;\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/;

const TICK_MS = 30000;

export interface SkyPageHooks {
  /** Location or local date changed — recompute the day's events. */
  onPlace(place: Place): void;
  /** Every tick, and immediately after onPlace. */
  onTick(place: Place, nowMs: number): void;
}

export function createSkyPage(hooks: SkyPageHooks): void {
  const nameEl = el<HTMLElement>('loc-name');
  const subEl = el<HTMLElement>('loc-sub');
  const changeBtn = el<HTMLButtonElement>('loc-change');
  const panel = el<HTMLElement>('loc-panel');
  const searchInput = el<HTMLInputElement>('loc-search');
  const locateBtn = el<HTMLButtonElement>('loc-locate');
  const msgEl = el<HTMLElement>('loc-msg');
  const resultsEl = el<HTMLUListElement>('loc-results');

  let place: Place | null = null;
  let dayKey = '';
  let timer = 0;

  /* --------------------------------------------------------------- state */

  function tick(): void {
    if (!place) return;
    // The place's midnight is what invalidates the day's events, not the
    // viewer's — someone in Delhi watching Reykjavík rolls over at Icelandic
    // midnight.
    const key = localDateKey(now(), place.timezone);
    if (key !== dayKey) {
      dayKey = key;
      hooks.onPlace(place);
    }
    hooks.onTick(place, now());
  }

  function setPlace(next: Place, remember = true): void {
    place = next;
    if (remember) savePlace(next);

    nameEl.textContent = next.name;
    const bits = [formatCoords(next.lat, next.lon), formatZoneLabel(now(), next.timezone)];
    if (next.elevation) bits.push(`${Math.round(next.elevation)} m`);
    subEl.textContent = bits.join(' · ');

    // Keep the URL shareable without stacking a history entry per search.
    history.replaceState(null, '', `${location.pathname}?${placeToQuery(next)}`);

    dayKey = localDateKey(now(), next.timezone);
    hooks.onPlace(next);
    hooks.onTick(next, now());

    clearInterval(timer);
    timer = window.setInterval(tick, TICK_MS);
  }

  /* ------------------------------------------------------------------ UI */

  function setPanel(open: boolean): void {
    panel.hidden = !open;
    changeBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      searchInput.focus();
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
      setPlace(await withBusy(locateBtn, 'Locating…', locateDevice));
      setPanel(false);
    } catch {
      msgEl.textContent = 'Could not get your location. Allow location access, or search for a city.';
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
      meta.textContent = formatZoneLabel(now(), p.timezone);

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
    msgEl.textContent = recents.length ? 'Recent' : '';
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

  async function runSearch(query: string): Promise<void> {
    const coords = COORD_PAIR.exec(query);
    if (coords) {
      const lat = Number(coords[1]);
      const lon = Number(coords[2]);
      if (Math.abs(lat) > 90 || Math.abs(lon) > 180) {
        msgEl.textContent = 'Latitude must be within ±90 and longitude within ±180.';
        resultsEl.textContent = '';
        return;
      }
      msgEl.textContent = 'Using your device timezone for these coordinates.';
      resultsEl.textContent = '';
      setPlace(await placeFromCoords(lat, lon));
      setPanel(false);
      searchInput.value = '';
      return;
    }

    // Only the newest query may write results — a slow response for "to"
    // must not overwrite the results already shown for "tokyo".
    const token = ++searchToken;
    inflight?.abort();
    inflight = new AbortController();

    msgEl.textContent = 'Searching…';
    try {
      const hits = await searchPlaces(query, inflight.signal);
      if (token !== searchToken) return;
      msgEl.textContent = hits.length ? '' : 'No matching place found.';
      renderOptions(hits);
    } catch (err) {
      if ((err as Error).name === 'AbortError' || token !== searchToken) return;
      msgEl.textContent = 'Search is unavailable. Try again, or paste coordinates.';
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

  const feed = createHeadingFeed((deg) => {
    rotateG.style.transform = `rotate(${-deg}deg)`;
  });

  function setFacing(on: boolean): void {
    for (const b of facingGroup.querySelectorAll<HTMLButtonElement>('[data-facing]')) {
      b.setAttribute('aria-pressed', String((b.dataset.facing === 'device') === on));
    }
    if (on) {
      delete facingMark.dataset.hidden;
    } else {
      feed.stop();
      facingMark.dataset.hidden = '';
      rotateG.style.transform = '';
      facingHint.textContent = '';
    }
  }

  if (facingGroup && canOfferFacing()) {
    facingGroup.hidden = false;
    facingGroup.addEventListener('click', async (ev) => {
      const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-facing]');
      if (!btn) return;

      if (btn.dataset.facing === 'north') return setFacing(false);
      if (btn.getAttribute('aria-pressed') === 'true') return;

      btn.dataset.busy = 'true';
      facingHint.textContent = 'Starting compass…';
      // Must be inside the click: iOS only grants motion access from a gesture.
      const state = await feed.start();
      delete btn.dataset.busy;

      if (state === 'live') {
        setFacing(true);
        facingHint.textContent = 'Turn until the marker reaches the top.';
        return;
      }
      setFacing(false);
      facingHint.textContent =
        state === 'blocked'
          ? 'Motion access is blocked. Allow it for this site, then tap Facing again.'
          : 'This device has no compass sensor.';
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

    const fromUrl = placeFromUrl();
    if (fromUrl) {
      // A shared link shouldn't quietly overwrite the recipient's own place.
      setPlace(fromUrl, false);
      return;
    }

    const stored = loadPlace();
    if (stored) {
      setPlace(stored, false);
      return;
    }

    // Only auto-locate when permission is already granted. Firing a prompt on
    // page load is how sites train people to reflexively hit Block.
    if (await geolocationAlreadyGranted()) {
      try {
        setPlace(await locateDevice());
        return;
      } catch {
        /* fall through to the prompt */
      }
    }

    setPanel(true);
    msgEl.textContent = 'Search a city, or use your current location.';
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
