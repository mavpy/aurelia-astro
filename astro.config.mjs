// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // TODO: set the production domain, e.g. site: 'https://example.com'.
  // It turns on absolute og:image URLs, the canonical link and hreflang links in Base.astro.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'uk', 'tr'],
  },
});
