// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.w2w.nyc',
  integrations: [react()],

  // The delegates page (and the slate page before it) has been retired; keep
  // old shared links landing somewhere useful.
  redirects: {
    '/delegates': '/',
    '/slate': '/',
  },

  vite: {
    plugins: [tailwindcss()]
  }
});