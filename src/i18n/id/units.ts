/**
 * Indonesian compass points and duration forms.
 *
 * This is the locale that proves why `cardinalPoints` takes an array instead
 * of composing letters. Indonesian abandons the Latin initials entirely —
 * **U** utara, **T** timur, **S** selatan, **B** barat — and the
 * intercardinals are not built from them at all:
 *
 *   northeast  Timur Laut   → TL   ("east sea")
 *   southeast  Tenggara     → TG   (a single word, not selatan + timur)
 *   southwest  Barat Daya   → BD
 *   northwest  Barat Laut   → BL
 *
 * No rule derives TG from S and T. Every one of these has to be written out.
 *
 * Note also that **T is EAST here**, where German T would be nothing and
 * Portuguese uses L for the same direction — and that **B is WEST**, a letter
 * no other locale on this site uses at all.
 */

/** Utara, Timur, Selatan, Barat. */
export const cardinals4: readonly string[] = ['U', 'T', 'S', 'B'];

export const cardinals8: readonly string[] = ['U', 'TL', 'T', 'TG', 'S', 'BD', 'B', 'BL'];

/**
 * The 16-point mata angin. The quarter points compound the neighbouring names
 * — Utara Timur Laut, Timur Timur Laut — and the two "menenggara" forms are
 * the established names for the points either side of tenggara.
 */
export const cardinals16: readonly string[] = [
  'U', 'UTL', 'TL', 'TTL',
  'T', 'TM', 'TG', 'SM',
  'S', 'SBD', 'BD', 'BBD',
  'B', 'BBL', 'BL', 'UBL',
];

/** Written out, for the direction headline. */
export const cardinalNames16: readonly string[] = [
  'Utara', 'Utara timur laut', 'Timur laut', 'Timur timur laut',
  'Timur', 'Timur menenggara', 'Tenggara', 'Selatan menenggara',
  'Selatan', 'Selatan barat daya', 'Barat daya', 'Barat barat daya',
  'Barat', 'Barat barat laut', 'Barat laut', 'Utara barat laut',
];

/** Indonesian spells the units out; there is no conventional abbreviation. */
export const duration = {
  hoursMinutes: '{h} jam {m} menit',
  minutes: '{m} menit',
};
