// Colors illustrations: a friendly paint splat in each colour. Run: node art/colors/make.mjs
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { blob, cheeks, eye, INK, isMain, smile, writeAll } from '../lib.mjs';

const splat = (color) => {
  const drops = [[105, 190, 34], [400, 160, 28], [420, 330, 36], [110, 360, 26], [250, 70, 24]];
  const parts = [
    { circle: [256, 270, 150] },
    { circle: [160, 180, 70] }, { circle: [360, 200, 70] }, { circle: [350, 360, 72] }, { circle: [165, 365, 68] },
    { line: 'M200 400 V455', w: 40 }, { line: 'M300 390 V470', w: 34 },
    ...drops.map(([x, y, r]) => ({ circle: [x, y, r] })),
  ];
  // Light colours need dark cheeks; every face gets white eye-whites so it shows on black too.
  return `${blob(parts, color)}
<circle cx="212" cy="255" r="24" fill="#fff"/><circle cx="300" cy="255" r="24" fill="#fff"/>
${eye(212, 258, 13)}${eye(300, 258, 13)}${cheeks(300, 80)}
<path d="M226 300 Q256 330 286 300" fill="none" stroke="${color === '#2B2B2B' ? '#fff' : INK}"/>`;
};

const COLORS = {
  red: '#F0453A', orange: '#FF9F43', yellow: '#FFD43B', green: '#5DBB4E', blue: '#4A90E2',
  purple: '#9B6BD3', pink: '#FF8FC0', brown: '#8B5A3C', black: '#2B2B2B', white: '#FFFFFF',
};

export const colors = Object.fromEntries(Object.entries(COLORS).map(([name, c]) => [name, () => splat(c)]));

if (isMain(import.meta.url)) writeAll(dirname(fileURLToPath(import.meta.url)), colors);
