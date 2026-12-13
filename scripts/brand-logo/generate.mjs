// Generates the [F.] monogram variants, a 3x2 presentation grid, and favicon PNGs.
// Glyphs are drawn as geometric rectangles on a 64-unit grid, so the SVGs need no font
// and stay crisp at 16x16 and 32x32. Run: node scripts/brand-logo/generate.mjs
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = path.resolve("public/brand");

const C = { white: "#F8FAFC", blue: "#3B82F6", bg: "#0D1117" };

// Vertical metrics (64-unit viewBox). Brackets extend past cap height, like a monospace font.
const BR_TOP = 14;
const BR_BOT = 50;
const CAP_TOP = 18;
const BASELINE = 46;

const variants = [
  {
    id: "01-primary",
    label: "01 · Primary",
    note: "Semi-bold, balanced spacing",
    b: 5, a: 9, s: 6, fw: 17, mid: 14, p: 6, g: 4, gp: 3, colors: C,
  },
  {
    id: "02-bold",
    label: "02 · Bold",
    note: "Heavier strokes for small sizes",
    b: 7, a: 10, s: 7, fw: 17, mid: 14, p: 7, g: 3, gp: 3, colors: C,
  },
  {
    id: "03-fine-brackets",
    label: "03 · Fine brackets",
    note: "Thin brackets, bold F",
    b: 3, a: 8, s: 7, fw: 17, mid: 14, p: 7, g: 5, gp: 3, colors: C,
  },
  {
    id: "04-wide-tracking",
    label: "04 · Wide tracking",
    note: "Compact glyphs, open spacing",
    b: 4, a: 7, s: 6, fw: 14, mid: 11, p: 6, g: 6, gp: 5, colors: C,
  },
  {
    id: "05-mono-dark",
    label: "05 · Monochrome dark",
    note: "Single off-white ink",
    b: 5, a: 9, s: 6, fw: 17, mid: 14, p: 6, g: 4, gp: 3,
    colors: { white: C.white, blue: C.white, bg: C.bg },
  },
  {
    id: "06-mono-light",
    label: "06 · Monochrome light",
    note: "Inverted for light surfaces",
    b: 5, a: 9, s: 6, fw: 17, mid: 14, p: 6, g: 4, gp: 3,
    colors: { white: C.bg, blue: C.bg, bg: C.white },
  },
];

const rect = (x, y, w, h, fill) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;

// Returns the inner SVG elements (background + glyphs) for a variant on a 64x64 canvas.
function glyphs(v) {
  const { b, a, s, fw, mid, p, g, gp, colors } = v;
  const H = BR_BOT - BR_TOP;
  // Same gap on both sides of the F/period pair keeps the brackets symmetric.
  const width = a + g + fw + gp + p + g + a;
  const x0 = (64 - width) / 2;
  const blue = colors.blue;
  const white = colors.white;
  const parts = [];

  // [
  parts.push(rect(x0, BR_TOP, b, H, blue));
  parts.push(rect(x0, BR_TOP, a, b, blue));
  parts.push(rect(x0, BR_BOT - b, a, b, blue));

  // F
  const xf = x0 + a + g;
  const capH = BASELINE - CAP_TOP;
  // Middle arm sits just below the optical center so the upper counter stays open.
  const midY = Math.round(CAP_TOP + (capH - s) * 0.52);
  parts.push(rect(xf, CAP_TOP, s, capH, white));
  parts.push(rect(xf, CAP_TOP, fw, s, white));
  parts.push(rect(xf, midY, mid, s, white));

  // .
  const xp = xf + fw + gp;
  parts.push(rect(xp, BASELINE - p, p, p, blue));

  // ]
  const xr = xp + p + g + a;
  parts.push(rect(xr - b, BR_TOP, b, H, blue));
  parts.push(rect(xr - a, BR_TOP, a, b, blue));
  parts.push(rect(xr - a, BR_BOT - b, a, b, blue));

  return [
    `<rect width="64" height="64" rx="12" fill="${colors.bg}"/>`,
    ...parts,
  ].join("\n  ");
}

const logoSvg = (v) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="[F.]">
  <title>[F.]</title>
  ${glyphs(v)}
</svg>
`;

// 3x2 presentation grid: each tile shows the logo large plus 32px and 16px renders at 1:1.
function gridSvg() {
  const tile = 420;
  const gap = 24;
  const pad = 48;
  const W = pad * 2 + tile * 3 + gap * 2;
  const H = pad * 2 + tile * 2 + gap;
  const tiles = variants.map((v, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = pad + col * (tile + gap);
    const y = pad + row * (tile + gap);
    const inner = glyphs(v);
    return `
  <g transform="translate(${x} ${y})">
    <rect width="${tile}" height="${tile}" rx="20" fill="#161B22" stroke="#21262D"/>
    <svg x="80" y="36" width="260" height="260" viewBox="0 0 64 64">${inner}</svg>
    <svg x="${tile - 32 - 28 - 16 - 16}" y="${tile - 70}" width="32" height="32" viewBox="0 0 64 64">${inner}</svg>
    <svg x="${tile - 16 - 28}" y="${tile - 62}" width="16" height="16" viewBox="0 0 64 64">${inner}</svg>
    <text x="28" y="${tile - 58}" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="600" fill="#F8FAFC">${v.label}</text>
    <text x="28" y="${tile - 34}" font-family="Segoe UI, Arial, sans-serif" font-size="14" fill="#8B949E">${v.note}</text>
  </g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#0B0F14"/>${tiles.join("")}
</svg>
`;
}

await mkdir(OUT, { recursive: true });

for (const v of variants) {
  const svg = logoSvg(v);
  await writeFile(path.join(OUT, `fdot-logo-${v.id}.svg`), svg);
  await sharp(Buffer.from(svg), { density: 72 * 8 })
    .resize(512, 512)
    .png()
    .toFile(path.join(OUT, `fdot-logo-${v.id}-512.png`));
}

const grid = gridSvg();
await writeFile(path.join(OUT, "fdot-logo-grid.svg"), grid);
await sharp(Buffer.from(grid), { density: 144 }).png().toFile(path.join(OUT, "fdot-logo-grid.png"));

// Favicons from the primary variant, rasterized directly at target size.
const primary = logoSvg(variants[0]);
for (const size of [16, 32, 180, 512]) {
  await sharp(Buffer.from(primary), { density: (72 * size) / 64 })
    .resize(size, size)
    .png()
    .toFile(path.join(OUT, `fdot-favicon-${size}.png`));
}

console.log(`Wrote ${variants.length} variants, grid, and favicons to ${OUT}`);
