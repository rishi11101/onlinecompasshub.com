/**
 * German compass points and duration forms.
 *
 * ⚠ **O means OST — EAST.**
 *
 * This is the single most dangerous string in the whole i18n tree. Spanish
 * writes O for *oeste* and Portuguese writes O for *oeste*, both meaning WEST.
 * German writes O for *Ost*, meaning EAST — the same glyph, the opposite
 * direction, in locales that sit next to each other in this codebase. Copying
 * a cardinal array between them, or "fixing" this one to match its neighbours,
 * turns the instrument 180° around.
 *
 * German therefore keeps W for West, exactly as English does, and it is only
 * the E→O substitution that differs. Aviation and meteorology sometimes use E
 * in German to dodge the O/0 confusion, but N/O/S/W is what a German reader
 * expects on a compass rose and what school geography teaches.
 */

/** Nord, **Ost**, Süd, West. */
export const cardinals4: readonly string[] = ['N', 'O', 'S', 'W'];

export const cardinals8: readonly string[] = ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'];

export const cardinals16: readonly string[] = [
  'N', 'NNO', 'NO', 'ONO',
  'O', 'OSO', 'SO', 'SSO',
  'S', 'SSW', 'SW', 'WSW',
  'W', 'WNW', 'NW', 'NNW',
];

/**
 * Written out, for the direction headline.
 *
 * German compounds these without hyphens — Westnordwest, not West-Nordwest —
 * which is correct and also happens to be shorter, and the headline needed the
 * room: these run to twelve characters where English manages "West-northwest"
 * in fourteen only because of its hyphens.
 */
export const cardinalNames16: readonly string[] = [
  'Nord', 'Nordnordost', 'Nordost', 'Ostnordost',
  'Ost', 'Ostsüdost', 'Südost', 'Südsüdost',
  'Süd', 'Südsüdwest', 'Südwest', 'Westsüdwest',
  'West', 'Westnordwest', 'Nordwest', 'Nordnordwest',
];

/** German abbreviates the units and sets them off with spaces. */
export const duration = {
  hoursMinutes: '{h} Std. {m} Min.',
  minutes: '{m} Min.',
};
