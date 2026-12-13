import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://inkblade.xyz',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
