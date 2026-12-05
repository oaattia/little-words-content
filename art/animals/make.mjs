// Draws the Animals illustrations as SVG, in one shared style:
// flat colours, thick dark outline, big friendly eyes, transparent background.
// Run: node art/animals/make.mjs   (then scripts/build-images.sh renders them)
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const INK = '#3D2C2E';
const here = dirname(fileURLToPath(import.meta.url));

const eye = (x, y, r = 15) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="none"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.36}" fill="#fff" stroke="none"/>`;
const eyes = (y, dx = 44, cx = 256, r) => eye(cx - dx, y, r) + eye(cx + dx, y, r);
const cheeks = (y, dx = 72, cx = 256, c = '#FF8FA3') =>
  `<ellipse cx="${cx - dx}" cy="${y}" rx="18" ry="11" fill="${c}" opacity="0.55" stroke="none"/><ellipse cx="${cx + dx}" cy="${y}" rx="18" ry="11" fill="${c}" opacity="0.55" stroke="none"/>`;
const smile = (x, y, w = 22) => `<path d="M${x - w} ${y} Q${x} ${y + w} ${x + w} ${y}" fill="none"/>`;
/** A thick coloured stroke with an outline (for tails, legs). */
const limb = (d, color, w = 26) =>
  `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 20}"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;

const animals = {
  cat: () => {
    const fur = '#F6A04D', light = '#FFE6C7', pink = '#FF9BAA';
    return `
${limb('M350 420 C450 420 470 320 410 290', fur)}
<ellipse cx="256" cy="400" rx="112" ry="78" fill="${fur}"/>
<ellipse cx="256" cy="415" rx="56" ry="48" fill="${light}" stroke="none"/>
<path d="M150 200 L168 82 L245 150 Z" fill="${fur}"/><path d="M362 200 L344 82 L267 150 Z" fill="${fur}"/>
<path d="M172 165 L180 115 L215 148 Z" fill="${pink}" stroke="none"/><path d="M340 165 L332 115 L297 148 Z" fill="${pink}" stroke="none"/>
<circle cx="256" cy="225" r="112" fill="${fur}"/>
<path d="M236 122 v26 M256 116 v32 M276 122 v26" stroke-width="8" fill="none"/>
<ellipse cx="256" cy="272" rx="52" ry="36" fill="${light}" stroke="none"/>
${eyes(215, 46)}${cheeks(258, 78)}
<path d="M243 254 h26 l-13 14 Z" fill="${pink}" stroke-width="6"/>
<path d="M256 268 q-12 18 -28 6 M256 268 q12 18 28 6" fill="none" stroke-width="7"/>
<path d="M200 262 l-58 -8 M200 276 l-56 10 M312 262 l58 -8 M312 276 l56 10" stroke-width="6" fill="none"/>
<ellipse cx="210" cy="470" rx="30" ry="18" fill="${fur}"/><ellipse cx="302" cy="470" rx="30" ry="18" fill="${fur}"/>`;
  },

  dog: () => {
    const fur = '#E2B07A', dark = '#8A5A3B', light = '#FFF3E2';
    return `
${limb('M355 410 C420 400 440 350 430 315', fur, 24)}
<ellipse cx="256" cy="405" rx="108" ry="76" fill="${fur}"/>
<ellipse cx="256" cy="418" rx="54" ry="46" fill="${light}" stroke="none"/>
<circle cx="256" cy="220" r="114" fill="${fur}"/>
<ellipse cx="290" cy="190" rx="42" ry="36" fill="${dark}" stroke="none" opacity="0.35"/>
<path d="M160 150 C110 150 100 250 125 290 C150 300 170 250 172 200 Z" fill="${dark}"/>
<path d="M352 150 C402 150 412 250 387 290 C362 300 342 250 340 200 Z" fill="${dark}"/>
<ellipse cx="256" cy="275" rx="64" ry="48" fill="${light}"/>
${eyes(205, 48)}${cheeks(262, 86)}
<ellipse cx="256" cy="250" rx="24" ry="17" fill="${INK}"/>
<ellipse cx="249" cy="245" rx="7" ry="4" fill="#fff" stroke="none"/>
<path d="M256 267 v12 M256 279 q-16 16 -30 2 M256 279 q16 16 30 2" fill="none" stroke-width="7"/>
<path d="M244 290 q12 34 24 0" fill="#FF7B8E" stroke-width="7"/>
<ellipse cx="210" cy="472" rx="30" ry="18" fill="${fur}"/><ellipse cx="302" cy="472" rx="30" ry="18" fill="${fur}"/>`;
  },

  cow: () => {
    const white = '#FFFFFF', spot = '#3D2C2E', pink = '#FFB3C1', horn = '#F5DFA8';
    return `
<path d="M178 110 C160 70 175 50 190 60 C200 80 205 100 205 118 Z" fill="${horn}"/>
<path d="M334 110 C352 70 337 50 322 60 C312 80 307 100 307 118 Z" fill="${horn}"/>
<ellipse cx="120" cy="170" rx="54" ry="26" transform="rotate(-18 120 170)" fill="${white}"/>
<ellipse cx="392" cy="170" rx="54" ry="26" transform="rotate(18 392 170)" fill="${white}"/>
<ellipse cx="122" cy="172" rx="30" ry="12" transform="rotate(-18 122 172)" fill="${pink}" stroke="none"/>
<ellipse cx="390" cy="172" rx="30" ry="12" transform="rotate(18 390 172)" fill="${pink}" stroke="none"/>
<path d="M150 180 C150 90 362 90 362 180 L350 300 C340 340 172 340 162 300 Z" fill="${white}"/>
<path d="M170 140 C190 120 230 130 222 165 C215 195 175 190 168 170 Z" fill="${spot}" stroke="none"/>
<path d="M300 120 C330 110 352 130 350 160 C335 168 305 150 300 120 Z" fill="${spot}" stroke="none"/>
<ellipse cx="256" cy="335" rx="104" ry="72" fill="${pink}"/>
<ellipse cx="214" cy="325" rx="9" ry="16" transform="rotate(-20 214 325)" fill="${INK}" stroke="none"/><ellipse cx="298" cy="325" rx="9" ry="16" transform="rotate(20 298 325)" fill="${INK}" stroke="none"/>
${smile(256, 372, 18)}
${eyes(225, 52, 256, 17)}
<path d="M240 95 q16 -26 32 0" fill="${spot}" stroke-width="8"/>`;
  },

  duck: () => {
    const yellow = '#FFD84D', beak = '#FF9A3C', wing = '#F5C431';
    return `
${limb('M230 440 v34 M300 440 v34', beak, 12)}
<path d="M206 478 h48 M276 478 h48" stroke="${INK}" stroke-width="26"/><path d="M206 478 h48 M276 478 h48" stroke="${beak}" stroke-width="12"/>
<path d="M120 340 C120 260 220 250 300 270 C380 260 430 250 440 220 C460 300 420 450 260 450 C160 450 120 400 120 340 Z" fill="${yellow}"/>
<path d="M230 330 C260 300 360 300 380 340 C350 390 270 395 230 330 Z" fill="${wing}"/>
<circle cx="200" cy="190" r="92" fill="${yellow}"/>
<path d="M118 205 C70 200 60 230 72 245 C95 255 130 245 150 232 Z" fill="${beak}"/>
<path d="M78 236 C100 238 128 232 146 224" fill="none" stroke-width="7"/>
${eye(185, 170, 16)}${eye(245, 175, 14)}
<ellipse cx="240" cy="220" rx="18" ry="11" fill="#FF8FA3" opacity="0.55" stroke="none"/>
<path d="M200 98 q-6 -30 18 -36 M210 100 q14 -26 34 -16" fill="none" stroke-width="8"/>`;
  },

  horse: () => {
    const fur = '#B9774A', mane = '#5B3A29', muzzle = '#F0C9A0';
    return `
<path d="M180 120 L170 40 L230 95 Z" fill="${fur}"/><path d="M332 120 L342 40 L282 95 Z" fill="${fur}"/>
<path d="M186 105 L182 70 L210 95 Z" fill="${muzzle}" stroke="none"/><path d="M326 105 L330 70 L302 95 Z" fill="${muzzle}" stroke="none"/>
<path d="M256 90 C150 90 150 230 175 330 L337 330 C362 230 362 90 256 90 Z" fill="${fur}"/>
<path d="M210 95 C220 60 290 60 302 95 C290 140 270 120 256 150 C240 120 222 140 210 95 Z" fill="${mane}"/>
<path d="M256 170 l-14 40 h28 Z" fill="#fff" stroke="none" opacity="0.9"/>
<ellipse cx="256" cy="355" rx="98" ry="80" fill="${muzzle}"/>
<ellipse cx="214" cy="335" rx="9" ry="16" transform="rotate(-20 214 335)" fill="${INK}" stroke="none"/><ellipse cx="298" cy="335" rx="9" ry="16" transform="rotate(20 298 335)" fill="${INK}" stroke="none"/>
${smile(256, 392, 18)}
${eyes(225, 60, 256, 17)}${cheeks(278, 78)}`;
  },

  elephant: () => {
    const grey = '#A9B4C8', ear = '#F7B9C6', tusk = '#FFF8E7';
    return `
<path d="M180 150 C60 90 30 230 70 300 C100 350 160 330 190 290 Z" fill="${grey}"/>
<path d="M332 150 C452 90 482 230 442 300 C412 350 352 330 322 290 Z" fill="${grey}"/>
<path d="M168 180 C95 145 75 240 98 285 C120 315 150 300 168 275 Z" fill="${ear}" stroke="none"/>
<path d="M344 180 C417 145 437 240 414 285 C392 315 362 300 344 275 Z" fill="${ear}" stroke="none"/>
<path d="M200 300 C185 330 190 350 205 352 C215 340 218 325 222 310 Z" fill="${tusk}"/>
<path d="M312 300 C327 330 322 350 307 352 C297 340 294 325 290 310 Z" fill="${tusk}"/>
<circle cx="256" cy="220" r="110" fill="${grey}"/>
<path d="M226 270 C220 340 230 400 270 440 C300 465 340 450 335 425 C330 410 312 415 300 418 C275 400 285 340 286 270 Z" fill="${grey}"/>
<path d="M218 262 L294 262 L290 300 L224 300 Z" fill="${grey}" stroke="none"/>
<path d="M236 330 q20 8 40 0 M240 370 q20 8 40 0" fill="none" stroke-width="6"/>
${eyes(215, 50, 256, 16)}${cheeks(258, 70)}`;
  },

  monkey: () => {
    const fur = '#9A6240', face = '#F3CFA6';
    return `
${limb('M350 420 C440 430 460 340 410 330 C385 330 385 360 405 362', fur, 20)}
<ellipse cx="256" cy="410" rx="100" ry="72" fill="${fur}"/>
<ellipse cx="256" cy="420" rx="52" ry="44" fill="${face}" stroke="none"/>
<circle cx="132" cy="215" r="46" fill="${fur}"/><circle cx="380" cy="215" r="46" fill="${fur}"/>
<circle cx="132" cy="215" r="26" fill="${face}" stroke="none"/><circle cx="380" cy="215" r="26" fill="${face}" stroke="none"/>
<circle cx="256" cy="210" r="112" fill="${fur}"/>
<path d="M256 168 C236 130 170 135 172 195 C150 230 170 300 256 312 C342 300 362 230 340 195 C342 135 276 130 256 168 Z" fill="${face}"/>
${eyes(200, 42, 256, 15)}${cheeks(250, 70)}
<ellipse cx="246" cy="242" rx="5" ry="7" fill="${INK}" stroke="none"/><ellipse cx="266" cy="242" rx="5" ry="7" fill="${INK}" stroke="none"/>
<path d="M216 262 Q256 300 296 262" fill="none"/>
<path d="M250 100 q8 -30 24 -20" fill="none" stroke-width="8"/>`;
  },

  rabbit: () => {
    const fur = '#F2EEF6', pink = '#FFADBE', shade = '#DCD3E6';
    return `
<ellipse cx="256" cy="410" rx="100" ry="72" fill="${fur}"/>
<circle cx="360" cy="430" r="26" fill="#fff"/>
<path d="M200 140 C170 40 190 10 215 20 C240 35 245 100 240 140 Z" fill="${fur}"/>
<path d="M312 140 C342 40 322 10 297 20 C272 35 267 100 272 140 Z" fill="${fur}"/>
<path d="M208 125 C192 60 200 40 212 44 C226 55 228 100 226 125 Z" fill="${pink}" stroke="none"/>
<path d="M304 125 C320 60 312 40 300 44 C286 55 284 100 286 125 Z" fill="${pink}" stroke="none"/>
<ellipse cx="256" cy="235" rx="112" ry="100" fill="${fur}"/>
<ellipse cx="256" cy="285" rx="46" ry="30" fill="#fff" stroke="none"/>
${eyes(222, 46, 256, 16)}${cheeks(268, 74)}
<path d="M244 262 h24 l-12 12 Z" fill="${pink}" stroke-width="6"/>
<path d="M256 274 v8 M256 282 q-12 12 -24 2 M256 282 q12 12 24 2" fill="none" stroke-width="7"/>
<rect x="244" y="290" width="24" height="22" rx="4" fill="#fff" stroke-width="6"/>
<path d="M256 290 v22" stroke-width="5"/>
<ellipse cx="212" cy="472" rx="30" ry="18" fill="${fur}"/><ellipse cx="300" cy="472" rx="30" ry="18" fill="${fur}"/>
<ellipse cx="256" cy="420" rx="50" ry="40" fill="${shade}" stroke="none" opacity="0.5"/>`;
  },

  frog: () => {
    const green = '#7BCB5A', belly = '#D8F2B6', dark = '#4E9A3A';
    return `
<path d="M120 420 C90 470 150 485 190 465 Z M392 420 C422 470 362 485 322 465 Z" fill="${green}"/>
<ellipse cx="256" cy="390" rx="130" ry="85" fill="${green}"/>
<ellipse cx="256" cy="405" rx="80" ry="60" fill="${belly}" stroke="none"/>
<ellipse cx="256" cy="255" rx="160" ry="105" fill="${green}"/>
<circle cx="180" cy="165" r="56" fill="${green}"/><circle cx="332" cy="165" r="56" fill="${green}"/>
<circle cx="180" cy="160" r="36" fill="#fff"/><circle cx="332" cy="160" r="36" fill="#fff"/>
${eye(184, 164, 18)}${eye(328, 164, 18)}
<path d="M160 270 Q256 350 352 270" fill="none" stroke-width="10"/>
${cheeks(275, 120)}
<circle cx="236" cy="236" r="5" fill="${INK}" stroke="none"/><circle cx="276" cy="236" r="5" fill="${INK}" stroke="none"/>
<circle cx="140" cy="230" r="10" fill="${dark}" stroke="none"/><circle cx="380" cy="225" r="12" fill="${dark}" stroke="none"/><circle cx="360" cy="300" r="8" fill="${dark}" stroke="none"/>
<ellipse cx="200" cy="470" rx="34" ry="16" fill="${green}"/><ellipse cx="312" cy="470" rx="34" ry="16" fill="${green}"/>`;
  },

  bird: () => {
    const blue = '#5DB7F0', belly = '#FFE7A8', wing = '#3B8FD1', beak = '#FFA63C', branch = '#9A6A43';
    return `
${limb('M60 440 C180 430 330 445 460 430', branch, 22)}
<path d="M210 395 v40 M262 398 v38" stroke="${INK}" stroke-width="20"/><path d="M210 395 v40 M262 398 v38" stroke="${beak}" stroke-width="8"/>
<path d="M360 300 L460 250 L455 300 L470 330 Z" fill="${wing}"/>
<ellipse cx="240" cy="290" rx="135" ry="120" fill="${blue}"/>
<ellipse cx="215" cy="330" rx="80" ry="70" fill="${belly}" stroke="none"/>
<path d="M270 280 C330 260 380 300 360 345 C320 365 280 345 270 280 Z" fill="${wing}"/>
<path d="M120 255 L70 275 L122 292 Z" fill="${beak}"/>
${eye(170, 240, 17)}
<ellipse cx="180" cy="285" rx="18" ry="11" fill="#FF8FA3" opacity="0.55" stroke="none"/>
<path d="M235 172 q-10 -40 20 -48 M250 172 q20 -30 45 -18" fill="none" stroke-width="9"/>`;
  },
};

for (const [name, draw] of Object.entries(animals)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<g stroke="${INK}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round">${draw()}
</g>
</svg>
`;
  writeFileSync(join(here, `${name}.svg`), svg);
}
console.log(`Wrote ${Object.keys(animals).length} SVGs`);
