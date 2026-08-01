/**
 * JSON-LD for the three tool pages.
 *
 * Lived inline in each page before, which meant three copies of the same
 * object differing only in their words — and would have meant thirty once the
 * languages landed.
 *
 * `inLanguage` is emitted only once a second language exists, for the same
 * reason hreflang is: while English ships alone it would be the single
 * difference between this refactor's output and the site it replaced, and a
 * language tag on a monolingual site tells a crawler nothing it had not
 * already worked out from `<html lang>`.
 */

import { IS_MULTILINGUAL, type Locale, LOCALE_META, localePath } from './config.ts';
import { getDictionary } from './index.ts';

/** The tool pages, which are the ones carrying a WebApplication graph. */
type ToolPage = 'home' | 'sun' | 'moon';

export function appSchema(
  lang: Locale,
  page: ToolPage,
  site: URL | undefined,
): Record<string, unknown> {
  const d = getDictionary(lang);
  const m = d.meta[page];
  const root = new URL('/', site).href;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: m.appName,
    url: new URL(localePath(lang, page), site).href,
    description: m.description,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: d.meta.operatingSystem,
    browserRequirements: m.browserRequirements,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    featureList: m.featureList,
    ...(IS_MULTILINGUAL ? { inLanguage: LOCALE_META[lang].htmlLang } : {}),
    publisher: {
      '@type': 'Organization',
      name: d.meta.publisher,
      url: root,
    },
  };
}
