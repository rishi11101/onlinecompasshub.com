/**
 * Live compass heading, for Facing mode.
 *
 * A deliberately small slice of what compass.ts does: no wake lock, no demo
 * needle, no permission choreography — the sky pages only need "which way is
 * the device pointing". The maths itself comes from heading.ts, so the
 * tilt-compensation and the 359°/0° seam handling are the same tested code
 * the compass uses; only the event plumbing lives here.
 */

import { AngleSmoother, headingFromEuler } from './heading.ts';

interface WebkitOrientationEvent extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

type PermissionCapable = {
  requestPermission?: () => Promise<PermissionState | 'granted' | 'denied'>;
};

export type FeedState = 'idle' | 'waiting' | 'live' | 'blocked' | 'unsupported';

export interface HeadingFeed {
  /** Ask for permission if needed and start listening. */
  start(): Promise<FeedState>;
  stop(): void;
}

/**
 * Whether offering Facing mode makes sense at all.
 *
 * Hover plus a fine pointer means a mouse, and in practice a machine with no
 * magnetometer. Known synchronously, so the toggle is either present from the
 * first paint or never — no control that appears and then turns out to be
 * useless.
 */
export const canOfferFacing = (): boolean =>
  'DeviceOrientationEvent' in window && !matchMedia('(hover: hover) and (pointer: fine)').matches;

export function createHeadingFeed(onHeading: (deg: number) => void): HeadingFeed {
  const smoother = new AngleSmoother(0.25);
  let attached = false;
  let timeout = 0;
  let poll = 0;
  let sawReading = false;
  /** Resolver for an in-flight `start()`, so `stop()` can end it cleanly. */
  let settle: ((state: FeedState) => void) | null = null;

  /**
   * End the probe exactly once, clearing both timers.
   *
   * The interval used to be a local that only its own success path could
   * clear, so a device that never reported a heading left it polling every
   * 120ms for the life of the page. And `stop()` cleared the timeout without
   * settling the promise, so tapping North up while the probe was still
   * running left the awaiting click handler hung and its button stuck busy.
   */
  function finish(state: FeedState): void {
    clearTimeout(timeout);
    clearInterval(poll);
    const resolve = settle;
    settle = null;
    resolve?.(state);
  }

  function onOrient(event: DeviceOrientationEvent): void {
    const e = event as WebkitOrientationEvent;
    let h: number | null = null;

    if (typeof e.webkitCompassHeading === 'number' && !Number.isNaN(e.webkitCompassHeading)) {
      // iOS already tilt-compensates this via CoreMotion. Trust it.
      h = e.webkitCompassHeading;
    } else if (e.absolute && e.alpha !== null && e.beta !== null && e.gamma !== null) {
      h = headingFromEuler(e.alpha, e.beta, e.gamma);
    }

    if (h === null) return;
    sawReading = true;
    onHeading(smoother.push(h));
  }

  function attach(): void {
    if (attached) return;
    // `deviceorientationabsolute` is the earth-referenced one. Plain
    // `deviceorientation` is only absolute on iOS, via webkitCompassHeading.
    addEventListener('deviceorientationabsolute', onOrient as EventListener, true);
    addEventListener('deviceorientation', onOrient as EventListener, true);
    attached = true;
  }

  return {
    async start(): Promise<FeedState> {
      const DOE = window.DeviceOrientationEvent as (typeof DeviceOrientationEvent & PermissionCapable) | undefined;
      if (!DOE) return 'unsupported';

      if (typeof DOE.requestPermission === 'function') {
        try {
          if ((await DOE.requestPermission()) !== 'granted') return 'blocked';
        } catch {
          // Throws when not called from a user gesture, which is also a
          // refusal as far as the caller is concerned.
          return 'blocked';
        }
      }

      sawReading = false;
      smoother.reset();
      attach();

      // Android fires nothing at all on a device without a magnetometer, so
      // silence has to be treated as an answer rather than waited on forever.
      return await new Promise<FeedState>((resolve) => {
        settle = resolve;
        timeout = window.setTimeout(() => finish(sawReading ? 'live' : 'unsupported'), 1500);
        poll = window.setInterval(() => {
          if (sawReading) finish('live');
        }, 120);
      });
    },

    stop(): void {
      finish('idle');
      if (!attached) return;
      removeEventListener('deviceorientationabsolute', onOrient as EventListener, true);
      removeEventListener('deviceorientation', onOrient as EventListener, true);
      attached = false;
      smoother.reset();
    },
  };
}
