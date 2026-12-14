// @ts-check
import { defineConfig } from 'astro/config';
import { writeFile } from 'node:fs/promises';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
const site = 'https://lextact.com';

export default defineConfig({
  site,
  integrations: [{
    name: 'canonical-sitemap',
    hooks: {
      'astro:build:done': async ({ pages, dir }) => {
        const urls = pages
          .map(({ pathname }) => '/' + pathname.replace(/^\/+|\/+$/g, ''))
          .filter((path) => /^\/(?:$|calculator-internal-v2$|(?:articles|cases)(?:\/|$))/.test(path))
          .map((path) => new URL(path === '/' ? path : path + '/', site).href.replaceAll('&', '&amp;'))
          .sort();
        const entries = urls.map((url) => '  <url><loc>' + url + '</loc></url>').join('\n');
        await writeFile(new URL('sitemap.xml', dir),
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          entries + '\n</urlset>\n');
      }
    }
  }],
  vite: {
    plugins: [tailwindcss()]
  }
});
