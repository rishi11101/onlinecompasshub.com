// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Also what makes the sitemap and every canonical/og:url absolute.
  site: 'https://onlinecompasshub.com',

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
  integrations: [sitemap()],

  // Self-hosted, latin-subset, metric-matched fallbacks.
  // No request ever leaves for fonts.googleapis.com.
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
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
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
