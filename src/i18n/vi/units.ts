/**
 * Vietnamese compass points and duration forms.
 *
 * ⚠ The most treacherous cardinal set on this site. Two of these four letters
 * mean the OPPOSITE of what the same letter means in a locale already shipped:
 *
 *   B  Bắc  = NORTH   — but Indonesian B is *barat*, WEST.
 *   Đ  Đông = EAST
 *   N  Nam  = SOUTH   — every Latin locale here uses N for north.
 *   T  Tây  = WEST    — but Indonesian T is *timur*, EAST.
 *
 * So Vietnamese and Indonesian, two neighbours, swap B and T outright, and
 * Vietnamese N points the other way from every European set. Nothing in this
 * file may be pattern-matched from anything else in this directory.
 *
 * The compounds also invert the English word order: northeast is Đông Bắc,
 * "east north" — the east/west element leads.
 */

/** Bắc, Đông, Nam, Tây. */
export const cardinals4: readonly string[] = ['B', 'Đ', 'N', 'T'];

export const cardinals8: readonly string[] = ['B', 'ĐB', 'Đ', 'ĐN', 'N', 'TN', 'T', 'TB'];

export const cardinals16: readonly string[] = [
  'B', 'BĐB', 'ĐB', 'ĐĐB',
  'Đ', 'ĐĐN', 'ĐN', 'NĐN',
  'N', 'NTN', 'TN', 'TTN',
  'T', 'TTB', 'TB', 'BTB',
];

/** Written out, for the direction headline. */
export const cardinalNames16: readonly string[] = [
  'Bắc', 'Bắc Đông Bắc', 'Đông Bắc', 'Đông Đông Bắc',
  'Đông', 'Đông Đông Nam', 'Đông Nam', 'Nam Đông Nam',
  'Nam', 'Nam Tây Nam', 'Tây Nam', 'Tây Tây Nam',
  'Tây', 'Tây Tây Bắc', 'Tây Bắc', 'Bắc Tây Bắc',
];

/** Vietnamese spells the units out; there is no settled abbreviation. */
export const duration = {
  hoursMinutes: '{h} giờ {m} phút',
  minutes: '{m} phút',
};
