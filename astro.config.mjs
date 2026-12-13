import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { docLinks } from './src/repo.mjs';

export default defineConfig({
  site: 'https://trailboss-ai.github.io',
  integrations: [sitemap()],
  markdown: {
    processor: satteri({ mdastPlugins: [docLinks] }),
    shikiConfig: { theme: 'github-dark' },
  },
});
