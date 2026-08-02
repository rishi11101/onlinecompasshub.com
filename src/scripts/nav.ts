/**
 * Dismissal for the nav's `<details>` dropdowns.
 *
 * A native `<details>` closes only on its own summary, which is fine for an FAQ
 * row sitting in the flow and wrong for a menu floating over the page: every
 * other dropdown on the web closes when you click away from it, so one that
 * does not reads as stuck. The markup is untouched by this — it adds dismissal
 * and nothing else, so with the script blocked or still loading the menus open,
 * navigate and close on their own summary exactly as they did before.
 *
 * Driven off `[data-autoclose]` rather than a hard-coded pair of ids, so the
 * language switcher and the tool menu share one handler and any future dropdown
 * opts in by adding the attribute.
 */

const SELECTOR = 'details[data-autoclose]';

/** Close every open dropdown except one — usually the one being interacted with. */
function closeAll(except?: Element | null): void {
  for (const d of document.querySelectorAll<HTMLDetailsElement>(`${SELECTOR}[open]`)) {
    if (d !== except) d.open = false;
  }
}

/** The dropdown an event happened inside, or null for anywhere else. */
const owner = (event: Event): Element | null => {
  const target = event.target;
  return target instanceof Element ? target.closest(SELECTOR) : null;
};

/**
 * `pointerdown`, not `click`. Safari does not bubble click from arbitrary
 * elements up to the document unless they are interactive, so a tap on a
 * paragraph would never reach a click listener here — and the menu would stay
 * stuck open on exactly the platform this matters most on.
 *
 * Pressing the summary of an OPEN dropdown lands here first with the target
 * inside it, so it is spared, and the browser's own toggle then closes it.
 * Without that exemption the two would fight and the menu could not be shut
 * with the button that opened it.
 */
document.addEventListener('pointerdown', (event) => closeAll(owner(event)));

/** Tabbing out of a menu would otherwise leave it open behind the focus. */
document.addEventListener('focusin', (event) => closeAll(owner(event)));

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const open = document.querySelector<HTMLDetailsElement>(`${SELECTOR}[open]`);
  if (!open) return;
  open.open = false;
  // Focus would otherwise be left on a link that is no longer on screen.
  open.querySelector('summary')?.focus();
});

/**
 * The two panels are anchored to the same corner of the nav, so only one may be
 * down at a time — and the two listeners above are already enough to guarantee
 * it, because opening a dropdown always goes through one of them first.
 *
 * Pointer: `pointerdown` on the summary lands before the browser toggles it.
 * Keyboard: a summary cannot be activated without holding focus, and `focusin`
 * fires on the way in.
 *
 * A `toggle` listener looks like the obvious way to write this and is a trap.
 * `toggle` on `<details>` is QUEUED rather than dispatched synchronously, so
 * two panels opened in the same tick deliver their events in the order they
 * were opened — and the first handler to run then closes the one opened second,
 * leaving exactly the wrong panel down. Unreachable from real input, which is
 * precisely what makes it the kind of bug that survives.
 */
