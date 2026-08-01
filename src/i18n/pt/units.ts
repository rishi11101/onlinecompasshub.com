/**
 * Portuguese compass points and duration forms.
 *
 * The letter that matters here is **L**, for *Leste*. Portuguese is the only
 * locale on this site whose east is not E — Brazilian rosas dos ventos read
 * N, NE, L, SE, S, SO, O, NO — and an English E on this dial would be read as
 * *Este*, which is European Portuguese for the same direction but is not what
 * a Brazilian reader is looking for. **O** is *Oeste*, west, as in Spanish.
 *
 * Because east is L, the intercardinals follow: LNE and LSE where English
 * writes ENE and ESE. Mixing an L dial with an E readout would be worse than
 * either choice made consistently.
 */

/** Norte, Leste, Sul, Oeste. */
export const cardinals4: readonly string[] = ['N', 'L', 'S', 'O'];

export const cardinals8: readonly string[] = ['N', 'NE', 'L', 'SE', 'S', 'SO', 'O', 'NO'];

export const cardinals16: readonly string[] = [
  'N', 'NNE', 'NE', 'LNE',
  'L', 'LSE', 'SE', 'SSE',
  'S', 'SSO', 'SO', 'OSO',
  'O', 'ONO', 'NO', 'NNO',
];

/**
 * The traditional rosa dos ventos names, for the direction headline.
 *
 * The contracted first elements — Lés-, Oés-, Nor- — are the established
 * Portuguese forms rather than an abbreviation invented here, and they keep
 * the headline short enough not to wrap on a phone.
 */
export const cardinalNames16: readonly string[] = [
  'Norte', 'Nor-nordeste', 'Nordeste', 'Lés-nordeste',
  'Leste', 'Lés-sudeste', 'Sudeste', 'Sul-sudeste',
  'Sul', 'Sul-sudoeste', 'Sudoeste', 'Oés-sudoeste',
  'Oeste', 'Oés-noroeste', 'Noroeste', 'Nor-noroeste',
];

/** Portuguese sets the unit off with a space, same as Spanish. */
export const duration = {
  hoursMinutes: '{h} h {m} min',
  minutes: '{m} min',
};
