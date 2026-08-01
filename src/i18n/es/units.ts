/**
 * Spanish compass points and duration forms.
 *
 * The letter that matters: Spanish writes **O** for *oeste* where English
 * writes W. It is the same glyph German uses for *Ost* — east — so this array
 * is the difference between a compass that points west and one that points
 * east. Nothing here is derived from the English set.
 *
 * The intercardinals follow from that: SO (suroeste), NO (noroeste), OSO
 * (oeste-suroeste), ONO (oeste-noroeste). "Noreste/sureste/suroeste/noroeste"
 * are used rather than the older "nordeste/sudeste/sudoeste" — both are
 * correct, but the first set dominates in Latin America and is understood
 * everywhere, and Latin America is most of the audience.
 */

/** Norte, Este, Sur, Oeste. */
export const cardinals4: readonly string[] = ['N', 'E', 'S', 'O'];

export const cardinals8: readonly string[] = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];

export const cardinals16: readonly string[] = [
  'N', 'NNE', 'NE', 'ENE',
  'E', 'ESE', 'SE', 'SSE',
  'S', 'SSO', 'SO', 'OSO',
  'O', 'ONO', 'NO', 'NNO',
];

/**
 * Written out, for the direction headline on the sun and moon pages.
 *
 * Hyphenated — "Oeste-noroeste" — rather than run together as
 * "Oestenoroeste". Both forms exist in Spanish; the hyphen is far easier to
 * read at a glance, which is the entire job of this line.
 */
export const cardinalNames16: readonly string[] = [
  'Norte', 'Nor-noreste', 'Noreste', 'Este-noreste',
  'Este', 'Este-sureste', 'Sureste', 'Sur-sureste',
  'Sur', 'Sur-suroeste', 'Suroeste', 'Oeste-suroeste',
  'Oeste', 'Oeste-noroeste', 'Noroeste', 'Nor-noroeste',
];

/** Spanish sets the unit off with a space and abbreviates minutes as "min". */
export const duration = {
  hoursMinutes: '{h} h {m} min',
  minutes: '{m} min',
};
