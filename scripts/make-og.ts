/**
 * Renders the social share images.
 *
 * Run: node --experimental-strip-types scripts/make-og.ts
 *
 * Output is committed to `public/og/`, so the build itself stays free of an
 * image pipeline — `sharp` only has to exist on the machine regenerating
 * them, and it already does as one of Astro's own dependencies.
 *
 * Text is drawn in a system stack rather than the site's Schibsted/Hanken
 * Grotesk: librsvg resolves fonts through fontconfig and has no useful
 * @font-face support, so a webfont would silently fall back anyway. Since the
 * PNG is generated once and checked in, what matters is that it looks right
 * when it is made, not that it is reproducible on a different OS.
 */

import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const W = 1200;
const H = 630;

const BG = '#F1EADD';
const SURFACE = '#FBF7EF';
const INK = '#26251F';
const INK_2 = '#57534A';
const BRASS = '#A97F3D';
const ACCENT = '#1A6B4A';

const SANS = 'Segoe UI, Selawik, Arial, Helvetica, sans-serif';

/** Compass-style polar: 0° up, clockwise, about (cx, cy). */
function polar(cx: number, cy: number, deg: number, r: number): [number, number] {
  const a = ((deg - 90) * Math.PI) / 180;
  return [+(cx + r * Math.cos(a)).toFixed(2), +(cy + r * Math.sin(a)).toFixed(2)];
}

/** The instrument, at the same proportions the site draws it. */
function dial(cx: number, cy: number, R: number): string {
  const parts: string[] = [];

  parts.push(`<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#face)"/>`);
  parts.push(
    `<circle cx="${cx}" cy="${cy}" r="${R - 0.5}" fill="none" stroke="${INK}" stroke-opacity="0.06"/>`,
  );
  parts.push(
    `<circle cx="${cx}" cy="${cy}" r="${R * 0.92}" fill="none" stroke="${BRASS}" stroke-opacity="0.45" stroke-width="${R * 0.01}"/>`,
  );

  // Tick ring — 6° minor, 30° major, north left empty for the pointer.
  for (let deg = 0; deg < 360; deg += 6) {
    if (deg === 0) continue;
    const major = deg % 30 === 0;
    const [x1, y1] = polar(cx, cy, deg, R * (major ? 0.79 : 0.845));
    const [x2, y2] = polar(cx, cy, deg, R * 0.89);
    parts.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${major ? BRASS : INK}" stroke-opacity="${major ? 0.85 : 0.3}" stroke-width="${R * (major ? 0.022 : 0.011)}" stroke-linecap="round"/>`,
    );
  }

  // Cardinals.
  for (const [label, deg] of [
    ['N', 0],
    ['E', 90],
    ['S', 180],
    ['W', 270],
  ] as const) {
    const [x, y] = polar(cx, cy, deg, R * 0.62);
    parts.push(
      `<text x="${x}" y="${y}" font-family="${SANS}" font-size="${R * 0.15}" font-weight="700" fill="${deg === 0 ? BRASS : INK_2}" text-anchor="middle" dominant-baseline="central">${label}</text>`,
    );
  }

  // North pointer, the brass arrowhead the real dial parks at 0°.
  const [nx, ny] = polar(cx, cy, 0, R * 0.9);
  const [lx, ly] = polar(cx, cy, 0, R * 0.74);
  parts.push(
    `<path d="M${nx} ${ny} L${lx + R * 0.055} ${ly} L${lx - R * 0.055} ${ly} Z" fill="${BRASS}"/>`,
  );

  return parts.join('');
}

interface Card {
  file: string;
  title: string;
  sub: string;
}

/**
 * Largest size at or below `max` that keeps `text` inside `width`.
 *
 * There is no text measurement available here, so this leans on an average
 * advance ratio for the stack above. It only ever shrinks, and the margin is
 * generous, so the failure mode is a slightly small line rather than one that
 * runs under the dial — which is exactly what the moon card did at a fixed 30px.
 */
function fitSize(text: string, max: number, width: number, ratio = 0.54): number {
  return Math.min(max, Math.floor(width / (text.length * ratio)));
}

function svgFor({ title, sub }: Card): string {
  const cx = 880;
  const cy = 315;
  const R = 232;

  // Text column runs from the left margin to a clear gap before the dial.
  const column = cx - R - 40 - 90;
  const titleSize = fitSize(title, 76, column, 0.58);
  const subSize = fitSize(sub, 30, column);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="face" cx="50%" cy="36%" r="70%">
      <stop offset="0%" stop-color="#FFFDF8"/>
      <stop offset="100%" stop-color="#F1EADD"/>
    </radialGradient>
    <radialGradient id="glow" cx="50%" cy="0%" r="80%">
      <stop offset="0%" stop-color="#FFFDF8" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#FFFDF8" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="46" height="46" patternUnits="userSpaceOnUse">
      <path d="M46 0H0V46" fill="none" stroke="${INK}" stroke-opacity="0.045" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="${W}" height="${H}" fill="${BG}"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>

  ${dial(cx, cy, R)}

  <!-- Brand mark: the same ring-and-needle used in the site header. -->
  <circle cx="112" cy="132" r="21" fill="${SURFACE}" stroke="${BRASS}" stroke-width="3"/>
  <path d="M112 118 L118 132 L112 146 L106 132 Z" fill="${BRASS}"/>
  <path d="M112 132 L118 132 L112 146 L106 132 Z" fill="${INK}"/>
  <text x="148" y="133" font-family="${SANS}" font-size="26" font-weight="700" fill="${INK}" dominant-baseline="central">Compass Hub</text>

  <text x="90" y="268" font-family="${SANS}" font-size="${titleSize}" font-weight="800" fill="${INK}" letter-spacing="-2">${title}</text>

  <text x="90" y="342" font-family="${SANS}" font-size="${subSize}" font-weight="400" fill="${INK_2}">${sub}</text>

  <rect x="90" y="404" width="268" height="4" rx="2" fill="${BRASS}" fill-opacity="0.5"/>

  <text x="90" y="470" font-family="${SANS}" font-size="25" font-weight="600" fill="${ACCENT}">onlinecompasshub.com</text>
  <text x="90" y="512" font-family="${SANS}" font-size="23" font-weight="400" fill="${INK_2}">No app. No sign-up. Works in the browser.</text>
</svg>`;
}

const CARDS: Card[] = [
  {
    file: 'compass',
    title: 'Online Compass',
    sub: 'Your live heading, in the browser.',
  },
  {
    file: 'sun',
    title: 'Sun Position',
    sub: 'Where the sun is, and when it sets.',
  },
  {
    file: 'moon',
    title: 'Moon Position',
    sub: "Where the moon is, and its phase.",
  },
];

const outDir = new URL('../public/og/', import.meta.url);
await mkdir(outDir, { recursive: true });

for (const card of CARDS) {
  const svg = svgFor(card);
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  await writeFile(new URL(`${card.file}.png`, outDir), png);
  console.log(`  ${card.file}.png  ${(png.length / 1024).toFixed(1)} kB`);
}

console.log('\nOG images written to public/og/');
