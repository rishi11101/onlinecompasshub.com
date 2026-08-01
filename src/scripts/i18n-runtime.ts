/**
 * Reads the page's string bundle.
 *
 * Memoised because two modules want it — `sky-page.ts` for the shared chrome
 * and the sun or moon page for its own readouts — and both are looking at the
 * same element. Parsing it twice would be harmless but pointless.
 */

// From `bundle-id.ts`, not `bundle.ts`: the latter reaches every dictionary
// and importing it here would ship all of them to the browser.
import { BUNDLE_ID } from '../i18n/bundle-id.ts';

let cached: unknown;

export function bundle<T>(): T {
  if (cached === undefined) {
    const el = document.getElementById(BUNDLE_ID);
    try {
      cached = JSON.parse(el?.textContent ?? '{}');
    } catch {
      // A page that shipped without its blob should still run the instrument
      // rather than throw on boot; the readouts will simply be blank.
      cached = {};
    }
  }
  return cached as T;
}

export { t } from '../i18n/t.ts';

/**
 * A measurement, formatted for the reader's language.
 *
 * Seven of the ten locales here write 4,8 where English writes 4.8, and the
 * prose already does: the German article quotes a declination of 5,5°. Leaving
 * the live readouts on `toFixed` had the same page saying 5,5° in a sentence
 * and 4.8° in the panel above it.
 *
 * Angles and durations only. Coordinates deliberately keep the decimal POINT —
 * latitude and longitude are conventionally written that way even in
 * comma-locales, and "52,5200°N, 13,4050°O" makes the comma do two different
 * jobs in one line.
 */
export const num = (value: number, locale: string, digits = 1): string =>
  value.toLocaleString(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
