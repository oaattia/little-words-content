// Family illustrations: friendly head-and-shoulders portraits. Run: node art/family/make.mjs
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { cheeks, eyes, INK, isMain, SKIN, smile, writeAll } from '../lib.mjs';

/**
 * One person. `back` is drawn behind the head (long hair), `front` on top (fringe,
 * glasses...). Kids get a smaller body and their head lower down.
 */
export function person({ back = '', front = '', shirt, collar = '', kid = false, skin = SKIN, mouth }) {
  const cy = kid ? 235 : 205;
  const r = kid ? 100 : 98;
  const body = kid
    ? `<path d="M150 470 C150 380 200 340 256 340 C312 340 362 380 362 470 Z" fill="${shirt}"/>`
    : `<path d="M100 475 C100 360 180 320 256 320 C332 320 412 360 412 475 Z" fill="${shirt}"/>`;
  return `${back}${body}${collar}
<rect x="232" y="${cy + r - 20}" width="48" height="36" fill="${skin}"/>
<circle cx="${cy === 205 ? 158 : 156}" cy="${cy + 10}" r="20" fill="${skin}"/><circle cx="${cy === 205 ? 354 : 356}" cy="${cy + 10}" r="20" fill="${skin}"/>
<circle cx="256" cy="${cy}" r="${r}" fill="${skin}"/>
${eyes(cy + 5, 36, 256, 13)}${cheeks(cy + 40, 58)}${mouth ?? smile(256, cy + 42, 20)}
${front}`;
}

/** A hair cap over the top of the head; `depth` is how far the fringe comes down. */
const cap = (color, { kid = false, depth = 60, extra = '' } = {}) => {
  const cy = kid ? 235 : 205, r = kid ? 100 : 98;
  const L = 256 - r - 8, R = 256 + r + 8, f = cy - r + depth;
  return `<path d="M${L} ${cy + 15} C${L - 6} ${cy - r - 25} ${R + 6} ${cy - r - 25} ${R} ${cy + 15} C${R - 20} ${cy - 30} ${256 + 60} ${f} 256 ${f} C${256 - 60} ${f} ${L + 20} ${cy - 30} ${L} ${cy + 15} Z${extra}" fill="${color}"/>`;
};

const BROWN = '#6B4226', DARK = '#3B2A20', GREY = '#C9C9D1', BLOND = '#E8B04A';

export const family = {
  mother: () => person({
    back: `<path d="M150 210 C130 90 382 90 362 210 L380 380 C330 400 182 400 132 380 Z" fill="${BROWN}"/>`,
    front: `${cap(BROWN, { depth: 62 })}
<circle cx="160" cy="240" r="8" fill="#FFD43B"/><circle cx="352" cy="240" r="8" fill="#FFD43B"/>`,
    shirt: '#FF8FB1',
  }),

  father: () => person({
    front: `${cap(DARK, { depth: 45 })}
<path d="M226 238 C240 230 272 230 286 238 C272 244 240 244 226 238 Z" fill="${DARK}"/>`,
    shirt: '#5C9EE6',
    collar: `<path d="M210 330 L256 380 L302 330 L280 322 L256 350 L232 322 Z" fill="#fff"/>`,
  }),

  sister: () => person({
    kid: true,
    back: `<circle cx="140" cy="200" r="42" fill="${BLOND}"/><circle cx="372" cy="200" r="42" fill="${BLOND}"/>`,
    front: `${cap(BLOND, { kid: true, depth: 62 })}
<circle cx="150" cy="190" r="12" fill="#FF6B9A"/><circle cx="362" cy="190" r="12" fill="#FF6B9A"/>`,
    shirt: '#FFD43B',
  }),

  brother: () => person({
    kid: true,
    front: `${cap(BROWN, { kid: true, depth: 55 })}<path d="M240 118 C250 95 275 92 285 100" fill="none" stroke-width="9"/>`,
    shirt: '#5DBB4E',
  }),

  grandma: () => person({
    back: `<circle cx="256" cy="98" r="44" fill="${GREY}"/>`,
    front: `${cap(GREY, { depth: 50 })}
<circle cx="220" cy="210" r="28" fill="#fff" fill-opacity="0.25"/><circle cx="292" cy="210" r="28" fill="#fff" fill-opacity="0.25"/><path d="M248 208 h16" fill="none"/>`,
    shirt: '#A78BDA',
    collar: `<path d="M256 330 L256 475" fill="none"/><circle cx="240" cy="380" r="6" fill="${INK}"/><circle cx="240" cy="420" r="6" fill="${INK}"/>`,
  }),

  grandpa: () => person({
    front: `<path d="M160 215 C150 170 165 140 185 135 C178 170 182 190 172 225 Z M352 215 C362 170 347 140 327 135 C334 170 330 190 340 225 Z" fill="${GREY}"/>
<circle cx="220" cy="210" r="28" fill="#fff" fill-opacity="0.25"/><circle cx="292" cy="210" r="28" fill="#fff" fill-opacity="0.25"/><path d="M248 208 h16" fill="none"/>
<path d="M216 240 C230 225 250 228 256 236 C262 228 282 225 296 240 C280 252 262 248 256 242 C250 248 232 252 216 240 Z" fill="#fff"/>`,
    shirt: '#B9774A',
    mouth: smile(256, 262, 16),
  }),

  baby: () => {
    const p = person({
      kid: true,
      front: `<path d="M256 140 C240 120 250 100 270 108 C285 115 275 135 262 130" fill="none" stroke-width="9"/>`,
      shirt: '#9FD8F5',
      mouth: `<ellipse cx="256" cy="284" rx="13" ry="10" fill="#FF8FA3"/>`,
    });
    return p;
  },
};

if (isMain(import.meta.url)) writeAll(dirname(fileURLToPath(import.meta.url)), family);
