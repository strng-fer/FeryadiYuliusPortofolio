// Converts the source photos into resized WebP slides for the hero background.
// Usage: node scripts/hero-slides/convert.js "<source folder>"
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const src = process.argv[2];
const out = path.join(__dirname, '..', '..', 'public', 'images', 'hero-slides');
fs.mkdirSync(out, { recursive: true });

const files = fs.readdirSync(src).filter((f) => /\.jpe?g$/i.test(f)).sort();

(async () => {
  for (const [i, f] of files.entries()) {
    const name = `slide-${String(i + 1).padStart(2, '0')}.webp`;
    const info = await sharp(path.join(src, f))
      .rotate()
      .resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 72 })
      .toFile(path.join(out, name));
    console.log(`${name} <- ${f} (${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB)`);
  }
})();
