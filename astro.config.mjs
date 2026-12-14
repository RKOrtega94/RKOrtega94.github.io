// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://rkortega94.github.io',

  fonts: [
    { provider: fontProviders.fontsource(), name: 'IBM Plex Sans', cssVariable: '--font-sans', weights: [400, 600], fallbacks: ['sans-serif'] },
    { provider: fontProviders.fontsource(), name: 'IBM Plex Mono', cssVariable: '--font-mono', weights: [400, 500], fallbacks: ['monospace'] },
  ],

  i18n: { locales: ['es', 'en'], defaultLocale: 'es', routing: { prefixDefaultLocale: false } },
  integrations: [sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es-EC', en: 'en-US' } } })],
});