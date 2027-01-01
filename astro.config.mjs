// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from "@astrojs/sitemap";

const paginasExcluidas = [
  '/404',
  '/metas',
];

// https://astro.build/config
export default defineConfig({
  site: "https://santoslopez.com",
  integrations: [sitemap({
    filter: (page) => {
      const pathname = new URL(page).pathname.replace(/\/$/, '') || '/';
      
      if(pathname.includes('/page')) return false;

      if(paginasExcluidas.includes(pathname)) return false;

      return true;
    },
  })]


});