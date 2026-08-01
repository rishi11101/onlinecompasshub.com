/**
 * French compass points and duration forms.
 *
 * **O is ouest — WEST**, the same letter and the same meaning as in Spanish
 * and Portuguese, and the exact opposite of German, where O is Ost. These five
 * locales sit next to each other in this directory; do not copy a cardinal
 * array between them.
 *
 * French maritime writing sometimes borrows W for ouest from international
 * usage, but O is what French maps, weather and school geography use, and it
 * is what a reader expects on a rose.
 */

/** Nord, Est, Sud, **Ouest**. */
export const cardinals4: readonly string[] = ['N', 'E', 'S', 'O'];

export const cardinals8: readonly string[] = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];

export const cardinals16: readonly string[] = [
  'N', 'NNE', 'NE', 'ENE',
  'E', 'ESE', 'SE', 'SSE',
  'S', 'SSO', 'SO', 'OSO',
  'O', 'ONO', 'NO', 'NNO',
];

/**
 * Written out, for the direction headline. French hyphenates and capitalises
 * every element — Ouest-Nord-Ouest — which runs two characters longer than the
 * English equivalent and is the longest set of any Latin locale here.
 */
export const cardinalNames16: readonly string[] = [
  'Nord', 'Nord-Nord-Est', 'Nord-Est', 'Est-Nord-Est',
  'Est', 'Est-Sud-Est', 'Sud-Est', 'Sud-Sud-Est',
  'Sud', 'Sud-Sud-Ouest', 'Sud-Ouest', 'Ouest-Sud-Ouest',
  'Ouest', 'Ouest-Nord-Ouest', 'Nord-Ouest', 'Nord-Nord-Ouest',
];

/** French sets a space before the unit, and abbreviates minutes as "min". */
export const duration = {
  hoursMinutes: '{h} h {m} min',
  minutes: '{m} min',
};
