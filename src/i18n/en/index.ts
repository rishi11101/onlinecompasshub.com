/**
 * English. Also the SHAPE every other language is checked against — the
 * `Dictionary` type in `../index.ts` is derived from this object, so a locale
 * that forgets a key fails `astro check` rather than rendering `undefined`
 * somewhere nobody looks.
 */

import { faq } from './faq.ts';
import { messages } from './messages.ts';
import { meta } from './meta.ts';
import { ui } from './ui.ts';
import {
  cardinalNames16,
  cardinals16,
  cardinals4,
  cardinals8,
  duration,
} from './units.ts';

export const en = {
  ui,
  meta,
  faq,
  messages,
  units: { cardinals4, cardinals8, cardinals16, cardinalNames16, duration },
};
