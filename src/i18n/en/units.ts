/**
 * Compass points and duration forms — the parts of the interface that are
 * measurements rather than copy.
 *
 * The cardinal arrays are written out in full rather than composed from four
 * letters, because composition is an English assumption. Spanish and French
 * put O (oeste / ouest) where English puts W; German puts O (Ost) where
 * English puts E, so the SAME glyph means opposite directions in two
 * neighbouring languages. Portuguese uses L for leste. Indonesian abandons the
 * Latin initials entirely — U/T/S/B for utara, timur, selatan, barat — and its
 * intercardinals are TL/TG/BD/BL, which no rule derives from U/T/S/B.
 *
 * Getting this wrong does not produce an awkward translation. It produces an
 * instrument that points the wrong way.
 */

/** Dial glyphs, clockwise from north. Indices are bearings: 0=N, 1=E, 2=S, 3=W. */
export const cardinals4: readonly string[] = ['N', 'E', 'S', 'W'];

/** Dial glyphs for the sun and moon rose, clockwise from north. */
export const cardinals8: readonly string[] = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

/** The compass readout's 16-point abbreviation, clockwise from north. */
export const cardinals16: readonly string[] = [
  'N', 'NNE', 'NE', 'ENE',
  'E', 'ESE', 'SE', 'SSE',
  'S', 'SSW', 'SW', 'WSW',
  'W', 'WNW', 'NW', 'NNW',
];

/**
 * Spelled out, for the sun and moon direction headline.
 *
 * "West-northwest" is what someone standing outside can act on; 287° is not,
 * unless they already think in bearings. Sentence case, because this is set as
 * a headline rather than run into a sentence.
 */
export const cardinalNames16: readonly string[] = [
  'North', 'North-northeast', 'Northeast', 'East-northeast',
  'East', 'East-southeast', 'Southeast', 'South-southeast',
  'South', 'South-southwest', 'Southwest', 'West-southwest',
  'West', 'West-northwest', 'Northwest', 'North-northwest',
];

/**
 * Day length and countdowns.
 *
 * Two forms rather than one, because the sub-hour case has to drop the hour
 * entirely — "0h 42m" is not something anyone writes. Languages that inflect
 * the unit, or that put it after the number with a space, express that here
 * rather than in the formatter.
 */
export const duration = {
  /** Both parts. `{h}` hours, `{m}` minutes. */
  hoursMinutes: '{h}h {m}m',
  /** Under an hour. */
  minutes: '{m}m',
};
