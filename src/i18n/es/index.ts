/**
 * Spanish. Checked against the English shape by the `Dictionary` type, so a
 * key missing here is a build failure rather than an `undefined` on the page.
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

export const es = {
  ui,
  meta,
  faq,
  messages,
  units: { cardinals4, cardinals8, cardinals16, cardinalNames16, duration },
};
