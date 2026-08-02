import {
  HeadingDamper,
  OrientationCoverage,
  RotationAccumulator,
  StuckDetector,
  cardinalOf,
  headingFromEuler,
  norm360,
  shortestDelta,
} from '../lib/heading.ts';
import { uprightLabels } from '../lib/upright-labels.ts';
import { bundle, num, t } from './i18n-runtime.ts';
// Type-only, so nothing from the dictionary registry reaches this bundle.
import type { CompassBundle } from '../i18n/bundle.ts';

type Status = 'preview' | 'need-permission' | 'waiting' | 'live' | 'blocked' | 'unsupported';
type Mode = 'magnetic' | 'true';

interface WebkitOrientationEvent extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
  webkitCompassAccuracy?: number;
}

/**
 * iOS 13 gates motion sensors behind a user-gesture prompt, adding a static
 * `requestPermission` to both DeviceOrientationEvent and DeviceMotionEvent.
 * Kept as its own type so it can be intersected with either constructor —
 * the two don't overlap structurally, so reusing the orientation one for
 * motion needed a cast through `unknown` to compile.
 */
type PermissionCapable = {
  requestPermission?: () => Promise<PermissionState | 'granted' | 'denied'>;
};

type PermissionCapableDOE = typeof DeviceOrientationEvent & PermissionCapable;

const el = <T extends HTMLElement | SVGElement>(id: string): T =>
  document.getElementById(id) as unknown as T;

function init(): void {
  const rose = el<SVGGElement>('oc-rose');
  const degEl = el('oc-deg');
  const cardEl = el('oc-cardinal');
  const refEl = el('oc-ref');
  const cta = el<HTMLButtonElement>('oc-cta');
  const coordsBtn = el<HTMLButtonElement>('oc-coords');
  const modeGroup = el('oc-mode');
  const liveDot = el('oc-live-dot');
  const infoEl = el('oc-info-text');
  const srEl = el('oc-sr');
  const cal = el<HTMLElement>('oc-cal');
  const calDone = el<HTMLButtonElement>('oc-cal-done');
  const calRing = el<SVGCircleElement>('oc-cal-ring');
  const calHint = el('oc-cal-hint');
  const modal = el<HTMLDialogElement>('oc-modal');
  const modalClose = el<HTMLButtonElement>('oc-modal-close');
  const modalLoc = el<HTMLElement>('oc-modal-loc');
  const copyBtn = el<HTMLButtonElement>('oc-copy');

  /**
   * Bail out BEFORE touching the string bundle. This guard has to stay above
   * everything that reads it.
   *
   * Rollup packs the shared library code into the same chunk as this script,
   * and `lib/location.ts` pulls that chunk in — so this module is EVALUATED on
   * the sun and moon pages as well, where none of these elements exist. Those
   * pages carry a differently shaped bundle with no `msg` key, so reading it
   * up here throws during module evaluation, and a module that fails to
   * evaluate takes every importer down with it: the sun page's own script
   * never runs and the whole page sits on its placeholder dashes.
   *
   * The original monolingual version was safe by accident — it had nothing to
   * read before this line. Now it has, so the ordering is load-bearing.
   */
  if (!rose || !degEl) return;

  const {
    locale: L,
    msg: M,
    hemisphere: HEMI,
    cardinals: CARDINALS,
    shareUrl: SHARE_URL,
  } = bundle<CompassBundle>();

  /**
   * Deliberately sparse. The strip only speaks when it has something the
   * interface cannot already show: the green CTA covers `need-permission`,
   * and a needle that tracks your movement covers `waiting`.
   *
   * The demo line must stay short enough to hold ONE line at 360px. It appears
   * automatically 3s after load, with no user input, so a wrap would grow the
   * strip and shift the whole (vertically centred) card — a pure CLS penalty.
   * That constraint is on the TRANSLATION as much as the English: a language
   * that needs more words here has to find shorter ones. The longer messages
   * below are all reached by tapping something, and user-initiated shifts
   * don't count against it.
   */
  const INFO: Partial<Record<Status, string>> = {
    preview: M.infoPreview,
    unsupported: M.infoPreview,
    blocked: M.infoBlocked,
    live: M.infoLive,
  };

  const damper = new HeadingDamper();
  const rotation = new RotationAccumulator();
  /**
   * Unwrapped RAW headings, for the stuck detector alone.
   *
   * Kept apart from `rotation`, which unwraps the DAMPED angle for the
   * transform. Feeding the detector the damped stream would be self-defeating:
   * its whole job is to notice a magnetometer that has stopped responding, and
   * a filter's output is smooth by construction — so a healthy sensor easing
   * into place would read as frozen and pop the figure-8 overlay unprompted.
   * It watches the sensor, so it gets what the sensor said.
   */
  const rawRotation = new RotationAccumulator();
  /** Read once — the glyphs are fixed markup, only their tilt changes. */
  const labels = uprightLabels(rose);

  let status: Status = 'preview';
  let mode: Mode = 'magnetic';

  const isLive = (): boolean => status === 'live';

  let magnetic: number | null = null;
  let frame = 0;
  let lastFrame = 0;
  /** Consecutive frames that moved less than `SETTLE_DEG`. */
  let idleFrames = 0;
  let demoRunning = false;
  let demoAngle = 22;
  let lastSrUpdate = 0;
  let infoHold = 0;

  /** Last integer written to the readout, so noise cannot flicker the digits. */
  let shownDeg: number | null = null;
  let shownCardinal = '';

  let coords: GeolocationCoordinates | null = null;
  /** Read through a call so `await`-crossing narrowing cannot collapse it. */
  const currentCoords = (): GeolocationCoordinates | null => coords;
  let declination = 0;
  let declinationReady = false;
  let coordsText = '';
  let declText = '';
  let declShort = '';

  let calibrating = false;
  let calDismissed = false;
  /**
   * The visitor ASKED for this guide, rather than the page offering it.
   *
   * The distinction decides who is allowed to close it. A guide the page put
   * up because the reading looked wrong should withdraw itself the moment the
   * reading looks right — nothing is being asked of anyone. A guide the
   * visitor opened by tapping Recalibrate is a task they chose to start, and
   * the page has no business cancelling it because the sensor currently
   * claims to be fine. That is exactly what it used to do: see the accuracy
   * branch in `onOrient`.
   */
  let calManual = false;
  /**
   * Most recent `webkitCompassAccuracy`, in degrees, or null on every platform
   * that does not report one — which is all of them except iOS.
   *
   * Kept because it is the ONLY evidence available that a calibration
   * actually worked, and the difference between saying so and guessing.
   */
  let compassAccuracy: number | null = null;

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // A device with hover and a fine pointer is, in practice, a machine with no
  // magnetometer. Known synchronously, so the button can be labelled right
  // from the first paint instead of flip-flopping three seconds later.
  const likelyNoSensor = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------------------------------------------------------------- paint */

  /**
   * Below this much movement in a frame the dial is, to the eye, stopped:
   * 0.05° at r=100 is under a tenth of a pixel. Holding for a stretch of
   * frames before believing it keeps a needle merely passing through a
   * momentary lull from parking itself mid-turn.
   *
   * Note what this does and does not buy. A sensor that goes quiet — Android
   * commonly stops reporting once a device is genuinely motionless — lets the
   * loop stop, and the page then costs nothing at all. A sensor that keeps
   * chattering noise does NOT settle, because each reading is new data that
   * has to be filtered; there the loop keeps running, exactly as the old
   * per-event code did. This is a saving in the quiet case, not a claim about
   * every case.
   */
  const SETTLE_DEG = 0.05;
  const SETTLE_FRAMES = 20;

  /**
   * How far the damped heading must sit from the printed integer before the
   * digits are rewritten. Without it, noise straddling a boundary flickers the
   * readout between 187 and 188 several times a second — the number reads as
   * unstable even while the needle looks calm.
   */
  const READOUT_HYSTERESIS = 0.7;

  /**
   * One loop, owning all motion.
   *
   * It runs on the display's clock rather than the sensor's, which is the
   * whole point: `deviceorientation` arrives at a rate that varies by device
   * and wobbles as the system gets busy, and the old code drew a frame per
   * event and left a CSS transition to fill the gaps. That put two smoothers
   * in series whose balance shifted with the reporting rate — the lurch-stall
   * -lurch this replaces. Now the sensor only ever parks a target; the damper
   * decides what is drawn, every frame, on even timing.
   */
  function startLoop(): void {
    if (frame) return;
    lastFrame = performance.now();
    idleFrames = 0;
    frame = requestAnimationFrame(tick);
  }

  function stopLoop(): void {
    if (!frame) return;
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function tick(now: number): void {
    frame = 0;
    const dt = now - lastFrame;
    lastFrame = now;

    // The demo needle advances on elapsed time, not per frame, so it drifts at
    // the same 9°/s whatever the refresh rate.
    if (demoRunning) {
      if (status === 'live') {
        demoRunning = false;
      } else {
        demoAngle = norm360(demoAngle + (dt / 1000) * 9);
        magnetic = demoAngle;
      }
    }

    if (magnetic === null) return;

    const shown = damper.push(norm360(magnetic + (mode === 'true' ? declination : 0)), dt);
    draw(shown, now);

    // A still phone stops costing frames. Any new reading, or a mode change,
    // starts the loop again — and the demo never settles, it is motion.
    idleFrames = !demoRunning && Math.abs(damper.lastStep) < SETTLE_DEG ? idleFrames + 1 : 0;
    if (idleFrames < SETTLE_FRAMES) frame = requestAnimationFrame(tick);
  }

  function draw(shown: number, now: number): void {
    const accumulated = rotation.push(shown);
    rose.style.transform = `rotate(${-accumulated}deg)`;
    // The card turns; the letters printed on it do not. Same angle back the
    // other way, so each glyph stays upright while still travelling round the
    // ring — see `lib/upright-labels.ts`.
    labels.set(accumulated);

    if (shownDeg === null || Math.abs(shortestDelta(shownDeg, shown)) >= READOUT_HYSTERESIS) {
      shownDeg = Math.round(shown);
      degEl.textContent = `${shownDeg % 360}°`;
      const cardinal = cardinalOf(shownDeg, CARDINALS);
      if (cardinal !== shownCardinal) {
        shownCardinal = cardinal;
        cardEl.textContent = cardinal;
      }
    }

    // Announce sparingly — a live region on a value changing 60× a second
    // is unusable with a screen reader. Announced from the SETTLED integer, so
    // what is read out is the number on screen rather than one a fraction of a
    // degree either side of it.
    if (srEl && now - lastSrUpdate > 3000) {
      lastSrUpdate = now;
      const announced = shownDeg ?? Math.round(shown);
      srEl.textContent = t(M.srHeading, {
        deg: announced % 360,
        cardinal: cardinalOf(announced, CARDINALS),
      });
    }
  }

  /* ----------------------------------------------------------------- info */

  /** What the strip shows when nothing transient is holding it. */
  function restingInfo(): string {
    // Declination only belongs here while it's actually being applied —
    // leaving it up in magnetic mode makes the toggle look broken.
    // Declination is reported whether or not there are coordinates to go with
    // it. It used to be appended to `coordsText`, which only the device fix
    // sets — so once True North could be resolved from the edge instead, the
    // correction was being applied silently with nothing on screen to show it.
    const parts: string[] = [];
    if (coordsText) parts.push(coordsText);
    if (mode === 'true' && declText) parts.push(declText);
    if (parts.length) return parts.join(' · ');
    // The strip is now the only place that says the needle is a demo — the
    // caption inside the dial was removed, because a disclaimer stamped across
    // the instrument is the first thing a visitor reads. It still has to be
    // said somewhere, and a quiet line under the card is the right volume for
    // it. Short enough to hold one line at 360px, so it cannot shift the card.
    return INFO[status] ?? '';
  }

  function setInfo(text: string, holdMs = 0): void {
    if (holdMs === 0 && performance.now() < infoHold) return;
    infoEl.textContent = text;
    if (holdMs > 0) {
      infoHold = performance.now() + holdMs;
      setTimeout(() => {
        if (performance.now() >= infoHold) infoEl.textContent = restingInfo();
      }, holdMs + 30);
    }
  }

  const refreshInfo = (): void => setInfo(restingInfo());

  /* --------------------------------------------------------------- status */

  function setStatus(next: Status): void {
    status = next;

    // The moving needle is the real proof it's live, so this is only a
    // quiet confirmation: invisible unless the reading is real or refused.
    liveDot.dataset.state = next === 'live' ? 'live' : next === 'blocked' ? 'blocked' : 'idle';

    // Android starts on its own, so a setup prompt there is pure noise.
    // iOS genuinely needs one. Desktop keeps it too: the button really does
    // attempt to start the sensor, and reports back when there isn't one.
    const liveNow = next === 'live';
    const offersEnable = next === 'need-permission' || next === 'blocked' || likelyNoSensor;
    // Don't stomp on a loading label that a click is currently showing.
    if (!cta.dataset.busy) {
      cta.textContent = liveNow ? M.ctaRecalibrate : offersEnable ? M.ctaEnable : M.ctaCalibrate;
    }
    cta.dataset.variant = liveNow ? 'secondary' : offersEnable ? 'primary' : 'secondary';

    // The caption names the north reference, and only once there is a real
    // reading to name it for. It must not fall back to "MAGNETIC NORTH" while
    // the demo needle spins — that was the original bug — so anything short of
    // live blanks it and the notice below the card does the talking instead.
    // A non-breaking space rather than an empty string keeps the readout the
    // same height, so the degrees do not jump when a sensor comes alive.
    refEl.textContent = liveNow ? (mode === 'true' ? M.refTrue : M.refMagnetic) : ' ';

    if (!liveNow) setWakeLock(false);
    else void setWakeLock(true);

    refreshInfo();
  }

  /* ---------------------------------------------------------------- modal */

  function openModal(): void {
    // Fold in whatever *does* work on this machine, so the tap pays off
    // instead of being a pure rejection.
    if (coordsText) {
      modalLoc.textContent = declText
        ? t(M.modalPlaceDeclination, { place: coordsText, decl: declShort })
        : t(M.modalPlace, { place: coordsText });
      modalLoc.hidden = false;
    } else {
      modalLoc.hidden = true;
    }
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', '');
  }

  modalClose.addEventListener('click', () => modal.close());

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(SHARE_URL);
      copyBtn.textContent = M.copied;
    } catch {
      // Clipboard access can be refused. Select the URL so the usual
      // keyboard shortcut still works, whatever platform this is.
      const url = modal.querySelector('code');
      if (url) {
        const range = document.createRange();
        range.selectNodeContents(url);
        const sel = getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
      copyBtn.textContent = M.selected;
    }
    setTimeout(() => (copyBtn.textContent = M.copy), 2000);
  });

  /* ---------------------------------------------------------- calibration */

  const coverage = new OrientationCoverage();
  const RING_LEN = 289.03; // 2πr for r=46 in the overlay's 100×100 viewBox
  let shownPct = -1;

  function showCalibration(manual = false): void {
    if (calibrating) return;
    calibrating = true;
    calManual = manual;
    if (manual) calDismissed = false;
    coverage.reset();
    shownPct = -1;
    paintCoverage();
    cal.hidden = false;
  }

  /**
   * iOS is the only platform that can tell us the fix is genuinely good, so it
   * is the only one where "Compass calibrated" is a statement rather than a
   * hope. Everywhere else the honest claim is that the gesture was completed.
   */
  const accuracyConfirmed = (): boolean =>
    compassAccuracy !== null && compassAccuracy >= 0 && compassAccuracy <= 15;

  /**
   * Take down a guide the page OFFERED, because whatever prompted it cleared.
   *
   * Silent on a guide the visitor asked for — that one ends when they finish
   * the figure-8 or tap Done, and nothing else may end it early.
   */
  function withdrawCalibration(): void {
    if (calibrating && !calManual) hideCalibration(true);
  }

  function paintCoverage(): void {
    const pct = Math.round(coverage.progress * 100);
    if (pct === shownPct) return; // avoid pointless DOM writes at sensor rate
    shownPct = pct;
    calRing.style.strokeDashoffset = String(RING_LEN * (1 - coverage.progress));
    calHint.textContent = pct >= 100 ? M.calHintDone : t(M.calHintProgress, { pct });
  }

  function hideCalibration(confirm: boolean): void {
    if (!calibrating) return;
    calibrating = false;
    calManual = false;
    cal.hidden = true;
    calHint.textContent = M.calHint;
    /**
     * Two different claims, because we are two different amounts of sure.
     *
     * With an accuracy value backing it, "Compass calibrated" is something the
     * device just told us. Without one — Android, always — completing the
     * figure-8 proves the GESTURE happened and nothing about its result, since
     * no browser exposes whether the OS re-solved its offsets. So it borrows
     * the ring's own already-hedged line rather than asserting a fix.
     *
     * `calHintDone` is reused rather than given a key of its own: it is the
     * same sentence in the same sense — the gesture is done, this should have
     * helped — and it is already written idiomatically in all ten locales.
     */
    if (confirm) setInfo(accuracyConfirmed() ? M.calibrated : M.calHintDone, 2500);
  }

  calDone.addEventListener('click', () => {
    calDismissed = true;
    hideCalibration(false);
  });

  /* --- stuck detection --------------------------------------------------- */

  const stuck = new StuckDetector();
  let motionAttached = false;

  function onMotion(e: DeviceMotionEvent): void {
    const a = e.accelerationIncludingGravity;
    if (!a || a.x === null || a.y === null || a.z === null) return;
    stuck.addMotion(Math.hypot(a.x, a.y, a.z));
  }

  function attachMotion(): void {
    if (motionAttached || !('DeviceMotionEvent' in window)) return;
    // iOS gates motion behind its own prompt and already reports accuracy
    // directly, so this heuristic is only needed where it needs no prompt.
    if (typeof (DeviceMotionEvent as PermissionCapable).requestPermission === 'function') return;
    addEventListener('devicemotion', onMotion, { passive: true });
    motionAttached = true;
  }

  function trackForStuck(accumulated: number): void {
    const verdict = stuck.addHeading(performance.now(), accumulated);
    if (verdict === 'stuck') {
      if (!calDismissed) showCalibration();
    } else if (verdict === 'ok') {
      // Reading again — clear the guide and let it re-arm for next time.
      // Withdrawn rather than hidden, for the same reason as the accuracy
      // branch: the heading recovering is grounds for taking back an offer,
      // not for cancelling a figure-8 the visitor is in the middle of.
      calDismissed = false;
      withdrawCalibration();
    }
  }

  /* ------------------------------------------------------------ wake lock */

  type WakeLockNavigator = Navigator & {
    wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> };
  };
  let wakeLock: { release: () => Promise<void> } | null = null;

  async function setWakeLock(on: boolean): Promise<void> {
    const nav = navigator as WakeLockNavigator;
    if (!nav.wakeLock) return;
    if (on && !wakeLock) {
      // Nobody wants the screen sleeping while they're following a bearing.
      try {
        wakeLock = await nav.wakeLock.request('screen');
      } catch {
        /* denied or not permitted — not worth surfacing */
      }
    } else if (!on && wakeLock) {
      try {
        await wakeLock.release();
      } catch {
        /* already gone */
      }
      wakeLock = null;
    }
  }

  /* ----------------------------------------------------------------- demo */

  // The demo no longer owns a second rAF loop of its own — it just marks
  // itself running and lets the one loop above advance it. Two loops meant two
  // schedulers writing the same transform.
  function startDemo(): void {
    if (demoRunning || reduceMotion) return;
    demoRunning = true;
    startLoop();
  }

  function stopDemo(): void {
    demoRunning = false;
  }

  /* --------------------------------------------------------------- sensor */

  function onOrient(event: DeviceOrientationEvent): void {
    const e = event as WebkitOrientationEvent;
    let h: number | null = null;

    if (typeof e.webkitCompassHeading === 'number' && !Number.isNaN(e.webkitCompassHeading)) {
      // iOS already tilt-compensates this via CoreMotion. Trust it.
      h = e.webkitCompassHeading;
      const acc = e.webkitCompassAccuracy;
      if (typeof acc === 'number') {
        compassAccuracy = acc;
        // Negative means uncalibrated; large means a poor fix.
        if ((acc < 0 || acc > 20) && !calDismissed) showCalibration();
        // Withdraw, not hide. This used to call hideCalibration outright, and
        // it is what made Recalibrate look broken on iPhone: the branch runs on
        // EVERY sensor event, so on a phone whose fix was already good the
        // guide the user had just asked for was torn down by the next event
        // ~16 ms later. They saw a flash and were told it was calibrated.
        else if (acc >= 0 && acc <= 15) withdrawCalibration();
      }
    } else if (e.absolute && e.alpha !== null && e.beta !== null && e.gamma !== null) {
      h = headingFromEuler(e.alpha, e.beta, e.gamma);
    }

    // Score how much of the orientation sphere the figure-8 has covered.
    if (calibrating && e.alpha !== null && e.beta !== null && e.gamma !== null) {
      coverage.add(e.alpha, e.beta, e.gamma);
      paintCoverage();
      if (coverage.complete) {
        // If it's still wrong, the stuck detector re-opens this in ~4.5s.
        hideCalibration(true);
      }
    }

    if (h === null) return;

    if (status !== 'live') {
      stopDemo();
      damper.reset();
      rotation.reset();
      rawRotation.reset();
      stuck.reset();
      setStatus('live');
      attachMotion();
    }

    // Raw. The sensor's only job now is to park a target — all smoothing
    // happens in the loop, on the display's clock.
    magnetic = h;
    // Fed at sensor rate from the unsmoothed stream, for the reason on
    // `rawRotation`.
    trackForStuck(rawRotation.push(h));
    startLoop();
  }

  function attach(): void {
    // `deviceorientationabsolute` is the earth-referenced one. Plain
    // `deviceorientation` is only absolute on iOS, via webkitCompassHeading.
    addEventListener('deviceorientationabsolute', onOrient as EventListener, true);
    addEventListener('deviceorientation', onOrient as EventListener, true);
  }

  /* ----------------------------------------------------------- permission */

  async function enable(): Promise<void> {
    const DOE = window.DeviceOrientationEvent as PermissionCapableDOE | undefined;
    if (!DOE) return setStatus('unsupported');

    if (typeof DOE.requestPermission === 'function') {
      try {
        const res = await DOE.requestPermission();
        if (res !== 'granted') return setStatus('blocked');
      } catch {
        return setStatus('blocked');
      }
    }
    attach();
    setStatus('waiting');
    startDemo();
    armSensorTimeout();
  }

  /* ------------------------------------------------------------- location */

  /**
   * "26.7696° N" — the hemisphere letter gets air, rather than being welded to
   * the degree sign where it read as one more digit of the number.
   *
   * The space is non-breaking on purpose. The strip below the card wraps, and
   * a plain space there would let a line end on "26.7696°" and start the next
   * with a lone "N", which is worse than the crowding this fixes.
   */
  const fmtCoord = (v: number, pos: string, neg: string): string =>
    `${Math.abs(v).toFixed(4)}° ${v >= 0 ? pos : neg}`;

  async function ensureLocation(): Promise<boolean> {
    if (coords) return true;
    if (!('geolocation' in navigator)) return false;

    const pos = await new Promise<GeolocationPosition | null>((resolve) => {
      navigator.geolocation.getCurrentPosition(resolve, () => resolve(null), {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 600000,
      });
    });
    if (!pos) return false;

    coords = pos.coords;
    // Comma, not the bare space it was. `restingInfo()` joins facts with " · ",
    // so a space left all four parts reading as one flat run — the comma binds
    // the pair into a single coordinate and lets the middot separate it from
    // the declination beside it.
    coordsText = `${fmtCoord(coords.latitude, HEMI.north, HEMI.south)}, ${fmtCoord(coords.longitude, HEMI.east, HEMI.west)}`;
    coordsBtn.setAttribute('aria-pressed', 'true');
    refreshInfo();
    return true;
  }

  /**
   * Coordinates good enough to correct magnetic north, without a prompt.
   *
   * Declination changes by roughly a tenth of a degree per fifty kilometres,
   * so the edge's city-level guess is far more precision than this needs — the
   * correction it produces is the same one GPS would produce. That makes True
   * North work on the first tap instead of behind a permission dialog.
   *
   * The device fix is still tried first when already granted, and is still the
   * fallback. Only the DECLINATION uses this; the Coordinates button keeps
   * asking for a real fix, because there the coordinates are the answer rather
   * than an input, and an approximate one would be a wrong answer.
   */
  async function coordsForDeclination(): Promise<{ lat: number; lon: number } | null> {
    // Read through a call, for the reason documented on the CTA handler:
    // `ensureLocation` assigns `coords` from inside a callback, which
    // control-flow analysis cannot see, so a direct read after the guard above
    // narrows to `never` and the checker rejects perfectly reachable code.
    const have = currentCoords();
    if (have) return { lat: have.latitude, lon: have.longitude };

    try {
      const { placeFromEdge } = await import('../lib/location.ts');
      const guess = await placeFromEdge(HEMI);
      if (guess) return { lat: guess.lat, lon: guess.lon };
    } catch {
      // `location.ts` is not in this page's bundle — it is a lazy chunk pulled
      // on the first True North tap, so it can fail on its own (offline after
      // load, or a deploy that invalidated it). Left uncaught that rejection
      // escaped setMode entirely and the button did nothing at all: no mode
      // change, no message. Falling through costs one permission prompt and
      // lands on the device fix, which was the only route before any of this.
    }

    if (!(await ensureLocation())) return null;
    const fix = currentCoords();
    return fix ? { lat: fix.latitude, lon: fix.longitude } : null;
  }

  async function ensureDeclination(): Promise<boolean> {
    if (declinationReady) return true;
    const at = await coordsForDeclination();
    if (!at) return false;

    try {
      // ~10 kB gzipped of WMM coefficients, fetched only if True North is used.
      const { magvar } = await import('magvar');
      declination = magvar(at.lat, at.lon);
    } catch {
      // A dropped connection mid-session shouldn't strand the control.
      return false;
    }
    declinationReady = true;

    const sign = declination >= 0 ? '+' : '−';
    declShort = `${sign}${num(Math.abs(declination), L)}°`;
    declText = t(M.declination, { v: declShort });
    refreshInfo();
    return true;
  }

  async function setMode(next: Mode): Promise<void> {
    if (next === mode) return;

    if (next === 'true') {
      const btn = modeGroup.querySelector<HTMLButtonElement>('[data-mode="true"]');
      // withLoading's `finally` clears the state even if the lazy WMM chunk
      // fails, so the control can't sit greyed out for the rest of the session.
      const ok = btn
        ? await withLoading(btn, M.locating, ensureDeclination)
        : await ensureDeclination();
      if (!ok) {
        setInfo(M.trueNorthFailed, 5000);
        return;
      }
    }

    mode = next;
    // Only a live reading gets a north label. Captioning a demo dial "TRUE
    // NORTH" would be a claim the needle cannot back up; on a machine without
    // a sensor the declination in the strip is the feedback instead.
    if (status === 'live') {
      refEl.textContent = next === 'true' ? M.refTrue : M.refMagnetic;
    }
    for (const b of modeGroup.querySelectorAll<HTMLButtonElement>('[data-mode]')) {
      b.setAttribute('aria-pressed', String(b.dataset.mode === next));
    }
    // Must run after `mode` is assigned: ensureDeclination() refreshes the
    // strip while the mode is still the old one, so the declination it just
    // calculated would otherwise never appear.
    refreshInfo();
    // The target has just jumped by the declination, so a settled loop has to
    // be woken to glide across to it.
    startLoop();
  }

  /* ------------------------------------------------------------- wire up  */

  /** Geolocation can take several seconds; never leave a button looking dead. */
  async function withLoading<T>(
    btn: HTMLElement,
    label: string,
    fn: () => Promise<T>,
  ): Promise<T> {
    const original = btn.textContent;
    btn.dataset.busy = 'true';
    btn.setAttribute('aria-busy', 'true');
    btn.textContent = label;
    try {
      return await fn();
    } finally {
      delete btn.dataset.busy;
      btn.removeAttribute('aria-busy');
      if (btn.textContent === label) btn.textContent = original;
    }
  }

  cta.addEventListener('click', async () => {
    if (status === 'live') return showCalibration(true);

    if (likelyNoSensor) {
      // Genuinely attempt it, then report the outcome — the button is doing
      // what it says, not opening a dialog that was always going to appear.
      await withLoading(cta, M.ctaChecking, async () => {
        await enable();
        await new Promise((r) => setTimeout(r, 1200));
      });
      // Read through a call so the narrowing from the guard above isn't
      // carried across the awaits: `enable()` reassigns `status` from inside
      // a callback, which control-flow analysis can't see, leaving the
      // checker convinced this can never be 'live'. It very much can — that
      // is the entire question being asked here.
      if (!isLive()) openModal();
      return;
    }
    void enable();
  });

  coordsBtn.addEventListener('click', async () => {
    if (coords) return; // already in the strip
    const ok = await withLoading(coordsBtn, M.locating, ensureLocation);
    if (!ok) setInfo(M.locationFailed, 5000);
  });

  modeGroup.addEventListener('click', (ev) => {
    const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-mode]');
    if (btn) void setMode(btn.dataset.mode as Mode);
  });

  // Don't burn battery animating a tab nobody is looking at.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopDemo();
      stopLoop();
      void setWakeLock(false);
    } else {
      if (status !== 'live') startDemo();
      else {
        void setWakeLock(true); // wake locks are dropped on hide
        startLoop();
      }
    }
  });

  /* --------------------------------------------------------------- start  */

  // Re-armable, so a later Enable tap can also fall back to the demo state
  // instead of stranding the page in a silent `waiting`.
  let sensorTimer = 0;
  function armSensorTimeout(): void {
    clearTimeout(sensorTimer);
    sensorTimer = window.setTimeout(() => {
      if (status === 'waiting') setStatus('preview');
    }, 3000);
  }

  const DOE = window.DeviceOrientationEvent as PermissionCapableDOE | undefined;
  if (!DOE) {
    setStatus('unsupported');
  } else if (typeof DOE.requestPermission === 'function') {
    setStatus('need-permission');
  } else {
    attach();
    setStatus('waiting');
    armSensorTimeout();
  }
  startDemo();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
