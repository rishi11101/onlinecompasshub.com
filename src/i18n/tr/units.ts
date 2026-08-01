/**
 * Turkish compass points and duration forms.
 *
 * A fourth distinct alphabet for the same four directions:
 *
 *   K  Kuzey = north   — this letter appears in no other locale here.
 *   D  Doğu  = east
 *   G  Güney = south   — nor this one.
 *   B  Batı  = west    — same meaning as Indonesian B (barat), the OPPOSITE
 *                        of Vietnamese B (bắc, north).
 *
 * Turkish compounds the intercardinals into single words — Kuzeydoğu, not
 * Kuzey Doğu — so the abbreviations stack initials: KD, GD, GB, KB.
 */

/** Kuzey, Doğu, Güney, Batı. */
export const cardinals4: readonly string[] = ['K', 'D', 'G', 'B'];

export const cardinals8: readonly string[] = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];

export const cardinals16: readonly string[] = [
  'K', 'KKD', 'KD', 'DKD',
  'D', 'DGD', 'GD', 'GGD',
  'G', 'GGB', 'GB', 'BGB',
  'B', 'BKB', 'KB', 'KKB',
];

/**
 * Written out, for the direction headline.
 *
 * Hyphenated at the quarter points — "Batı-kuzeybatı" rather than the
 * unbroken "Batıkuzeybatı" that strict compounding would give. Both are
 * written in Turkish; the hyphen is far easier to parse at a glance, which is
 * the whole job of this line.
 */
export const cardinalNames16: readonly string[] = [
  'Kuzey', 'Kuzey-kuzeydoğu', 'Kuzeydoğu', 'Doğu-kuzeydoğu',
  'Doğu', 'Doğu-güneydoğu', 'Güneydoğu', 'Güney-güneydoğu',
  'Güney', 'Güney-güneybatı', 'Güneybatı', 'Batı-güneybatı',
  'Batı', 'Batı-kuzeybatı', 'Kuzeybatı', 'Kuzey-kuzeybatı',
];

/** Turkish abbreviates saat as "sa" and dakika as "dk". */
export const duration = {
  hoursMinutes: '{h} sa {m} dk',
  minutes: '{m} dk',
};
