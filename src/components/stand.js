// The four stages of a loblolly stand, each a pair of overlapping rows on one ground line.
import { between, f, pine, r, reseed, seedling, stump } from './loblolly.js';

export const WIDTH = 320;
export const HEIGHT = 290;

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
  reseed(1987);
  return [
    {
      defs: [...several('seedling', 3, (i) => seedling(4.2 + i * 0.7)), ...several('stump', 2, (i) => stump(6.5 + i * 1.5, 3.5))],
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
