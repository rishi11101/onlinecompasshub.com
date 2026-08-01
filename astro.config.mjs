// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import { LOCALES, LOCALE_META, PAGES, DEFAULT_LOCALE, localePath } from './src/i18n/config.ts';

const SITE = 'https://onlinecompasshub.com';

/**
 * Which page each built URL is, so the sitemap can name that page's other
 * languages.
 *
 * The integration's own `i18n` option cannot do this. It pairs URLs by path
 * SEGMENT — it expects `/es/about/` to be the translation of `/about/` — and
 * these slugs are translated, so it matched only the two homepages and left
 * the other twelve URLs with no alternates at all. A set where some pages
 * declare their translations and others do not is a worse signal than one
 * where none do, so the mapping is built from the slug table instead, which
 * is the same source the pages and the switcher use.
 */
const PAGE_BY_PATH = new Map(
  LOCALES.flatMap((locale) => PAGES.map((page) => [localePath(locale, page), page])),
);

// https://astro.build/config
export default defineConfig({
  // Also what makes the sitemap and every canonical/og:url absolute.
  site: SITE,

  /**
   * Generated at build time from the routes that actually exist, so a new page
   * is in the sitemap the moment it ships and a deleted one leaves.
   *
   * No `lastmod`, `changefreq` or `priority`. Google discarded changefreq and
   * priority years ago, and a lastmod stamped at build time would claim every
   * page changed whenever anything did — Google only trusts lastmod when it is
   * consistently honest, so an absent one is worth more than a wrong one.
   */
  // 404 and 500 are reserved routes and the integration leaves both out
  // already, so there is nothing to filter.
  integrations: [
    sitemap({
      /**
       * Every URL declares the full set of languages it exists in, including
       * itself — Google discards an hreflang group whose return links are
       * incomplete. `x-default` names the version for a searcher whose
       * language is none of them, which is English at the site root.
       *
       * This duplicates the `<link rel="alternate">` tags in the page head on
       * purpose: they are two delivery mechanisms for one signal, and a
       * crawler that reaches a URL through the sitemap without fetching every
       * sibling still learns the whole set.
       */
      serialize(item) {
        const page = PAGE_BY_PATH.get(new URL(item.url).pathname);
        if (!page) return item;

        item.links = [
          ...LOCALES.map((locale) => ({
            lang: LOCALE_META[locale].hreflang,
            url: new URL(localePath(locale, page), SITE).href,
          })),
          { lang: 'x-default', url: new URL(localePath(DEFAULT_LOCALE, page), SITE).href },
        ];
        return item;
      },
    }),
  ],

  /**
   * Self-hosted, metric-matched fallbacks. No request ever leaves for
   * fonts.googleapis.com.
   *
   * `latin` alone covers U+0000-00FF and a handful of strays, which was right
   * while the site was English and silently wrong the moment it was not:
   * Vietnamese is mostly precomposed vowels up in U+1EA0-1EF9, and Turkish
   * needs ğ İ ş from U+0100-02BA. Without those ranges each such character
   * falls through to the metric-matched Arial while its neighbours render in
   * the real face, so one word comes out in two typefaces. The Romance
   * locales and German never showed it — every accent they use is Latin-1.
   *
   * The two families are configured differently on purpose.
   *
   * BODY (Hanken) carries all three subsets. It is not preloaded, so the extra
   * files cost nothing until a page actually contains those characters —
   * `unicode-range` keeps a browser from fetching what it cannot use. Its
   * weight range is widened to 800 because it also has to serve headlines in
   * the locales noted below.
   *
   * DISPLAY (Schibsted) stays `latin`-only, for two reasons. Google does not
   * publish a `vietnamese` cut of it at all, so the subset would not have
   * fixed Vietnamese headlines anyway. And this face IS preloaded — preload
   * bypasses `unicode-range`, so every additional subset here is bytes on the
   * critical path for every reader in every language. Adding latin-ext put
   * 20 kB of Turkish glyphs in front of the English homepage.
   *
   * Vietnamese and Turkish therefore set their headlines in Hanken instead;
   * see the `:lang()` rule in `global.css`. One consistent typeface beats a
   * headline that switches face mid-word.
   */
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Schibsted Grotesk',
      cssVariable: '--font-display',
      weights: ['600 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Hanken Grotesk',
      cssVariable: '--font-sans',
      weights: ['400 800'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext', 'vietnamese'],
      fallbacks: ['sans-serif'],
    },
  ],

  build: {
    // Was 'always' while this was a one-page site, to spare a round-trip on
    // the critical path. With Compass and Sun sharing almost identical CSS,
    // inlining would ship the same bytes twice and re-download them on every
    // navigation; a single cached file now wins on the second page view.
    inlineStylesheets: 'auto',
  },

  vite: {
    plugins: [tailwindcss()]
  }
});
