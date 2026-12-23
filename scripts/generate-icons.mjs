// Renders every raster icon and the share image from the brand kit logo
// (`public/logos/logo-primary-gold.svg`). Re-run after the logo changes.
// Usage: node scripts/generate-icons.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { MapPin, Package } = require('lucide-react');

const GOLD = '#F9C301';
const PALM_GREEN = '#014723';
// Maskable icons are cropped to a circle of 80% of the tile; the lettering
// reaches 62% of the tile radius from the centre, so 62% keeps every stroke inside.
const MASKABLE_SCALE = 0.62;

const logoSvg = await readFile(new URL('../public/logos/logo-primary-gold.svg', import.meta.url), 'utf8');
const logo = Buffer.from(logoSvg);
// D3: below 96 px the lettering turns to mush, so favicons use the coconut alone.
const coconutSvg = logoSvg.replace(/<path id="lettering"[\s\S]*?<\/path>/, '');
const coconut = await sharp(Buffer.from(coconutSvg), { density: 288 }).trim().png().toBuffer();

async function tile(size, content, fraction) {
  const inner = await sharp(content)
    .resize(Math.round(size * fraction), Math.round(size * fraction), {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
      kernel: sharp.kernel.lanczos3,
    })
    .png()
    .toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: GOLD } })
    .composite([{ input: inner, gravity: 'centre' }])
    .png()
    .toBuffer();
}

function faviconIco(pngs) {
  const directory = Buffer.alloc(6 + 16 * pngs.length);
  directory.writeUInt16LE(1, 2);
  directory.writeUInt16LE(pngs.length, 4);
  let offset = directory.length;
  pngs.forEach(([size, png], index) => {
    const entry = 6 + 16 * index;
    directory[entry] = size % 256;
    directory[entry + 1] = size % 256;
    directory.writeUInt16LE(1, entry + 4);
    directory.writeUInt16LE(32, entry + 6);
    directory.writeUInt32LE(png.length, entry + 8);
    directory.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([directory, ...pngs.map(([, png]) => png)]);
}

function shortcutIcon(Icon) {
  const glyph = renderToStaticMarkup(
    React.createElement(Icon, { size: 96, stroke: PALM_GREEN, strokeWidth: 1.75 }),
  );
  const inset = (192 - 96) / 2;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 192 192">` +
    `<rect width="192" height="192" rx="40" fill="${GOLD}"/>` +
    `<g transform="translate(${inset} ${inset})">${glyph}</g></svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}

const outputs = {
  'public/favicon.ico': faviconIco([
    [16, await tile(16, coconut, 0.8)],
    [32, await tile(32, coconut, 0.76)],
    [48, await tile(48, coconut, 0.72)],
  ]),
  'public/android-chrome-192x192.png': await sharp(logo).resize(192, 192).png().toBuffer(),
  'public/android-chrome-512x512.png': await sharp(logo).resize(512, 512).png().toBuffer(),
  'public/android-chrome-maskable-192x192.png': await tile(192, logo, MASKABLE_SCALE),
  'public/android-chrome-maskable-512x512.png': await tile(512, logo, MASKABLE_SCALE),
  'public/apple-touch-icon.png': await sharp(logo).resize(180, 180).png().toBuffer(),
  'public/icon-products.png': await shortcutIcon(Package),
  'public/icon-locations.png': await shortcutIcon(MapPin),
  'public/og-image.jpg': await sharp({
    create: { width: 1200, height: 630, channels: 3, background: GOLD },
  })
    .composite([{ input: await sharp(logo).resize(630, 630).png().toBuffer(), gravity: 'centre' }])
    .jpeg({ quality: 90 })
    .toBuffer(),
};

for (const [file, buffer] of Object.entries(outputs)) {
  await writeFile(new URL(`../${file}`, import.meta.url), buffer);
  if (file.endsWith('.ico')) {
    console.log(`${file} ${buffer.readUInt16LE(4)} sizes`);
    continue;
  }
  const { width, height, format } = await sharp(buffer).metadata();
  console.log(`${file} ${width}x${height} ${format}`);
}
