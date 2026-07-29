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
    // Astro's default only inlines stylesheets under 4 kB, so ours shipped as
    // a separate render-blocking request. Inlining removes a round-trip from
    // the critical path, and since @font-face lives in that CSS it also stops
    // the body font being discovered a round-trip late.
    // Revisit once there are several pages: inlined CSS isn't shared between
    // them, so the cache win would start to outweigh the round-trip saved.
    inlineStylesheets: 'always',
  },

  vite: {
    plugins: [tailwindcss()]
  }
});
