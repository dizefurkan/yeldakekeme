// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // GitHub Actions bu değerleri actions/configure-pages'ten verir:
  //   özel domain yokken  SITE_URL=https://dizefurkan.github.io  BASE_PATH=/yeldakekeme
  //   özel domain bağlanınca  SITE_URL=https://alanadi.com  BASE_PATH=(boş)
  site: process.env.SITE_URL || 'https://yeldakekeme.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  integrations: [sitemap()],
  image: { layout: 'constrained', responsiveStyles: true },
});
