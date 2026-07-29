import {
  AngleSmoother,
  RotationAccumulator,
  cardinalOf,
  headingFromEuler,
  norm360,
} from './heading';

type Status = 'preview' | 'need-permission' | 'waiting' | 'live' | 'blocked' | 'unsupported';
type Mode = 'magnetic' | 'true';

interface WebkitOrientationEvent extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
  webkitCompassAccuracy?: number;
}

const STATUS_LABEL: Record<Status, string> = {
  preview: 'Preview',
  'need-permission': 'Tap to Enable',
  waiting: 'Waiting…',
  live: 'Live',
  blocked: 'Blocked',
  unsupported: 'Preview',
};

const PRIVACY = 'Nothing is uploaded. Everything runs on your device.';

const INFO: Partial<Record<Status, string>> = {
  preview: 'Preview mode — open this on a phone for a live reading.',
  unsupported: 'This device has no compass sensor. Open the page on a phone.',
  'need-permission': 'Tap Enable Compass to start reading your heading.',
  blocked: 'Motion access is blocked. Allow it for this site in your browser settings, then tap Enable Compass.',
  live: PRIVACY,
  waiting: PRIVACY,
};

const CALIBRATE = 'Move the phone in a figure-8, clear of magnets and metal.';

const el = <T extends HTMLElement | SVGElement>(id: string): T =>
  document.getElementById(id) as unknown as T;

function init(): void {
  const rose = el<SVGGElement>('oc-rose');
  const degEl = el('oc-deg');
  const cardEl = el('oc-cardinal');
  const refEl = el('oc-ref');
  const statusText = el('oc-status-text');
  const statusDot = el('oc-status-dot');
  const cta = el<HTMLButtonElement>('oc-cta');
  const modeGroup = el('oc-mode');
  const infoEl = el('oc-info');
  const srEl = el('oc-sr');

  if (!rose || !degEl) return;

  const smoother = new AngleSmoother(0.25);
  const rotation = new RotationAccumulator();

  let status: Status = 'preview';
  let mode: Mode = 'magnetic';
  let declination = 0;
  let declinationReady = false;

  let magnetic: number | null = null;
  let frame = 0;
  let demo: number | null = null;
  let demoAngle = 22;
  let lastSrUpdate = 0;
  let infoHold = 0;

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- paint */

  function schedulePaint(): void {
    if (frame) return;
    frame = requestAnimationFrame(paint);
  }

  function paint(): void {
    frame = 0;
    if (magnetic === null) return;

    const shown = norm360(magnetic + (mode === 'true' ? declination : 0));
    rose.style.transform = `rotate(${-rotation.push(shown)}deg)`;
    degEl.textContent = `${Math.round(shown) % 360}°`;
    cardEl.textContent = cardinalOf(shown);

    // Announce sparingly — a live region on a value changing 60× a second
    // is unusable with a screen reader.
    const now = performance.now();
    if (srEl && now - lastSrUpdate > 3000) {
      lastSrUpdate = now;
      srEl.textContent = `${Math.round(shown)} degrees, ${cardinalOf(shown)}`;
    }
  }

  /* ----------------------------------------------------------------- info */

  function setInfo(text: string, holdMs = 0): void {
    if (holdMs === 0 && performance.now() < infoHold) return;
    infoEl.textContent = text;
    if (holdMs > 0) infoHold = performance.now() + holdMs;
  }

  /* --------------------------------------------------------------- status */

  function setStatus(next: Status): void {
    status = next;
    statusText.textContent = STATUS_LABEL[next];
    statusDot.dataset.state = next === 'live' ? 'live' : next === 'blocked' ? 'blocked' : 'wait';

    // Once live the sensor needs no starting, so the button becomes the
    // thing you actually reach for next: recalibration.
    const liveNow = next === 'live';
    cta.textContent = liveNow ? 'Recalibrate' : 'Enable Compass';
    cta.dataset.variant = liveNow ? 'secondary' : 'primary';

    setInfo(INFO[next] ?? PRIVACY);
  }

  /* ----------------------------------------------------------------- demo */

  function startDemo(): void {
    if (demo !== null || reduceMotion) return;
    let last = performance.now();
    const tick = (now: number): void => {
      if (status === 'live') return stopDemo();
      // Time-based, not frame-based, so it drifts at one rate on any display.
      demoAngle = norm360(demoAngle + ((now - last) / 1000) * 9);
      last = now;
      magnetic = demoAngle;
      paint();
      demo = requestAnimationFrame(tick);
    };
    demo = requestAnimationFrame(tick);
  }

  function stopDemo(): void {
    if (demo !== null) {
      cancelAnimationFrame(demo);
      demo = null;
    }
  }

  /* --------------------------------------------------------------- sensor */

  function onOrient(event: DeviceOrientationEvent): void {
    const e = event as WebkitOrientationEvent;
    let h: number | null = null;

    if (typeof e.webkitCompassHeading === 'number' && !Number.isNaN(e.webkitCompassHeading)) {
      // iOS already tilt-compensates this via CoreMotion. Trust it.
      h = e.webkitCompassHeading;
      const acc = e.webkitCompassAccuracy;
      // Negative accuracy means the magnetometer needs calibrating.
      if (typeof acc === 'number' && (acc < 0 || acc > 20)) setInfo(CALIBRATE);
    } else if (e.absolute && e.alpha !== null && e.beta !== null && e.gamma !== null) {
      h = headingFromEuler(e.alpha, e.beta, e.gamma);
    }

    if (h === null) return;

    if (status !== 'live') {
      stopDemo();
      smoother.reset();
      rotation.reset();
      setStatus('live');
    }

    magnetic = smoother.push(h);
    schedulePaint();
  }

  function attach(): void {
    // `deviceorientationabsolute` is the earth-referenced one. Plain
    // `deviceorientation` is only absolute on iOS, via webkitCompassHeading.
    addEventListener('deviceorientationabsolute', onOrient as EventListener, true);
    addEventListener('deviceorientation', onOrient as EventListener, true);
  }

  /* ----------------------------------------------------------- permission */

  type PermissionCapableDOE = typeof DeviceOrientationEvent & {
    requestPermission?: () => Promise<PermissionState | 'granted' | 'denied'>;
  };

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
  }

  /* ---------------------------------------------------------- declination */

  async function loadDeclination(): Promise<boolean> {
    if (declinationReady) return true;
    if (!('geolocation' in navigator)) return false;

    const pos = await new Promise<GeolocationPosition | null>((resolve) => {
      navigator.geolocation.getCurrentPosition(
        resolve,
        () => resolve(null),
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 },
      );
    });
    if (!pos) return false;

    // ~10 kB gzipped of WMM coefficients, fetched only if True North is used.
    const { magvar } = await import('magvar');
    declination = magvar(pos.coords.latitude, pos.coords.longitude);
    declinationReady = true;

    const sign = declination >= 0 ? '+' : '−';
    setInfo(`${sign}${Math.abs(declination).toFixed(1)}° declination at your location.`, 6000);
    return true;
  }

  async function setMode(next: Mode): Promise<void> {
    if (next === mode) return;

    if (next === 'true') {
      const btn = modeGroup.querySelector<HTMLButtonElement>('[data-mode="true"]');
      if (btn) btn.dataset.busy = 'true';
      const ok = await loadDeclination();
      if (btn) delete btn.dataset.busy;
      if (!ok) {
        setInfo('Location unavailable, so true north cannot be calculated.', 6000);
        return;
      }
    }

    mode = next;
    refEl.textContent = next === 'true' ? 'TRUE NORTH' : 'MAGNETIC NORTH';
    for (const b of modeGroup.querySelectorAll<HTMLButtonElement>('[data-mode]')) {
      b.setAttribute('aria-pressed', String(b.dataset.mode === next));
    }
    schedulePaint();
  }

  /* ------------------------------------------------------------- wire up  */

  cta.addEventListener('click', () => {
    if (status === 'live') setInfo(CALIBRATE, 8000);
    else void enable();
  });

  modeGroup.addEventListener('click', (ev) => {
    const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-mode]');
    if (btn) void setMode(btn.dataset.mode as Mode);
  });

  // Don't burn battery animating a tab nobody is looking at.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopDemo();
    else if (status !== 'live') startDemo();
  });

  const DOE = window.DeviceOrientationEvent as PermissionCapableDOE | undefined;
  if (!DOE) {
    setStatus('unsupported');
  } else if (typeof DOE.requestPermission === 'function') {
    setStatus('need-permission');
  } else {
    attach();
    setStatus('waiting');
  }
  startDemo();

  // If nothing arrives, there's no usable magnetometer (most desktops).
  setTimeout(() => {
    if (status === 'waiting') setStatus('preview');
  }, 3000);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
