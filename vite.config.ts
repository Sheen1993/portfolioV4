import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { renderHead } from './src/seo/head.ts';

/** Injects title/meta/canonical/OG/JSON-LD into index.html at build AND dev time. */
function seoHead(): Plugin {
  return {
    name: 'seo-head',
    transformIndexHtml(html) {
      return html.replace('<!--seo-head-->', renderHead());
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoHead()],
  build: {
    target: 'es2022',
    cssMinify: true,
    modulePreload: { polyfill: false },
  },
});
