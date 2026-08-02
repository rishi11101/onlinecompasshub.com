/**
 * Keeps the rose's cardinal glyphs the right way up while the card turns.
 *
 * A physical card compass prints its letters on the rotating card, so facing
 * south puts an upside-down S at the top. That is authentic and it reads as a
 * bug on a screen. Cancelling the card's rotation on each glyph leaves the
 * letters travelling around the ring — which is what carries the direction —
 * without any of them ever tipping over.
 *
 * The rotation is written as the SVG `transform` ATTRIBUTE with an explicit
 * centre, `rotate(θ cx cy)`, and that choice is load-bearing. The CSS route
 * needs `transform-box: view-box` plus a per-glyph `transform-origin`, which
 * is the trap documented in `global.css` and `SkyDial.astro`: that box takes
 * its SIZE from the viewBox but sits at the local origin, so every offset
 * viewBox resolves the origin somewhere else entirely. The sky dials start at
 * -30. Naming the centre outright means one thing in every engine, at any
 * viewBox, which is why `#sky-needle` is driven the same way.
 *
 * Each glyph's centre is read once here rather than per frame: they are fixed
 * at build time by `cardinalPoints`, so re-reading them 60 times a second
 * would be pure waste.
 */

interface Label {
  el: SVGTextElement;
  cx: string;
  cy: string;
}

export interface UprightLabels {
  /**
   * Counter-rotate every glyph by `deg`, which must be the SAME accumulated
   * angle the card was turned by, negated. Accumulated rather than a wrapping
   * 0–360 heading, for the reason `RotationAccumulator` exists: a value that
   * jumps 359° would send the letters the long way round every time the user
   * crosses north, and the card would not go with them.
   */
  set(deg: number): void;
  /** Back to as-authored, for a dial that has stopped tracking. */
  clear(): void;
}

export function uprightLabels(root: ParentNode | null): UprightLabels {
  const labels: Label[] = root
    ? Array.from(root.querySelectorAll<SVGTextElement>('.oc-upright'), (el) => ({
        el,
        cx: el.getAttribute('x') ?? '0',
        cy: el.getAttribute('y') ?? '0',
      }))
    : [];

  return {
    set(deg: number): void {
      for (const l of labels) l.el.setAttribute('transform', `rotate(${deg} ${l.cx} ${l.cy})`);
    },
    clear(): void {
      for (const l of labels) l.el.removeAttribute('transform');
    },
  };
}
