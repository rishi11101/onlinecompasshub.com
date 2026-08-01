/**
 * Placeholder substitution, and nothing else.
 *
 * Deliberately its own module with no imports. The client scripts need `t()`
 * but must NOT pull in the dictionary registry — that would bundle every
 * language into every page. They get their strings from a JSON blob in the
 * markup and only borrow this function.
 */

/**
 * Fill `{name}` placeholders from `vars`.
 *
 * An unrecognised placeholder is left standing rather than blanked, so a
 * missing variable shows up as a visible `{d}` instead of a sentence that
 * quietly loses its number.
 */
export const t = (template: string, vars: Record<string, string | number> = {}): string =>
  template.replace(/\{(\w+)\}/g, (whole, key: string) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : whole,
  );
