// Fruits illustrations. Run: node art/fruits/make.mjs
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { INK, isMain, leaf, limb, shine, WOOD, writeAll } from '../lib.mjs';

export const fruits = {
  apple: () => `
${limb('M256 160 C254 125 262 100 278 82', WOOD, 14)}
<path d="M256 160 C200 115 105 135 108 255 C110 370 190 455 256 432 C322 455 402 370 404 255 C407 135 312 115 256 160 Z" fill="#FF5A5F"/>
${leaf(266, 122, -35, 0.95)}
${shine(178, 240, 26, 48, 20)}`,

  banana: () => `
<path d="M150 120 C135 300 260 430 430 370 C445 362 442 340 425 338 C300 355 215 270 200 120 Z" fill="#FFE066"/>
<path d="M175 160 C180 280 260 350 380 352" fill="none" stroke-width="7" opacity="0.6"/>
<path d="M150 120 L142 88 L196 86 L200 120 Z" fill="${WOOD}"/>
<ellipse cx="432" cy="354" rx="12" ry="16" fill="${INK}"/>`,

  strawberry: () => strawberry(),

  grapes: () => {
    const rows = [[4, 165], [3, 232], [2, 299], [1, 366]];
    let out = '';
    for (const [n, y] of [...rows].reverse())
      for (let i = 0; i < n; i++) {
        const x = 256 + (i - (n - 1) / 2) * 68;
        out += `<circle cx="${x}" cy="${y}" r="40" fill="#9B6BD3"/>${shine(x - 13, y - 14, 8, 13, 30)}`;
      }
    return `${limb('M256 128 C256 105 262 88 274 72', WOOD, 14)}${leaf(262, 112, -20, 0.9)}${out}`;
  },

  orange: () => `
${limb('M256 125 v-24', WOOD, 14)}
<circle cx="256" cy="282" r="155" fill="#FFA94D"/>
${[[200, 230], [300, 210], [330, 330], [220, 350], [270, 290], [170, 300], [360, 260], [290, 400]]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${INK}" opacity="0.25" stroke="none"/>`)
  .join('')}
${leaf(262, 118, -25, 0.95)}
${shine(185, 215, 26, 46, 35)}`,

  watermelon: () => watermelonSlice(),

  pear: () => `
${limb('M256 125 C254 100 262 80 276 66', WOOD, 14)}
<path d="M256 118 C222 118 214 165 208 205 C155 245 128 305 148 375 C172 455 340 455 364 375 C384 305 357 245 304 205 C298 165 290 118 256 118 Z" fill="#C5E06B"/>
${leaf(264, 105, -30, 0.85)}
${shine(195, 330, 22, 44, 15)}`,

  cherry: () => `
${limb('M180 300 C190 220 240 160 300 112 M335 285 C330 220 315 160 300 112', '#6E9E3A', 10)}
${leaf(300, 112, -15, 0.95)}
<circle cx="178" cy="355" r="78" fill="#E63946"/><circle cx="338" cy="340" r="78" fill="#E63946"/>
${shine(150, 330, 14, 26, 25)}${shine(310, 315, 14, 26, 25)}`,

  lemon: () => `
<path d="M92 285 C104 262 118 252 140 248 C192 158 320 158 372 248 C394 252 408 262 420 285 C408 308 394 318 372 322 C320 412 192 412 140 322 C118 318 104 308 92 285 Z" fill="#FFE14D"/>
${leaf(256, 192, -40, 0.85)}
${shine(200, 255, 20, 50, 70)}`,

  pineapple: () => {
    const crown = [[-55, 120], [-28, 150], [0, 165], [28, 150], [55, 120]]
      .map(([rot, h]) => `<path d="M-26 0 Q-14 ${-h * 0.6} 0 ${-h} Q14 ${-h * 0.6} 26 0 Z" transform="translate(256 222) rotate(${rot})" fill="#5DBB4E"/>`)
      .join('');
    const hatch = [];
    for (let i = -6; i <= 6; i++) {
      hatch.push(`M${150 + i * 45} 190 l${220} 300`, `M${362 + i * 45} 190 l${-220} 300`);
    }
    return `${crown}
<defs><clipPath id="pine"><ellipse cx="256" cy="345" rx="112" ry="140"/></clipPath></defs>
<ellipse cx="256" cy="345" rx="112" ry="140" fill="#FFC93C"/>
<path d="${hatch.join(' ')}" clip-path="url(#pine)" fill="none" stroke="#D99A1E" stroke-width="7"/>
<ellipse cx="256" cy="345" rx="112" ry="140" fill="none"/>
${shine(200, 300, 16, 50, 15)}`;
  },
};

export function strawberry() {
  const seeds = [[215, 250], [256, 240], [297, 250], [195, 300], [236, 295], [276, 295], [317, 300], [220, 345], [256, 350], [292, 345], [240, 395], [272, 395]]
    .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="8" fill="#FFE08A" stroke="none"/>`)
    .join('');
  return `
<path d="M256 445 C150 385 112 265 142 205 C172 165 340 165 370 205 C400 265 362 385 256 445 Z" fill="#FF4D5E"/>
${seeds}
<path d="M256 160 L222 140 L230 178 L180 182 L226 202 L256 190 L286 202 L332 182 L282 178 L290 140 Z" fill="#5DBB4E"/>
${limb('M256 160 v-34', '#5DBB4E', 12)}
${shine(185, 245, 14, 34, 20)}`;
}

export function watermelonSlice() {
  const half = (r) => `M${256 - r} 190 A${r} ${r} 0 0 0 ${256 + r} 190 Z`;
  const seeds = [[190, 235], [256, 250], [322, 235], [220, 300], [292, 300], [256, 345]]
    .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="13" fill="${INK}" stroke="none"/>`)
    .join('');
  return `<g transform="rotate(-12 256 260)">
<path d="${half(185)}" fill="#4CAF50"/>
<path d="${half(165)}" fill="#E8F7C8" stroke="none"/>
<path d="${half(148)}" fill="#FF5C6C" stroke="none"/>
${seeds}
<path d="M71 190 H441" fill="none"/>
</g>`;
}

if (isMain(import.meta.url)) writeAll(dirname(fileURLToPath(import.meta.url)), fruits);
