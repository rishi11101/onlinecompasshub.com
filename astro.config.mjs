// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://onlinecompasshub.com',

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
