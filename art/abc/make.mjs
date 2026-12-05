// ABC illustrations: only the letters whose picture isn't already in another topic.
// (A apple, C cat, D dog, G grapes, O orange and I ice cream re-use other topics' images.)
// Run: node art/abc/make.mjs
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { person } from '../family/make.mjs';
import { blob, place, cheek, cheeks, eye, eyes, INK, isMain, leaf, limb, shine, smile, WOOD, writeAll } from '../lib.mjs';

export const abc = {
  ball: () => {
    const wedge = (a, c) => {
      const r = 160, rad = (d) => (d * Math.PI) / 180;
      const p = (d) => `${256 + r * Math.cos(rad(d))} ${270 + r * Math.sin(rad(d))}`;
      return `<path d="M256 270 L${p(a)} A${r} ${r} 0 0 1 ${p(a + 60)} Z" fill="${c}" stroke="none"/>`;
    };
    const colors = ['#FF5A5F', '#fff', '#FFD43B', '#fff', '#5CB8F0', '#fff'];
    return `${colors.map((c, i) => wedge(i * 60 - 90, c)).join('')}
<path d="M256 110 C200 180 200 360 256 430 M256 110 C312 180 312 360 256 430 M118 190 C200 230 312 230 394 190 M118 350 C200 310 312 310 394 350" fill="none" stroke-width="7" opacity="0"/>
<circle cx="256" cy="270" r="160" fill="none"/>
<circle cx="256" cy="270" r="26" fill="#fff"/>
${shine(185, 195, 20, 40, 45)}`;
  },

  egg: () => `
<path d="M256 90 C170 90 115 230 115 320 C115 400 180 450 256 450 C332 450 397 400 397 320 C397 230 342 90 256 90 Z" fill="#FFF6E6"/>
${shine(190, 210, 20, 50, 20)}`,

  fish: () => `
<path d="M360 270 L460 190 L450 270 L460 350 Z" fill="#FF9F43"/>
<path d="M60 270 C110 160 300 150 375 270 C300 390 110 380 60 270 Z" fill="#FFB347"/>
<path d="M200 175 C230 130 280 140 300 190 Z" fill="#FF9F43"/>
<path d="M220 200 C245 240 245 300 220 340" fill="none" stroke-width="8"/>
${eye(145, 250, 18)}${cheek(150, 295)}
<path d="M78 285 Q92 296 104 285" fill="none" stroke-width="7"/>
${[[100, 130, 16], [70, 85, 11], [110, 50, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#DFF4FF"/>`).join('')}`,

  hat: () => `
<ellipse cx="256" cy="380" rx="200" ry="52" fill="#3A3A4A"/>
<path d="M150 380 L165 140 C170 110 342 110 347 140 L362 380 C330 405 182 405 150 380 Z" fill="#3A3A4A"/>
<path d="M156 300 C200 318 312 318 356 300 L360 350 C312 370 200 370 152 350 Z" fill="#E63946"/>
${shine(205, 210, 12, 50, 5)}`,

  juice: () => `
${limb('M300 150 L320 60 L370 40', '#fff', 14)}
<path d="M150 150 L362 150 L362 440 L150 440 Z" fill="#FF9F43"/>
<path d="M150 150 L190 110 L402 110 L362 150 Z" fill="#FFB86B"/>
<path d="M362 150 L402 110 L402 400 L362 440 Z" fill="#E0812B"/>
<circle cx="256" cy="300" r="70" fill="#FFD43B"/>
<path d="M256 230 V370 M186 300 H326 M206 250 L306 350 M306 250 L206 350" fill="none" stroke="#FFA94D" stroke-width="8"/>
<circle cx="256" cy="300" r="70" fill="none"/>
${leaf(256, 230, -60, 0.5)}`,

  kite: () => `
${limb('M256 410 C230 450 300 460 280 500', '#fff', 6)}
${[[248, 448, -30], [290, 482, 20]].map(([x, y, r]) => `<path d="M${x} ${y} l-24 -14 v28 Z M${x} ${y} l24 -14 v28 Z" transform="rotate(${r} ${x} ${y})" fill="#FF6B9A"/>`).join('')}
<path d="M256 50 L390 200 L256 410 L122 200 Z" fill="#5CB8F0"/>
<path d="M256 50 L390 200 L256 200 Z" fill="#FFD43B"/><path d="M122 200 L256 200 L256 410 Z" fill="#FF5A5F"/>
<path d="M256 50 L390 200 L256 410 L122 200 Z M256 50 V410 M122 200 H390" fill="none"/>`,

  lion: () => {
    const mane = Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      return `<circle cx="${256 + 140 * Math.cos(a)}" cy="${235 + 140 * Math.sin(a)}" r="52" fill="#D9792B"/>`;
    }).join('');
    return `${blob(Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      return { circle: [256 + 140 * Math.cos(a), 235 + 140 * Math.sin(a), 52] };
    }).concat([{ circle: [256, 235, 150] }]), '#D9792B')}
<circle cx="170" cy="140" r="30" fill="#F4B860"/><circle cx="342" cy="140" r="30" fill="#F4B860"/>
<circle cx="256" cy="245" r="115" fill="#F4B860"/>
<ellipse cx="256" cy="300" rx="55" ry="40" fill="#FFE3B3" stroke="none"/>
${eyes(225, 45, 256, 16)}${cheeks(275, 72)}
<path d="M240 275 h32 l-16 16 Z" fill="${INK}" stroke-width="6"/>
<path d="M256 291 v8 M256 299 q-14 14 -28 2 M256 299 q14 14 28 2" fill="none" stroke-width="7"/>`.replace(mane, '');
  },

  moon: () => `
<path d="M300 70 C180 80 110 180 120 290 C130 400 240 460 350 430 C250 410 200 330 210 250 C220 160 270 100 300 70 Z" fill="#FFE066"/>
${eye(185, 250, 13)}${cheek(195, 290)}
<path d="M168 318 Q185 335 205 322" fill="none" stroke-width="7"/>
${[[360, 150, 22], [410, 260, 14], [330, 300, 10]].map(([x, y, r]) => `<path d="M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3} Z" fill="#FFF3A3" stroke-width="6"/>`).join('')}`,

  nest: () => `
<ellipse cx="200" cy="250" rx="45" ry="60" fill="#8FD3FF"/><ellipse cx="312" cy="250" rx="45" ry="60" fill="#8FD3FF"/><ellipse cx="256" cy="240" rx="45" ry="60" fill="#B3E2FF"/>
${shine(242, 215, 8, 18, 20)}
<path d="M90 270 C90 400 160 440 256 440 C352 440 422 400 422 270 C380 300 132 300 90 270 Z" fill="#B07A4A"/>
${['M110 300 C180 330 330 330 400 300', 'M120 340 C190 375 320 375 392 340', 'M150 385 C210 410 300 410 362 385', 'M140 300 L190 420 M250 315 L240 438 M360 305 L320 425']
  .map((d) => `<path d="${d}" fill="none" stroke="#7A4E2D" stroke-width="8"/>`).join('')}
<path d="M90 270 C132 300 380 300 422 270" fill="none"/>
<path d="M80 270 C60 255 75 240 95 255 M430 270 C450 255 440 238 418 255" fill="none" stroke="${WOOD}" stroke-width="10"/>`,

  pig: () => `
<path d="M160 160 L150 80 L225 125 Z" fill="#FFB3C7"/><path d="M352 160 L362 80 L287 125 Z" fill="#FFB3C7"/>
<circle cx="256" cy="245" r="140" fill="#FFC2D1"/>
<ellipse cx="256" cy="290" rx="62" ry="44" fill="#FF9EBB"/>
<ellipse cx="236" cy="290" rx="9" ry="14" fill="${INK}" stroke="none"/><ellipse cx="276" cy="290" rx="9" ry="14" fill="${INK}" stroke="none"/>
${eyes(215, 52, 256, 16)}${cheeks(280, 95)}
${smile(256, 352, 20)}`,

  queen: () => person({
    back: `<path d="M150 210 C130 90 382 90 362 210 L380 390 C330 410 182 410 132 390 Z" fill="#8B5A3C"/>`,
    front: `<path d="M156 220 C150 90 362 90 356 220 C336 175 296 155 256 155 C216 155 176 175 156 220 Z" fill="#8B5A3C"/>
<path d="M176 140 L186 60 L221 100 L256 45 L291 100 L326 60 L336 140 Z" fill="#FFD43B"/>
<circle cx="256" cy="115" r="12" fill="#E63946"/><circle cx="206" cy="122" r="9" fill="#5CB8F0"/><circle cx="306" cy="122" r="9" fill="#5CB8F0"/>`,
    shirt: '#9B6BD3',
    collar: `<path d="M180 340 C220 370 292 370 332 340" fill="none" stroke="#FFD43B" stroke-width="14"/>`,
  }),

  rainbow: () => {
    const arcs = ['#FF5A5F', '#FF9F43', '#FFD43B', '#7BCB5A', '#5CB8F0', '#9B6BD3'];
    const arc = (r) => `M${256 - r} 360 A${r} ${r} 0 0 1 ${256 + r} 360`;
    const cloud = (x) => blob([{ circle: [x - 40, 370, 38] }, { circle: [x + 5, 350, 48] }, { circle: [x + 48, 375, 34] }, { d: `M${x - 70} 375 H${x + 75} V410 H${x - 70} Z` }], '#fff');
    return place(`${arcs.map((c, i) => `<path d="${arc(200 - i * 22)}" fill="none" stroke="${INK}" stroke-width="32"/><path d="${arc(200 - i * 22)}" fill="none" stroke="${c}" stroke-width="20"/>`).join('')}
${cloud(85)}${cloud(427)}`, 256, 290, 0.84);
  },

  sun: () => {
    const rays = Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * 360;
      return `<path d="M-20 -150 L0 -205 L20 -150 Z" transform="translate(256 256) rotate(${a})" fill="#FFB020"/>`;
    }).join('');
    return `${rays}
<circle cx="256" cy="256" r="135" fill="#FFD43B"/>
${eyes(235, 48, 256, 17)}${cheeks(280, 80)}${smile(256, 285, 32)}`;
  },

  tree: () => `
<path d="M225 300 L215 460 L297 460 L287 300 Z" fill="${WOOD}"/>
${blob([{ circle: [256, 160, 95] }, { circle: [170, 245, 85] }, { circle: [342, 245, 85] }, { circle: [256, 290, 80] }], '#5DBB4E')}
${[[200, 200], [310, 175], [250, 270], [355, 280], [160, 290]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="#FF5A5F"/>`).join('')}
<path d="M90 460 H422" fill="none"/>`,

  umbrella: () => {
    const scallops = [0, 1, 2, 3].map((i) => {
      const x0 = 86 + i * 85;
      return `C${x0 + 20} ${235} ${x0 + 65} ${235} ${x0 + 85} 260`;
    }).join(' ');
    return `
${limb('M256 250 V420 C256 460 196 460 196 425', '#7A4E2D', 16)}
<path d="M86 260 C86 150 166 90 256 90 C346 90 426 150 426 260 ${scallops.replace(/C/g, 'C').split(' C').reverse().join(' C') ? '' : ''}" fill="none" opacity="0"/>
<path d="M86 260 C86 150 166 90 256 90 C346 90 426 150 426 260 C406 235 361 235 341 260 C321 235 276 235 256 260 C236 235 191 235 171 260 C151 235 106 235 86 260 Z" fill="#FF5A5F"/>
<path d="M256 90 C226 140 216 200 216 255 M256 90 C286 140 296 200 296 255" fill="none" stroke-width="8"/>
<path d="M256 90 C226 140 216 200 216 250 C230 235 245 240 256 260 C267 240 282 235 296 250 C296 200 286 140 256 90 Z" fill="#FFD43B" stroke="none"/>
<path d="M256 90 v-24" fill="none" stroke-width="14"/>`;
  },

  violin: () => `
<path d="M256 140 C170 135 160 200 195 240 C150 260 140 320 160 370 C185 440 327 440 352 370 C372 320 362 260 317 240 C352 200 342 135 256 140 Z" fill="#C46A2B"/>
<path d="M210 275 C200 290 205 310 215 320 M302 275 C312 290 307 310 297 320" fill="none" stroke-width="7"/>
<path d="M238 40 h36 v300 h-36 Z" fill="#4A2E1F"/>
<circle cx="256" cy="45" r="26" fill="#4A2E1F"/>
<path d="M226 60 h-18 M286 60 h18 M226 90 h-18 M286 90 h18" fill="none" stroke-width="12"/>
<path d="M248 70 V395 M264 70 V395" fill="none" stroke="#FFF3D1" stroke-width="3"/>
<rect x="222" y="370" width="68" height="16" rx="5" fill="${INK}"/>
${limb('M100 300 L430 400', '#F5DFA8', 8)}
${shine(190, 330, 12, 34, 10)}`,

  whale: () => `
<path d="M256 120 C240 80 260 60 256 40 M256 120 C230 90 210 95 200 70 M256 120 C282 90 302 95 312 70" fill="none" stroke="#8FD3FF" stroke-width="14"/>
<path d="M60 290 C60 170 200 140 290 160 C380 180 400 260 410 300 C440 280 460 230 480 220 C480 280 470 330 420 350 C380 400 300 420 220 420 C120 420 60 370 60 290 Z" fill="#4A90E2"/>
<path d="M75 320 C110 390 260 400 360 355 C300 350 150 350 75 320 Z" fill="#DFF0FF"/>
${eye(150, 260, 17)}${cheek(170, 300)}
<path d="M95 300 Q140 330 190 305" fill="none" stroke-width="8"/>`,

  'x-ray': () => {
    const bone = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="22"/>`;
    return `
<rect x="90" y="70" width="332" height="390" rx="26" fill="#2D3E6E"/>
<circle cx="256" cy="150" r="48" fill="#fff" stroke="none"/>
${eye(238, 145, 10)}${eye(274, 145, 10)}
<path d="M240 172 h32" stroke="${INK}" stroke-width="6" fill="none"/>
${bone('M256 205 V380')}
${[230, 260, 290].map((y) => bone(`M190 ${y} C220 ${y - 10} 292 ${y - 10} 322 ${y}`)).join('')}
${bone('M256 380 L215 440 M256 380 L297 440')}
${bone('M190 230 L150 320 M322 230 L362 320')}`;
  },

  'yo-yo': () => `
${limb('M256 70 C250 130 262 150 256 200', '#fff', 6)}
<circle cx="256" cy="70" r="14" fill="#FFD43B"/>
<circle cx="256" cy="320" r="135" fill="#FF5A5F"/>
<circle cx="256" cy="320" r="85" fill="#FF8A8E"/>
<circle cx="256" cy="320" r="28" fill="#FFD43B"/>
${shine(190, 255, 18, 34, 45)}`,

  zebra: () => {
    const stripes = ['M146 200 C165 205 170 215 160 225', 'M366 200 C347 205 342 215 352 225', 'M150 285 C172 288 178 302 166 312', 'M362 285 C340 288 334 302 346 312', 'M225 120 C235 145 230 165 215 175', 'M287 120 C277 145 282 165 297 175', 'M256 110 V160'];
    return `
<path d="M165 150 L150 70 L225 120 Z" fill="#fff"/><path d="M347 150 L362 70 L287 120 Z" fill="#fff"/>
<path d="M200 105 C220 60 292 60 312 105 L300 130 L212 130 Z" fill="${INK}"/>
<path d="M256 100 C150 100 135 210 150 290 C160 340 175 350 180 360 L332 360 C337 350 352 340 362 290 C377 210 362 100 256 100 Z" fill="#fff"/>
${stripes.map((d) => `<path d="${d}" fill="none" stroke-width="18"/>`).join('')}
<ellipse cx="256" cy="365" rx="95" ry="72" fill="#C9C9D1"/>
<ellipse cx="226" cy="360" rx="10" ry="15" fill="${INK}" stroke="none"/><ellipse cx="286" cy="360" rx="10" ry="15" fill="${INK}" stroke="none"/>
${smile(256, 400, 18)}
${eyes(240, 55, 256, 17)}${cheeks(295, 85)}`;
  },

  'ice-cream-cone': () => {
    const hatch = [];
    for (let i = -4; i <= 4; i++) hatch.push(`M${200 + i * 30} 290 l90 170`, `M${312 + i * 30} 290 l-90 170`);
    return `
<defs><clipPath id="cone"><path d="M170 290 L342 290 L256 470 Z"/></clipPath></defs>
<path d="M170 290 L342 290 L256 470 Z" fill="#E8B06A"/>
<path d="${hatch.join(' ')}" clip-path="url(#cone)" fill="none" stroke="#C4843E" stroke-width="7"/>
<path d="M170 290 L342 290 L256 470 Z" fill="none"/>
${blob([{ circle: [210, 260, 58] }, { circle: [302, 260, 58] }, { circle: [256, 200, 72] }], '#FFB3C7')}
<path d="M200 300 C210 330 230 330 235 300 M285 300 C290 320 305 322 310 300" fill="#FFB3C7" stroke-width="8"/>
<circle cx="256" cy="120" r="24" fill="#E63946"/>${limb('M256 96 C262 76 272 66 288 60', WOOD, 8)}
${[[220, 210, 20], [280, 180, -30], [300, 245, 60], [215, 270, 10]].map(([x, y, r]) => `<rect x="${x}" y="${y}" width="22" height="8" rx="4" transform="rotate(${r} ${x} ${y})" fill="${['#5CB8F0', '#FFD43B', '#7BCB5A', '#9B6BD3'][(x + y) % 4]}" stroke="none"/>`).join('')}
${shine(220, 180, 12, 24, 30)}`;
  },
};

if (isMain(import.meta.url)) writeAll(dirname(fileURLToPath(import.meta.url)), abc);
