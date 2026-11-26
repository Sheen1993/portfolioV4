// Renders <App/> to static HTML and writes it into dist/index.html, so crawlers that
// don't run JavaScript get the full page content (head tags are already injected by Vite).
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = path.join(root, 'dist/index.html');
const ssrEntry = path.join(root, 'dist-ssr/entry-server.js');

const { render } = await import(pathToFileURL(ssrEntry).href);
const template = await readFile(htmlPath, 'utf8');

if (!template.includes('<!--app-html-->')) throw new Error('Missing <!--app-html--> placeholder');
if (template.includes('<!--seo-head-->')) throw new Error('SEO head was not injected');

const appHtml = render();
await writeFile(htmlPath, template.replace('<!--app-html-->', appHtml));
await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });

console.log(`prerendered dist/index.html (${(appHtml.length / 1024).toFixed(1)} KB of markup)`);
