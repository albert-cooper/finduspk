// @ts-check
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const siteConfig = JSON.parse(
  fs.readFileSync(new URL('./config/site.json', import.meta.url), 'utf-8')
);

const isMultilingual = Array.isArray(siteConfig.locales) && siteConfig.locales.length > 1;
const sitemapOptions = {
  ...(isMultilingual
    ? {
        i18n: {
          defaultLocale: siteConfig.defaultLocale,
          locales: siteConfig.localeTags,
        },
      }
    : {}),
  filter(page) {
    const { pathname } = new URL(page);
    if (pathname.includes('/tag/')) return false;
    if (pathname.endsWith('/search/') || pathname === '/search') return false;
    if (pathname === '/404/' || pathname === '/404.html') return false;
    if (isMultilingual && pathname === '/') return false;
    return true;
  },
};

export default defineConfig({
  site: siteConfig.url,
  trailingSlash: 'always',
  ...(isMultilingual
    ? {
        i18n: {
          defaultLocale: siteConfig.defaultLocale,
          locales: siteConfig.locales,
          routing: {
            prefixDefaultLocale: true,
          },
        },
      }
    : {}),
  integrations: [react(), sitemap(sitemapOptions)],
  vite: {
    plugins: [tailwindcss()],
  },
});
