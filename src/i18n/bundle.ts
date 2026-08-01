/**
 * What crosses to the browser.
 *
 * The client scripts cannot import a dictionary: doing so would bundle every
 * language into every page, and that cost grows with each phase. Instead the
 * page serialises exactly the slice its scripts need into a JSON blob, and the
 * scripts read it once on boot.
 *
 * Client code must import the TYPES from here with `import type`, never the
 * builders — the builders reach `getDictionary`, which reaches every locale.
 */

import type { DurationForms } from '../lib/time.ts';
import type { Hemispheres } from '../lib/location.ts';
import { type Locale, LOCALE_META, localePath } from './config.ts';
import { getDictionary } from './index.ts';

export { BUNDLE_ID } from './bundle-id.ts';

export interface CompassBundle {
  /** BCP-47 tag, for formatting the declination the way the prose does. */
  locale: string;
  msg: ReturnType<typeof getDictionary>['messages']['compass'];
  hemisphere: Hemispheres;
  /** 16-point abbreviations for the readout. */
  cardinals: readonly string[];
  /**
   * What the Copy button puts on the clipboard, and what the QR code encodes.
   *
   * Locale-specific: a German visitor scanning the code on their laptop should
   * land on the German compass, not be bounced back to English on the phone
   * they were sent to.
   */
  shareUrl: string;
}

interface SkyBundleBase {
  /** BCP-47 tag for every Intl formatter on the page. */
  locale: string;
  /** Language code for the Open-Meteo geocoder. */
  searchLanguage: string;
  sky: ReturnType<typeof getDictionary>['messages']['sky'];
  hemisphere: Hemispheres;
  /** 16-point spelled-out names for the direction headline. */
  cardinalNames: readonly string[];
  duration: DurationForms;
}

export interface SunBundle extends SkyBundleBase {
  sun: ReturnType<typeof getDictionary>['messages']['sun'];
}

export interface MoonBundle extends SkyBundleBase {
  moon: ReturnType<typeof getDictionary>['messages']['moon'];
}

export function compassBundle(lang: Locale, shareUrl: string): CompassBundle {
  const d = getDictionary(lang);
  return {
    locale: LOCALE_META[lang].htmlLang,
    msg: d.messages.compass,
    hemisphere: d.messages.hemisphere,
    cardinals: d.units.cardinals16,
    shareUrl,
  };
}

/**
 * The URL this locale's compass is shared as, and the shorter form printed
 * beside the Copy button.
 *
 * The English root keeps no trailing slash, which is how it has always been
 * copied and encoded; every prefixed locale carries its directory.
 */
export function shareTarget(lang: Locale, site: URL | undefined): { url: string; label: string } {
  const origin = (site?.origin ?? 'https://onlinecompasshub.com').replace(/\/$/, '');
  const path = localePath(lang, 'home');
  const suffix = path === '/' ? '' : path;
  return {
    url: `${origin}${suffix}`,
    label: `${origin.replace(/^https?:\/\//, '')}${suffix}`,
  };
}

const skyBase = (lang: Locale): SkyBundleBase => {
  const d = getDictionary(lang);
  return {
    locale: LOCALE_META[lang].htmlLang,
    // The geocoder takes a bare language code, so a regional tag is trimmed
    // to its primary subtag — Open-Meteo knows `pt`, not `pt-BR`.
    searchLanguage: LOCALE_META[lang].htmlLang.split('-')[0],
    sky: d.messages.sky,
    hemisphere: d.messages.hemisphere,
    cardinalNames: d.units.cardinalNames16,
    duration: d.units.duration,
  };
};

export const sunBundle = (lang: Locale): SunBundle => ({
  ...skyBase(lang),
  sun: getDictionary(lang).messages.sun,
});

export const moonBundle = (lang: Locale): MoonBundle => ({
  ...skyBase(lang),
  moon: getDictionary(lang).messages.moon,
});

/**
 * Serialise for embedding in a `<script type="application/json">`.
 *
 * `<` is escaped because a `</script>` appearing inside any string would end
 * the element early and drop the rest of the page into the parser as markup.
 * No current string contains one; this is here so no future one can.
 */
export const serializeBundle = (bundle: unknown): string =>
  JSON.stringify(bundle).replace(/</g, '\\u003c');
