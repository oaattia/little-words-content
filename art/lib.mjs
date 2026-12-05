// Shared drawing helpers so every illustration has the same style:
// flat colours, a thick dark outline (10px on a 512px canvas), big friendly eyes,
// transparent background.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export const INK = '#3D2C2E';
export const SKIN = '#F2C29B';
export const LEAF = '#7BCB5A';
export const WOOD = '#9A6A43';

export const eye = (x, y, r = 15) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="none"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.36}" fill="#fff" stroke="none"/>`;
export const eyes = (y, dx = 44, cx = 256, r) => eye(cx - dx, y, r) + eye(cx + dx, y, r);
export const cheek = (x, y, rx = 18, ry = 11) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#FF8FA3" opacity="0.55" stroke="none"/>`;
export const cheeks = (y, dx = 72, cx = 256) => cheek(cx - dx, y) + cheek(cx + dx, y);
export const smile = (x, y, w = 22) => `<path d="M${x - w} ${y} Q${x} ${y + w} ${x + w} ${y}" fill="none"/>`;
/** A soft white highlight (no outline). */
export const shine = (x, y, rx, ry, rot = -30) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="#fff" opacity="0.55" stroke="none"/>`;
/** A thick coloured stroke with an outline (tails, legs, stems). */
export const limb = (d, color, w = 26) =>
  `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 20}"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
/**
 * Several shapes merged into one outlined blob (a hand from palm + fingers, a tree from
 * circles): all outlines first, then all fills, so no outline shows where parts overlap.
 * Parts: { d } closed path, { circle: [cx, cy, r] }, or { line: d, w } thick round line.
 */
export function blob(parts, color) {
  const shape = (p, outline) => {
    if (p.line)
      return `<path d="${p.line}" fill="none" stroke="${outline ? INK : color}" stroke-width="${p.w + (outline ? 20 : 0)}"/>`;
    const paint = outline ? `fill="${INK}" stroke="${INK}" stroke-width="20"` : `fill="${color}" stroke="none"`;
    if (p.circle) return `<circle cx="${p.circle[0]}" cy="${p.circle[1]}" r="${p.circle[2]}" ${paint}/>`;
    if (p.ellipse) return `<ellipse cx="${p.ellipse[0]}" cy="${p.ellipse[1]}" rx="${p.ellipse[2]}" ry="${p.ellipse[3]}" ${paint}/>`;
    return `<path d="${p.d}" ${paint}/>`;
  };
  return parts.map((p) => shape(p, true)).join('') + parts.map((p) => shape(p, false)).join('');
}
/** A leaf pointing from (x, y) in direction `rot` degrees (0 = right). */
export const leaf = (x, y, rot = -30, s = 1, color = LEAF) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0 C25 -38 80 -40 105 0 C80 40 25 38 0 0 Z" fill="${color}"/><path d="M8 0 H80" fill="none" stroke-width="6"/></g>`;
/** Re-use a drawing smaller/elsewhere, keeping the outline the same thickness. */
export const place = (svg, x, y, s = 1, rot = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-256 -256)" stroke-width="${10 / s}">${svg}</g>`;

/** True when this module is the script being run (not just imported by another category). */
export const isMain = (url) => url === pathToFileURL(process.argv[1]).href;

/** Writes art/<category>/<name>.svg for every drawing. */
export function writeAll(dir, drawings) {
  mkdirSync(dir, { recursive: true });
  for (const [name, draw] of Object.entries(drawings)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<g stroke="${INK}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round">${draw()}
</g>
</svg>
`;
    writeFileSync(join(dir, `${name}.svg`), svg);
  }
  console.log(`${dir}: ${Object.keys(drawings).length} drawings`);
}
