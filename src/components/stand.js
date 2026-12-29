// Loblolly pine (Pinus taeda) at four ages, drawn as silhouettes.
// Loblolly is the main timber species where Tony works: about 59% of the volume in
// Pocomoke State Forest (Maryland DNR inventory). Form follows the species: long needles
// held in tufts at the branch ends, a pyramidal crown when young, then a long straight
// trunk that sheds its lower limbs under an open, irregular, oval crown.
// Heights share one scale, 2.65 units to the foot. Trunks are drawn slightly heavy to stay visible.
// Seeded, so every build gives the same drawing.
const FOOT = 2.65;
export const WIDTH = 320;
export const HEIGHT = 290;

let seed = 1987;
const r = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const between = (a, b) => a + r() * (b - a);
const f = (v) => +v.toFixed(1);

// A tuft of needles: a ragged clump, flatter below than above.
function tuft(x, y, size) {
  const spikes = Math.round(9 + size * 0.7);
  let d = '';
  let px = 0;
  let py = 0;
  const start = r() * Math.PI;
  for (let i = 0; i < spikes * 2; i++) {
    const a = start + (i / (spikes * 2)) * Math.PI * 2 + between(-0.12, 0.12);
    const reach = (i % 2 ? between(0.66, 0.8) : between(0.92, 1.16)) * size;
    const nx = f(x + Math.cos(a) * reach * 1.12);
    const ny = f(y + Math.sin(a) * reach * (Math.sin(a) > 0 ? 0.62 : 0.9));
    d += i ? `l${f(nx - px)} ${f(ny - py)}` : `M${nx} ${ny}`;
    px = nx;
    py = ny;
  }
  return d + 'z';
}

const shapes = {
  // Pyramidal, green nearly to the ground.
  young: (t) => Math.pow(t, 0.75) * (1 - 0.3 * Math.pow(t, 7)),
  // Narrow oval, crowded by its neighbors.
  pole: (t) => Math.pow(Math.sin(Math.PI * (0.01 + t * 0.76)), 0.72),
  // Broad, open and rounded.
  mature: (t) => Math.pow(Math.sin(Math.PI * (0.01 + t * 0.74)), 0.72),
};

function pine({ feet, crown, spread, trunk, whorls, size, shape, stubs = 0 }) {
  const h = feet * FOOT;
  const half = (spread * FOOT) / 2;
  const top = trunk * 0.22;
  const lean = between(-0.012, 0.012) * h;
  const at = (y) => lean * Math.pow(y / h, 2);
  let leaf = '';
  let limbs = '';
  const bole = `M${f(-trunk * 0.68)} 1L${f(-trunk / 2)} ${f(-h * 0.03)}L${f(at(h * 0.6) - trunk * 0.36)} ${f(-h * 0.6)}L${f(lean - top / 2)} ${f(-h * 0.97)}H${f(lean + top / 2)}L${f(at(h * 0.6) + trunk * 0.36)} ${f(-h * 0.6)}L${f(trunk / 2)} ${f(-h * 0.03)}L${f(trunk * 0.68)} 1z`;

  leaf += tuft(lean, -h + size * 0.6, size * 0.7) + tuft(lean + between(-0.3, 0.3) * size, -h + size * 1.6, size * 0.95);
  for (let i = 0; i < whorls; i++) {
    const t = (i + 0.6) / whorls;
    for (const side of [-1, 1]) {
      if (shape !== 'young' && t > 0.3 && r() < 0.14) continue; // gaps where limbs have been lost
      const y = h * (1 - t * crown) + between(-0.4, 0.4) * ((h * crown) / whorls);
      const length = half * shapes[shape](t) * between(0.72, 1.12);
      const rise = length * (shape === 'young' ? 0.7 - t * 0.45 : 0.5 - t * 0.42) * between(0.75, 1.2);
      const x0 = at(y);
      const y0 = -(y - rise * 0.75);
      const x1 = x0 + side * length;
      const y1 = y0 - rise;
      limbs += `M${f(x0)} ${f(y0)}Q${f(x0 + side * length * 0.6)} ${f(y0 - rise * 0.3)} ${f(x1)} ${f(y1)}`;
      // Needles reach the trunk near the top and sit further out on the lower limbs.
      const inner = shape === 'young' ? 0.1 : Math.min(0.5, t * 0.75);
      const count = Math.max(1, Math.round(length / (size * 0.95)));
      for (let k = 0; k < count; k++) {
        const s = inner + ((1 - inner) * (k + 0.7)) / count;
        const lift = s * s * rise * 0.75 + s * rise * 0.25;
        leaf += tuft(x0 + side * length * s, y0 - lift - size * between(-0.1, 0.6), size * between(0.75, 1.15));
      }
    }
  }
  for (let i = 0; i < stubs; i++) {
    const y = h * (1 - crown) - (i + 0.4) * h * 0.035;
    const side = i % 2 ? 1 : -1;
    const length = between(3, 8);
    limbs += `M${f(at(y))} ${f(-y)}l${f(side * length)} ${f(-length * between(0.05, 0.3))}`;
  }
  return { bole, leaf, limbs };
}

// A planted seedling: a short stem with a few upright tufts of long needles.
function seedling(feet) {
  const h = feet * FOOT;
  let leaf = tuft(0, -h, 2.5);
  for (const [s, x] of [[0.72, -2.4], [0.62, 2.5], [0.4, -2.9], [0.32, 2.7]]) leaf += tuft(x, -h * s, 2.2);
  return { bole: `M-.5 1L-.3 ${f(-h)}H.3L.5 1z`, leaf, limbs: '' };
}

const stump = (w, h) => ({ bole: `M${-w * 0.62} 1L${-w / 2} ${-h}L${w * 0.46} ${-h - 0.8}L${w * 0.62} 1z`, leaf: '', limbs: '' });

function row(tone, prefix, variants, count, { jitter = 0.35, offset = 0, scale = [0.93, 1.05] } = {}) {
  const gap = WIDTH / count;
  return {
    tone,
    trees: Array.from({ length: count }, (_, i) => {
      const s = between(...scale);
      const flip = r() < 0.5 ? -1 : 1;
      return {
        id: `${prefix}${i % variants}`,
        transform: `translate(${f((i + 0.5) * gap + between(-0.5, 0.5) * gap * jitter + offset)} ${HEIGHT}) scale(${(s * flip).toFixed(2)} ${s.toFixed(2)})`,
      };
    }),
  };
}

const several = (prefix, n, make) => Array.from({ length: n }, (_, i) => ({ id: prefix + i, ...make(i) }));

export function stages() {
  return [
    {
      defs: [...several('seedling', 3, (i) => seedling(3.4 + i * 0.7)), ...several('stump', 2, (i) => stump(6.5 + i * 1.5, 3.5))],
      rows: [
        row('near', 'stump', 2, 5, { jitter: 0.8, scale: [0.9, 1.15] }),
        row('near', 'seedling', 3, 13, { jitter: 0.25 }),
      ],
    },
    {
      defs: several('young', 3, () => pine({ feet: between(26, 30), crown: 0.93, spread: 12.5, trunk: 2.4, whorls: 11, size: 3.7, shape: 'young' })),
      rows: [
        row('far', 'young', 3, 13, { offset: 10, scale: [1.06, 1.2] }),
        row('near', 'young', 3, 13),
      ],
    },
    {
      defs: several('pole', 3, () => pine({ feet: between(50, 54), crown: 0.44, spread: 13, trunk: 3.2, whorls: 10, size: 4.3, shape: 'pole', stubs: 7 })),
      rows: [
        row('far', 'pole', 3, 11, { offset: 13, scale: [1.0, 1.1] }),
        row('near', 'pole', 3, 11),
      ],
    },
    {
      defs: several('mature', 3, () => pine({ feet: between(94, 98), crown: 0.4, spread: 27, trunk: 6, whorls: 13, size: 5.8, shape: 'mature', stubs: 3 })),
      rows: [
        row('far', 'mature', 3, 4, { offset: 34, scale: [0.86, 0.94] }),
        row('near', 'mature', 3, 4, { offset: 2, scale: [0.97, 1.03], jitter: 0.3 }),
      ],
    },
  ];
}
