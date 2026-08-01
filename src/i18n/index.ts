/**
 * Dictionary registry.
 *
 * Server-side only in practice — importing this pulls in every language, which
 * is fine at build time and would be wrong in a browser bundle. Client scripts
 * import `t` from `./t.ts` and read their strings from the page instead.
 */

import type { Locale } from './config.ts';
import { en } from './en/index.ts';
import { es } from './es/index.ts';
import { pt } from './pt/index.ts';
import { de } from './de/index.ts';
import { id } from './id/index.ts';
import { ja } from './ja/index.ts';
import { fr } from './fr/index.ts';
import { vi } from './vi/index.ts';
import { tr } from './tr/index.ts';
import { hi } from './hi/index.ts';

/**
 * The contract. Derived from English rather than hand-written, so the two can
 * never disagree: adding a key to `en/` immediately makes every other locale
 * incomplete, which is the error you want.
 */
export type Dictionary = typeof en;

/**
 * `Record<Locale, Dictionary>` is the gate described in `config.ts`. Adding a
 * code to `LOCALES` breaks this line until its dictionary exists.
 */
const DICTIONARIES: Record<Locale, Dictionary> = { en, es, pt, de, id, ja, fr, vi, tr, hi };

export const getDictionary = (locale: Locale): Dictionary => DICTIONARIES[locale];

export { t } from './t.ts';
