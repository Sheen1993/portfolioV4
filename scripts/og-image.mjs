// Generates public/og.png (1200×630) and public/apple-touch-icon.png from SVG. Run: npm run og
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const pub = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public');
const font = "DejaVu Sans, Helvetica, Arial, sans-serif";

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f7f7f5"/>
  <rect x="80" y="96" width="56" height="6" rx="3" fill="#0a6970"/>
  <text x="80" y="170" font-family="${font}" font-size="30" font-weight="600" fill="#55595d" letter-spacing="2">SOFTWARE ENGINEER</text>
  <text x="76" y="300" font-family="${font}" font-size="104" font-weight="700" fill="#141516" letter-spacing="-4">Sheen Michael</text>
  <text x="76" y="412" font-family="${font}" font-size="104" font-weight="700" fill="#141516" letter-spacing="-4">Aking</text>
  <text x="80" y="530" font-family="${font}" font-size="32" fill="#55595d">Cebu City, Philippines · sheenmichaelaking.netlify.app</text>
</svg>`;

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" fill="#141516"/>
  <text x="90" y="116" text-anchor="middle" font-family="${font}" font-size="72" font-weight="700" fill="#f7f7f5" letter-spacing="-3">SA</text>
</svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9, palette: true }).toFile(path.join(pub, 'og.png'));
await sharp(Buffer.from(icon)).png({ compressionLevel: 9 }).toFile(path.join(pub, 'apple-touch-icon.png'));
console.log('wrote public/og.png and public/apple-touch-icon.png');
