/**
 * Hindi compass points and duration forms.
 *
 * Devanagari, and the second script here with no webfont behind it — see the
 * note in `hi/messages.ts`.
 *
 * The dial glyphs are the standard Hindi abbreviations: उ (उत्तर, north),
 * पू (पूर्व, east), द (दक्षिण, south), प (पश्चिम, west). Note that east and
 * west differ by a single vowel sign — पू against प — so the two are one matra
 * apart on a small dial. That is the established convention and spelling them
 * out is not an option (दक्षिण alone is six glyphs and would run into the tick
 * ring), but it is worth knowing before anyone "tidies" these.
 *
 * The readout array keeps the full names rather than stacking initials:
 * पूउपू is technically the abbreviation for east-northeast and is unreadable
 * at a glance, which defeats the entire purpose of the line.
 */

/** उत्तर, पूर्व, दक्षिण, पश्चिम. */
export const cardinals4: readonly string[] = ['उ', 'पू', 'द', 'प'];

export const cardinals8: readonly string[] = ['उ', 'उपू', 'पू', 'दपू', 'द', 'दप', 'प', 'उप'];

/** Written out — see the note above on why these are not stacked initials. */
export const cardinals16: readonly string[] = [
  'उत्तर', 'उत्तर-उत्तरपूर्व', 'उत्तरपूर्व', 'पूर्व-उत्तरपूर्व',
  'पूर्व', 'पूर्व-दक्षिणपूर्व', 'दक्षिणपूर्व', 'दक्षिण-दक्षिणपूर्व',
  'दक्षिण', 'दक्षिण-दक्षिणपश्चिम', 'दक्षिणपश्चिम', 'पश्चिम-दक्षिणपश्चिम',
  'पश्चिम', 'पश्चिम-उत्तरपश्चिम', 'उत्तरपश्चिम', 'उत्तर-उत्तरपश्चिम',
];

/** Identical to the readout set — Hindi has no shorter readable form. */
export const cardinalNames16: readonly string[] = [
  'उत्तर', 'उत्तर-उत्तरपूर्व', 'उत्तरपूर्व', 'पूर्व-उत्तरपूर्व',
  'पूर्व', 'पूर्व-दक्षिणपूर्व', 'दक्षिणपूर्व', 'दक्षिण-दक्षिणपूर्व',
  'दक्षिण', 'दक्षिण-दक्षिणपश्चिम', 'दक्षिणपश्चिम', 'पश्चिम-दक्षिणपश्चिम',
  'पश्चिम', 'पश्चिम-उत्तरपश्चिम', 'उत्तरपश्चिम', 'उत्तर-उत्तरपश्चिम',
];

/** Hindi spells the units out. */
export const duration = {
  hoursMinutes: '{h} घंटे {m} मिनट',
  minutes: '{m} मिनट',
};
