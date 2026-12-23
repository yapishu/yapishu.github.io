import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeEmbeds from './src/rehype-embeds.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://yapishu.github.io/',
  base: '',
  integrations: [sitemap()],
  markdown: {
    extendDefaultPlugins: true,
    rehypePlugins: [rehypeEmbeds],
  },
});
