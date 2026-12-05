// Body illustrations. Run: node art/body/make.mjs
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { blob, cheeks, eyes, INK, isMain, shine, SKIN, smile, writeAll } from '../lib.mjs';

const SHADE = '#E0A57E';

export const body = {
  eyes: () => {
    const one = (cx) => `
<path d="M${cx - 85} 270 C${cx - 50} 200 ${cx + 50} 200 ${cx + 85} 270 C${cx + 50} 330 ${cx - 50} 330 ${cx - 85} 270 Z" fill="#fff"/>
<circle cx="${cx}" cy="268" r="42" fill="#7A4E2D"/><circle cx="${cx}" cy="268" r="20" fill="${INK}" stroke="none"/>
<circle cx="${cx + 14}" cy="254" r="10" fill="#fff" stroke="none"/>
<path d="M${cx - 80} 255 l-18 -16 M${cx - 55} 225 l-10 -22 M${cx + 55} 225 l10 -22 M${cx + 80} 255 l18 -16" fill="none" stroke-width="8"/>
<path d="M${cx - 70} 175 C${cx - 30} 145 ${cx + 30} 145 ${cx + 70} 170" fill="none" stroke="#5B3A29" stroke-width="22"/>`;
    return one(144) + one(368);
  },

  ear: () => `
<path d="M210 120 C300 70 400 130 380 230 C370 290 320 300 310 350 C300 420 240 440 205 400 C190 380 200 360 215 360" fill="${SKIN}"/>
<path d="M250 170 C300 150 340 190 325 235 C315 265 285 270 280 300 C276 325 255 335 240 320" fill="none" stroke="${SHADE}" stroke-width="22"/>
<path d="M250 170 C300 150 340 190 325 235 C315 265 285 270 280 300 C276 325 255 335 240 320" fill="none" stroke-width="7"/>
<ellipse cx="225" cy="375" rx="8" ry="6" fill="${INK}" opacity="0"/>`,

  nose: () => `
<path d="M256 110 C232 110 228 230 205 290 C160 315 165 395 215 395 C232 410 280 410 297 395 C347 395 352 315 307 290 C284 230 280 110 256 110 Z" fill="${SKIN}"/>
<ellipse cx="228" cy="370" rx="16" ry="11" fill="${INK}" stroke="none"/><ellipse cx="284" cy="370" rx="16" ry="11" fill="${INK}" stroke="none"/>
${shine(240, 250, 10, 40, 10)}`,

  mouth: () => `
<path d="M90 250 C150 190 220 215 256 230 C292 215 362 190 422 250 C380 380 132 380 90 250 Z" fill="#F0607A"/>
<path d="M130 262 C200 255 312 255 382 262 C350 345 162 345 130 262 Z" fill="#7A2A3A"/>
<path d="M140 263 C200 258 312 258 372 263 L362 290 C300 300 212 300 150 290 Z" fill="#fff" stroke-width="6"/>
<path d="M200 330 C220 300 292 300 312 330 C290 345 222 345 200 330 Z" fill="#FF8FA3" stroke="none"/>
${shine(330, 230, 10, 22, 70)}`,

  hand: () => {
    const fingers = [
      { line: 'M200 290 L178 130', w: 54 },
      { line: 'M245 280 L240 98', w: 56 },
      { line: 'M290 285 L302 112', w: 54 },
      { line: 'M330 300 L360 165', w: 48 },
      { line: 'M175 340 L105 262', w: 52 },
    ];
    return `${blob([{ d: 'M160 270 C160 240 360 240 360 290 L355 380 C350 440 300 465 255 465 C200 465 165 430 160 380 Z' }, ...fingers], SKIN)}
<path d="M215 370 C240 385 280 385 305 370" fill="none" stroke="${SHADE}" stroke-width="8"/>`;
  },

  foot: () => {
    const toes = [[150, 140, 40], [220, 112, 34], [282, 108, 30], [336, 118, 27], [382, 140, 24]];
    return `${blob([{ d: 'M120 200 C110 140 400 130 410 190 C415 260 360 290 340 340 C320 400 300 450 230 450 C160 450 140 390 150 330 C155 290 125 250 120 200 Z' }], SKIN)}
${toes.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${SKIN}"/><ellipse cx="${x}" cy="${y - r * 0.35}" rx="${r * 0.5}" ry="${r * 0.32}" fill="#FFE3D3" stroke="none"/>`).join('')}`;
  },

  tooth: () => `
<path d="M150 140 C150 80 220 90 256 115 C292 90 362 80 362 140 C362 220 345 260 335 330 C325 410 310 440 290 440 C265 440 270 360 256 360 C242 360 247 440 222 440 C202 440 187 410 177 330 C167 260 150 220 150 140 Z" fill="#fff"/>
${eyes(200, 40, 256, 15)}${cheeks(238, 66)}${smile(256, 238, 18)}
<path d="M405 100 l8 22 l22 8 l-22 8 l-8 22 l-8 -22 l-22 -8 l22 -8 Z" fill="#FFD43B" stroke-width="6"/>
${shine(185, 160, 12, 28, 20)}`,

  arm: () => `
${blob([
  { line: 'M80 400 L290 400', w: 110 },
  { line: 'M300 395 L340 215', w: 92 },
  { circle: [345, 160, 70] },
  { circle: [215, 355, 70] },
], SKIN)}
<path d="M300 140 C320 125 360 125 380 140 M300 172 C320 160 360 160 380 172" fill="none" stroke="${SHADE}" stroke-width="8"/>
<path d="M170 330 C190 300 240 300 260 330" fill="none" stroke="${SHADE}" stroke-width="8"/>
<path d="M60 345 L120 345 L120 455 L60 455 Z" fill="#5CB8F0"/>`,
};

if (isMain(import.meta.url)) writeAll(dirname(fileURLToPath(import.meta.url)), body);
