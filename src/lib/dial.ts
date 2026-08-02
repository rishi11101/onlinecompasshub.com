/**
 * Dial geometry — pure numbers, no markup.
 *
 * The compass rose and the sky dome are different instruments that happen to
 * share a ring: same 200×200 viewBox, same tick cadence, same cardinal
 * placement. Keeping the geometry here means they stay visually identical
 * without either component importing the other's DOM.
 *
 * Every angle is compass-style: 0° is up, increasing clockwise.
 */

/** viewBox centre. Every dial on the site draws into a 200×200 box. */
export const C = 100;

/** Polar → cartesian, 0° up and clockwise, rounded for compact markup. */
export function polar(deg: number, radius: number): { x: number; y: number } {
  const rad = ((deg - 90) * Math.PI) / 180;
  return {
    x: +(C + radius * Math.cos(rad)).toFixed(2),
    y: +(C + radius * Math.sin(rad)).toFixed(2),
  };
}

export interface Tick {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  major: boolean;
}

export interface TickOptions {
  /** Degrees between ticks. */
  step?: number;
  /** A tick is major when its bearing divides evenly by this. */
  majorEvery?: number;
  /** Where minor ticks begin, measured from the centre. */
  minorInner?: number;
  /** Where major ticks begin — longer, so they reach further in. */
  majorInner?: number;
  /** Outer end of every tick. */
  outer?: number;
  /**
   * Leave the 0° slot empty, for a rose that parks a brass north pointer
   * there instead.
   *
   * `CompassRose` passes it on every dial, so north's brass mark is the
   * pointer rather than a major tick — which is what keeps all eight points
   * emphasised even though 0° carries no tick of its own. (This used to say
   * the sky dials wanted the tick. They render through the same component and
   * never have.)
   */
  skipNorth?: boolean;
}

/**
 * Ticks for a dial.
 *
 * The two inner radii were 84.5 and 79 — minor ticks 4.5 units long, major
 * ones 10. Shortened by half a unit and one and a half respectively, which
 * pulls the band in from the cardinal glyphs sitting at r=62 and lets the ring
 * read as graduation rather than as a second border. The outer edge does not
 * move: that is where the ring lines up with the brass circle at r=92, and
 * changing it would break the alignment rather than lighten anything.
 *
 * Deliberately changed HERE rather than per-caller, so the compass and the two
 * sky dials stay the same instrument — which is the whole reason this geometry
 * is shared.
 *
 * THE CADENCE IS NOT ARBITRARY, and 5/45 is the pair that makes the ring agree
 * with the glyphs on it.
 *
 * It was 6° with a brass major every 30°, which dates from a rose that carried
 * four letters. Adding the intercardinals broke it in both directions at once:
 * 45 is not a multiple of 6, so NE/SE/SW/NW had no tick at all beneath them —
 * not a faint one, none — while eight of the eleven majors (30°, 60°, 120°,
 * 150°, 210°, 240°, 300°, 330°) marked nothing in particular. The dial was
 * emphasising a graduation it no longer labelled.
 *
 * A 5° step puts a tick on every point, and a major every 45° makes all eight
 * of them brass: seven majors plus north, which is brass already — the pointer
 * replaces that tick, see `skipNorth`. Every heavy mark now names something.
 *
 * The 30° emphasis it gives up is a clock convention rather than a compass
 * one; published roses graduate at 5° and emphasise the points. The 5° minors
 * still carry the fine scale, and the exact bearing is in the readout anyway.
 *
 * Any future change here has to keep `majorEvery` a whole multiple of `step`,
 * and `step` a divisor of 45 — otherwise the points drift off the ring again,
 * silently, because nothing about that failure throws.
 */
export function dialTicks(options: TickOptions = {}): Tick[] {
  const {
    step = 5,
    majorEvery = 45,
    minorInner = 85,
    majorInner = 80.5,
    outer = 89,
    skipNorth = false,
  } = options;

  const ticks: Tick[] = [];
  for (let deg = 0; deg < 360; deg += step) {
    if (deg === 0 && skipNorth) continue;
    const major = deg % majorEvery === 0;
    const a = polar(deg, major ? majorInner : minorInner);
    const b = polar(deg, outer);
    ticks.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, major });
  }
  return ticks;
}

export interface CardinalPoint {
  label: string;
  deg: number;
  x: number;
  y: number;
}

/**
 * Cardinal glyph positions. r=62 keeps them clear of the pointer at r=74.
 *
 * Every dial passes eight labels, and the two weight them differently. On the
 * sun and moon pages all eight are equals: the whole task there is reading a
 * bearing off the ring, and NW is the difference between placing 287° instantly
 * and having to estimate it. The compass renders its four diagonals a tier
 * smaller — `subdueIntercardinals` in CompassRose — because the degree readout
 * in the middle already names the direction, which leaves the diagonals the
 * lighter job of showing where between the cardinals the needle sits.
 *
 * The compass carried four labels and no diagonals at all for a while, on the
 * argument that the readout made them clutter. It read as sparse rather than
 * uncluttered, and the four diagonal slots were the emptiest space on the face.
 *
 * Bearings are derived from the array's LENGTH and the labels' order — index 0
 * is north and they run clockwise — rather than stored beside each glyph. That
 * is what lets a language supply its own alphabet: Indonesian's U/T/S/B and
 * German's N/O/S/W drop in without anything here knowing what the letters mean.
 */
export function cardinalPoints(labels: readonly string[], radius = 62): CardinalPoint[] {
  const step = 360 / labels.length;
  return labels.map((label, i) => {
    const deg = i * step;
    return { label, deg, ...polar(deg, radius) };
  });
}

/* ------------------------------------------------------------ sky marker */

/**
 * Where the sun or moon sits on the instrument.
 *
 * This used to be a sky dome — radius carried altitude, rim was the horizon,
 * centre was overhead. It was more informative and it was the wrong call: a
 * projection you have to learn before the picture means anything, on a tool
 * people use for ten seconds. It needed a caption to explain itself, which is
 * the tell.
 *
 * Now the ring carries direction and nothing else, which is the question
 * actually being asked. Altitude is a number in the readout. The marker sits
 * OUTSIDE the face so it reads as "the sun is over there" rather than as a
 * point plotted inside a diagram.
 */
export const MARKER_RADIUS = 116;

/** Padded viewBox — the face spans 0–200, the marker needs room beyond it. */
export const SKY_VIEWBOX = '-30 -30 260 260';

export const markerPoint = (azimuth: number): { x: number; y: number } =>
  polar(azimuth, MARKER_RADIUS);

/* ------------------------------------------------------------ moon phase */

/**
 * SVG path for the lit portion of the Moon.
 *
 * The terminator is a circle seen edge-on, so it always projects to a half
 * ellipse: a half-disc bounded by an ellipse of semi-minor axis r·|1 − 2k|.
 * At the quarters that axis collapses to zero and the boundary is a straight
 * line; at new and full it equals r, and the ellipse either exactly cancels
 * the half-disc or completes it into a full circle.
 *
 * `waxing` puts the lit limb on the right, as seen from the northern
 * hemisphere. Southern observers see the Moon turned roughly 180°, so the
 * caller mirrors it — an approximation, since the true orientation depends on
 * the parallactic angle, but far closer than not flipping at all.
 */
export function moonPhasePath(radius: number, illumination: number, waxing: boolean): string {
  const k = Math.min(1, Math.max(0, illumination));
  const r = +radius.toFixed(3);
  const rx = +(radius * Math.abs(1 - 2 * k)).toFixed(3);

  // Outer arc traces the lit limb; the inner ellipse closes it. Below half
  // the ellipse bows the same way as the limb, cutting the disc down to a
  // crescent — above half it bows the other way and fills it out.
  //
  // Both arcs run between the same two poles, but the second starts at the
  // BOTTOM, where the sweep flag reverses which side it passes: sweep=1 is
  // increasing angle, which from the bottom point goes through the left.
  // Getting this backwards renders every phase as its own complement, and
  // the quarters still look right because rx=0 degenerates to a straight
  // line whichever way the flag points.
  const limb = waxing ? 1 : 0;
  const terminator = waxing === k < 0.5 ? 0 : 1;

  return `M0 ${-r}A${r} ${r} 0 0 ${limb} 0 ${r}A${rx} ${r} 0 0 ${terminator} 0 ${-r}Z`;
}
