// Builds a labelled contact sheet of the hero slides (with a 25% grid) to pick focal points by eye.
const path = require('path');
const sharp = require('sharp');

const dir = path.join(__dirname, '..', '..', 'public', 'images', 'hero-slides');
const W = 300;
const H = 300;
const COLS = 6;
const N = 24;

(async () => {
  const tiles = [];
  for (let i = 0; i < N; i++) {
    const name = `slide-${String(i + 1).padStart(2, '0')}.webp`;
    const img = await sharp(path.join(dir, name)).resize(W, H, { fit: 'fill' }).toBuffer();
    const grid = Buffer.from(`<svg width="${W}" height="${H}">
      ${[1, 2, 3].map((k) => `<line x1="${(W * k) / 4}" y1="0" x2="${(W * k) / 4}" y2="${H}" stroke="yellow" stroke-width="1"/>
      <line x1="0" y1="${(H * k) / 4}" x2="${W}" y2="${(H * k) / 4}" stroke="yellow" stroke-width="1"/>`).join('')}
      <rect x="0" y="0" width="44" height="28" fill="black"/>
      <text x="6" y="21" font-size="20" fill="white" font-family="Arial">${i + 1}</text>
    </svg>`);
    tiles.push({
      input: await sharp(img).composite([{ input: grid }]).png().toBuffer(),
      left: (i % COLS) * W,
      top: Math.floor(i / COLS) * H,
    });
  }
  await sharp({ create: { width: W * COLS, height: H * Math.ceil(N / COLS), channels: 3, background: '#000' } })
    .composite(tiles)
    .png()
    .toFile(path.join(__dirname, 'out-contact-sheet.png'));
})();
