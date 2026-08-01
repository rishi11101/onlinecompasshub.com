/**
 * The id of the `<script type="application/json">` element carrying a page's
 * strings.
 *
 * Its own module, with no imports, for one specific reason: both the builder
 * (`bundle.ts`, which reaches every dictionary) and the client reader
 * (`scripts/i18n-runtime.ts`, which must reach none of them) need this value.
 * Importing it from `bundle.ts` would pull the entire dictionary registry —
 * eventually ten languages — into every page's browser bundle.
 */
export const BUNDLE_ID = 'oc-i18n';
