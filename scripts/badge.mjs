// Draws Tony's badge: the original arch, colors and lettering, with loblolly pine for the trees.
// Run "npm run badge" after changing it. Writes the vector badge to brand/,
// the copy the site uses to src/assets/badge.png, and the browser-tab icon to public/.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { between, f, pine, r, reseed } from '../src/components/loblolly.js';

const [, ...letters] = JSON.parse(readFileSync(new URL('./lettering.json', import.meta.url)));
const ARCH = 'm150.34,5.13c-22.49,17.18-62.88,52.74-92.28,111.56-30.31,60.65-33.93,115.99-33.85,144.46,19.54,11.29,64.45,33.75,125.78,33.85,61.84.11,107.12-22.56,126.66-33.85.12-32.2-4.18-103.5-50.07-174.7-25.13-38.99-54.44-65.09-76.23-81.32Z';
const C = { sky: '#b8b69c', haze: '#989b7c', sage: '#5b5f3e', green: '#364203', pine: '#232b02', bark: '#4f331b', text: '#e2e9eb' };
const GROUND = 236;

const mature = () => pine({ feet: 96, crown: 0.42, spread: 29, trunk: 7, whorls: 12, size: 6.6, shape: 'mature', stubs: 3 });
const young = () => pine({ feet: 28, crown: 0.93, spread: 13.5, trunk: 2.6, whorls: 10, size: 4, shape: 'young' });

// x, height in badge units; the whole tree is scaled so proportions hold.
const place = (make, full, trees, leaf, wood = leaf) =>
  trees
    .map(([x, height, y = GROUND]) => {
      const t = make();
      const s = height / full;
      const flip = r() < 0.5 ? -1 : 1;
      return `<g transform="translate(${x} ${y}) scale(${f(s * 100 * flip) / 100} ${f(s * 100) / 100})"><path fill="${wood}" d="${t.bole}"/><path fill="none" stroke="${wood}" stroke-width="1.5" stroke-linecap="round" d="${t.limbs}"/><path fill="${leaf}" d="${t.leaf}"/></g>`;
    })
    .join('');

function badge() {
  reseed(309);
  const trees = [
    place(mature, 254, [[70, 122], [104, 146], [136, 150], [164, 164], [214, 140], [246, 104]], C.haze),
    place(mature, 254, [[86, 142], [122, 168], [196, 172], [232, 128], [50, 86]], C.sage),
    place(mature, 254, [[152, 206], [104, 124, 238], [212, 150, 238]], C.green, C.bark),
    place(young, 74, [[36, 40], [54, 50], [72, 44], [90, 34], [126, 32], [176, 34], [192, 42], [226, 40], [244, 52], [262, 42]], C.green),
    place(young, 74, [[30, 26], [44, 32], [64, 28], [80, 24], [100, 26], [116, 21], [136, 24], [164, 22], [182, 27], [204, 25], [218, 29], [236, 30], [254, 34], [270, 26]], C.pine),
  ].join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 1 261 297" role="img"><title>Tony DiPaolo, MD Licensed Forester since 1987</title><clipPath id="arch"><path d="${ARCH}"/></clipPath><g clip-path="url(#arch)"><path fill="${C.sky}" d="M0 0h300v300H0z"/>${trees}<path fill="${C.pine}" d="M0 ${GROUND - 3}h300v80H0z"/></g><path fill="none" stroke="${C.pine}" stroke-width="4.62" d="${ARCH}"/><g fill="${C.text}">${letters.map((d) => `<path d="${d}"/>`).join('')}</g></svg>`;
}

// Browser-tab icon: one tree in the arch, simple enough to read at 16 pixels.
function icon() {
  reseed(41);
  const t = pine({ feet: 88, crown: 0.52, spread: 40, trunk: 13, whorls: 8, size: 12, shape: 'mature' });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 2 296 296"><clipPath id="a"><path d="${ARCH}"/></clipPath><g clip-path="url(#a)"><path fill="${C.sky}" d="M0 0h300v300H0z"/><g transform="translate(150 246) scale(.88)"><path fill="${C.pine}" d="${t.bole}"/><path fill="none" stroke="${C.pine}" stroke-width="4" d="${t.limbs}"/><path fill="${C.pine}" d="${t.leaf}"/></g><path fill="${C.pine}" d="M0 244h300v60H0z"/></g><path fill="none" stroke="${C.pine}" stroke-width="12" d="${ARCH}"/></svg>`;
}

const file = (path) => fileURLToPath(new URL('../' + path, import.meta.url));
const render = (svg, width, to) => sharp(Buffer.from(svg), { density: 400 }).resize({ width }).png({ compressionLevel: 9 }).toFile(file(to));

writeFileSync(file('brand/badge.svg'), badge());
await render(badge(), 2400, 'brand/badge.png');
await render(badge(), 800, 'src/assets/badge.png');
writeFileSync(file('public/icon.svg'), icon());
await render(icon(), 180, 'public/icon.png');
