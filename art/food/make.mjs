// Food illustrations. Run: node art/food/make.mjs
// (Watermelon re-uses images/fruits/watermelon.webp.)
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { strawberry } from '../fruits/make.mjs';
import { INK, isMain, leaf, limb, place, shine, WOOD, writeAll } from '../lib.mjs';

const banana = (rot, dx) => `<g transform="rotate(${rot} 200 130) translate(${dx} 0)">
<path d="M150 120 C135 300 260 430 430 370 C445 362 442 340 425 338 C300 355 215 270 200 120 Z" fill="#FFE066"/>
<ellipse cx="432" cy="354" rx="12" ry="16" fill="${INK}"/></g>`;

const tomato = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r / 100})" stroke-width="${1000 / r}">
<path d="M0 -78 C70 -95 112 -40 108 10 C104 70 55 98 0 98 C-55 98 -104 70 -108 10 C-112 -40 -70 -95 0 -78 Z" fill="#F0453A"/>
<path d="M0 -78 L-34 -96 L-22 -70 L-58 -62 L-18 -54 L0 -38 L18 -54 L58 -62 L22 -70 L34 -96 Z" fill="#5DBB4E"/>
${shine(-50, -30, 14, 26, 30)}</g>`;

export const food = {
  toast: () => {
    const slice = 'M140 205 C110 120 185 92 256 100 C327 92 402 120 372 205 L362 420 C362 435 352 442 337 442 L175 442 C160 442 150 435 150 420 Z';
    return `
<path d="${slice}" fill="#D9893D"/>
<path d="${slice}" transform="translate(256 280) scale(0.8) translate(-256 -280)" fill="#FFDB94" stroke="none"/>
<rect x="206" y="240" width="100" height="78" rx="14" transform="rotate(-8 256 279)" fill="#FFF3A3"/>
${shine(232, 262, 12, 20, 60)}`;
  },

  cereal: () => {
    const ring = (x, y, c, rot) =>
      `<g transform="rotate(${rot} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="26" ry="20" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="8" ry="6" fill="#fff"/></g>`;
    return `
${limb('M330 250 L420 120', '#D0D7E2', 22)}
<ellipse cx="256" cy="262" rx="170" ry="38" fill="#fff"/>
${ring(170, 252, '#FF9F43', -10)}${ring(230, 240, '#FF6B9A', 15)}${ring(292, 250, '#FFD43B', -20)}${ring(340, 262, '#FF9F43', 10)}${ring(200, 272, '#FFD43B', 5)}${ring(262, 274, '#FF9F43', -5)}
<path d="M86 262 C86 370 160 432 256 432 C352 432 426 370 426 262 C380 290 132 290 86 262 Z" fill="#5CB8F0"/>
<ellipse cx="256" cy="440" rx="70" ry="14" fill="#3D96D1"/>
<path d="M140 330 C170 370 220 380 256 382" fill="none" stroke="#fff" stroke-width="12" opacity="0.6"/>`;
  },

  strawberries: () => place(strawberry(), 175, 300, 0.62, -12) + place(strawberry(), 337, 300, 0.62, 12) + place(strawberry(), 256, 225, 0.62, 0),

  blueberries: () => {
    const berry = (x, y) => `<circle cx="${x}" cy="${y}" r="52" fill="#4F6BD8"/>
<path d="M${x} ${y - 30} l-8 -10 m8 10 l8 -10 m-8 10 l-12 0 m12 0 l12 0" fill="none" stroke-width="6"/>
${shine(x - 20, y + 5, 8, 16, 20)}`;
    return [[150, 360], [256, 370], [362, 360], [203, 280], [309, 280], [256, 195]].map(([x, y]) => berry(x, y)).join('');
  },

  tomatoes: () => tomato(180, 320, 95) + tomato(336, 320, 95) + tomato(258, 200, 80),

  bananas: () =>
    place(`${banana(-18, 30)}${banana(0, 20)}${banana(18, 10)}
<path d="M168 90 L150 66 L206 54 L215 90 Z" fill="${WOOD}"/>`, 236, 270, 0.82),

  cheese: () => `
<path d="M100 290 L330 150 L412 290 Z" fill="#FFDD6B"/>
<path d="M100 290 L412 290 L412 410 L100 410 Z" fill="#FFC93C"/>
${[[170, 345, 26], [290, 370, 20], [365, 330, 16], [235, 395, 12]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#E8A92A" stroke="none"/>`).join('')}
<ellipse cx="300" cy="230" rx="22" ry="12" fill="#E8A92A" stroke="none"/><ellipse cx="220" cy="262" rx="16" ry="8" fill="#E8A92A" stroke="none"/>`,

  pasta: () => {
    const noodles = [
      'M140 300 C170 230 220 330 250 260 C280 200 320 320 360 250',
      'M150 330 C190 270 230 360 270 290 C300 240 340 340 375 290',
      'M175 260 C210 200 250 300 290 230 C320 180 345 260 340 300',
      'M170 350 C220 310 260 380 320 330',
    ];
    return `
<ellipse cx="256" cy="330" rx="205" ry="100" fill="#fff"/>
<ellipse cx="256" cy="320" rx="160" ry="70" fill="#EAF2F8" stroke="none"/>
${noodles.map((d) => limb(d, '#FFD978', 16)).join('')}
<path d="M200 245 C220 200 320 205 330 250 C320 285 210 285 200 245 Z" fill="#E8453C"/>
<circle cx="240" cy="235" r="24" fill="#8B5A3C"/><circle cx="295" cy="245" r="22" fill="#8B5A3C"/>
${leaf(262, 215, -60, 0.4, '#3FA34D')}`;
  },

  'ice-cream': () => `
<path d="M180 400 L332 400 L300 445 L212 445 Z" fill="#B9E3FF"/>
<rect x="236" y="345" width="40" height="60" fill="#B9E3FF"/>
<path d="M100 260 C100 370 180 360 256 360 C332 360 412 370 412 260 Z" fill="#DFF2FF"/>
<circle cx="180" cy="235" r="62" fill="#FFB3C7"/><circle cx="332" cy="235" r="62" fill="#8B5A3C"/><circle cx="256" cy="185" r="66" fill="#FFF7E0"/>
<path d="M92 262 H420" fill="none"/>
<circle cx="256" cy="110" r="26" fill="#E63946"/>${limb('M256 86 C262 66 272 56 288 50', WOOD, 8)}
${shine(140, 300, 14, 30, 60)}`,

  yoghurt: () => `
${limb('M300 220 L380 70', '#D0D7E2', 20)}
<path d="M150 200 L362 200 L338 430 C337 440 328 446 318 446 L194 446 C184 446 175 440 174 430 Z" fill="#fff"/>
<path d="M157 270 L355 270 L347 350 L165 350 Z" fill="#FF9EBB" stroke="none"/>
<path d="M157 270 L355 270 M165 350 L347 350" fill="none"/>
<path d="M210 312 C210 296 228 290 236 302 C244 290 262 296 262 312 C262 328 236 340 236 340 C236 340 210 328 210 312 Z" fill="#fff" stroke="none"/>
<ellipse cx="256" cy="200" rx="110" ry="26" fill="#FFFDF5"/>
<path d="M180 195 C210 160 300 160 330 195" fill="#FFFDF5"/>`,

  cream: () => `
<path d="M120 300 C120 400 180 440 256 440 C332 440 392 400 392 300 Z" fill="#B9E3FF"/>
<path d="M150 300 C140 250 200 240 210 210 C200 170 250 150 256 110 C262 150 312 170 302 210 C312 240 372 250 362 300 Z" fill="#FFFDF5"/>
<path d="M185 268 C220 280 292 280 327 268 M210 222 C235 232 277 232 302 222" fill="none" stroke-width="7"/>
<path d="M112 300 H400" fill="none"/>
${shine(160, 360, 14, 30, 60)}`,

  honey: () => `
<path d="M150 210 C90 260 100 420 180 440 L332 440 C412 420 422 260 362 210 Z" fill="#F6A623"/>
<rect x="160" y="170" width="192" height="50" rx="20" fill="#E08A10"/>
<path d="M170 215 C175 250 190 255 195 225 C200 270 225 270 228 225 C235 245 250 245 255 220" fill="#FFC94D" stroke-width="7"/>
<rect x="190" y="300" width="132" height="80" rx="16" fill="#FFF3D1"/>
<path d="M256 312 L280 326 L280 354 L256 368 L232 354 L232 326 Z" fill="#FFD43B" stroke-width="7"/>
${limb('M330 190 L420 80', WOOD, 14)}
${shine(140, 320, 14, 36, 10)}`,

  jelly: () => `
<ellipse cx="256" cy="420" rx="190" ry="40" fill="#fff"/>
<path d="M120 410 C110 300 150 170 256 160 C362 170 402 300 392 410 C350 430 162 430 120 410 Z" fill="#FF5C7A"/>
<path d="M190 410 C180 300 200 200 230 168 M322 410 C332 300 312 200 282 168" fill="none" stroke="#D93A5A" stroke-width="10"/>
<ellipse cx="256" cy="164" rx="40" ry="10" fill="#FF8FA8"/>
${shine(165, 300, 16, 50, 10)}`,

  jam: () => `
<rect x="140" y="200" width="232" height="245" rx="40" fill="#C8102E"/>
<rect x="128" y="130" width="256" height="80" rx="18" fill="#fff"/>
${[0, 1, 2, 3].map((i) => `<circle cx="${165 + i * 60}" cy="158" r="14" fill="#E63946" stroke="none"/><circle cx="${195 + i * 60}" cy="185" r="14" fill="#E63946" stroke="none"/>`).join('')}
<rect x="128" y="130" width="256" height="80" rx="18" fill="none"/>
<rect x="180" y="270" width="152" height="110" rx="20" fill="#FFF3D1"/>
${place(strawberry(), 256, 330, 0.24)}
${shine(165, 300, 12, 40, 5)}`,

  sandwich: () => `
<rect x="96" y="352" width="320" height="64" rx="22" fill="#FFDB94"/>
<path d="M96 330 H416 V356 H96 Z M150 356 l18 24 l18 -24 M330 356 l18 22 l18 -22" fill="#FFD43B"/>
<rect x="110" y="304" width="292" height="30" rx="12" fill="#F0453A"/>
<path d="M86 300 C110 270 130 315 160 285 C190 315 210 270 240 300 C270 270 290 315 320 285 C350 315 370 270 400 300 C415 290 430 300 426 312 L86 312 C80 305 82 302 86 300 Z" fill="#7BCB5A"/>
<rect x="96" y="226" width="320" height="76" rx="26" fill="#FFDB94"/>
<rect x="112" y="240" width="288" height="48" rx="18" fill="#FFF0C9" stroke="none"/>
`,

  pizza: () => `
<path d="M256 450 L120 150 L392 150 Z" fill="#FFD25E"/>
<path d="M105 160 C160 110 352 110 407 160 C410 180 395 190 380 185 C320 150 192 150 132 185 C117 190 102 180 105 160 Z" fill="#D9893D"/>
${[[200, 230], [300, 225], [250, 310], [235, 380]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="26" fill="#E8453C"/>`).join('')}
${leaf(320, 300, -120, 0.4, '#3FA34D')}${leaf(175, 290, -60, 0.35, '#3FA34D')}`,
};

if (isMain(import.meta.url)) writeAll(dirname(fileURLToPath(import.meta.url)), food);
