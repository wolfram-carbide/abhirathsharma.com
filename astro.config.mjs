import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import cloudflare from '@astrojs/cloudflare';
import remarkDirective from 'remark-directive';
import { remarkAside } from './src/plugins/remark-aside.mjs';

export default defineConfig({
  output: 'hybrid',
  adapter: cloudflare(),
  integrations: [mdx()],
  markdown: {
    remarkPlugins: [remarkDirective, remarkAside],
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
  redirects: {
    '/': '/writing/',
  },
});
