/**
 * Japanese compass points and duration forms.
 *
 * The first locale on this site whose dial is not Latin at all. 北 東 南 西 are
 * ideographs, so nothing here is an abbreviation of anything — the "short"
 * form and the "written out" form are the same word, which is why
 * `cardinals16` and `cardinalNames16` hold identical strings. That is correct
 * rather than an oversight: 西北西 IS how you both write and say it.
 *
 * Ordering follows the Japanese convention of naming the north–south element
 * first: 北東 for northeast (not 東北, which is the name of a region), and
 * 東北東 for east-northeast.
 *
 * Layout note: these are full-width glyphs, roughly 1em square, so 北東 renders
 * about 26 viewBox units wide against 18 for the Latin "NE" it replaces. That
 * was measured in the browser rather than assumed, and it still clears the
 * tick ring — the eight-point labels sit at 45° increments where only the
 * minor ticks reach (r=84.5), leaving 7.5 units of air. No per-locale size
 * adjustment is needed, but re-measure before moving `cardinalRadius` or
 * lengthening any of these.
 */

/** 北 (kita), 東 (higashi), 南 (minami), 西 (nishi). */
export const cardinals4: readonly string[] = ['北', '東', '南', '西'];

export const cardinals8: readonly string[] = [
  '北', '北東', '東', '南東', '南', '南西', '西', '北西',
];

export const cardinals16: readonly string[] = [
  '北', '北北東', '北東', '東北東',
  '東', '東南東', '南東', '南南東',
  '南', '南南西', '南西', '西南西',
  '西', '西北西', '北西', '北北西',
];

/** Identical to the abbreviations — see the note above. */
export const cardinalNames16: readonly string[] = [
  '北', '北北東', '北東', '東北東',
  '東', '東南東', '南東', '南南東',
  '南', '南南西', '南西', '西南西',
  '西', '西北西', '北西', '北北西',
];

/** Japanese sets no space between number and unit. */
export const duration = {
  hoursMinutes: '{h}時間{m}分',
  minutes: '{m}分',
};
