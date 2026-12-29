// Draws the four pine-stand pictures as flat silhouettes, in the style of Tony's badge.
// Seeded, so every build gives the same drawing.
const W = 320;
export const GROUND = 300;

function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}
const n = (v) => v.toFixed(1);

// Young pine: branches almost to the ground.
function youngPine(x, h, r) {
  const y = GROUND;
  const tiers = Math.max(3, Math.round(h / 13));
  const half = h * 0.24;
  const right = [];
  const left = [];
  for (let i = 0; i < tiers; i++) {
    const t = (i + 1) / tiers;
    const ty = y - h + t * h * 0.93;
    const w = half * (0.18 + 0.82 * t) * (0.8 + r() * 0.35);
    right.push([x + w, ty], [x + w * 0.42, ty - h * 0.02]);
    left.push([x - w * (0.85 + r() * 0.3), ty], [x - w * 0.42, ty - h * 0.02]);
  }
  const pts = [[x, y - h], ...right, ...left.reverse()];
  return `M${pts.map((p) => p.map(n).join(' ')).join('L')}Z` + trunk(x, h * 0.3, h * 0.035);
}

function trunk(x, h, w) {
  return `M${n(x - w / 2)} ${GROUND + 1}L${n(x - w * 0.28)} ${n(GROUND - h)}H${n(x + w * 0.28)}L${n(x + w / 2)} ${GROUND + 1}Z`;
}

// One flat-bottomed clump of needles.
function clump(cx, cy, w, h, r) {
  const steps = 9;
  const top = [];
  for (let i = 0; i <= steps; i++) {
    const a = Math.PI - (i / steps) * Math.PI;
    const j = i % 2 ? 1.12 : 0.86;
    top.push([cx + Math.cos(a) * w * (0.92 + r() * 0.14), cy - Math.sin(a) * h * j]);
  }
  const under = [];
  for (let i = steps - 1; i > 0; i--) {
    under.push([cx - w + (i / steps) * 2 * w, cy + (i % 2 ? h * 0.32 : h * 0.02)]);
  }
  return `M${[...top, ...under].map((p) => p.map(n).join(' ')).join('L')}Z`;
}

// Loblolly in the open: long bare trunk, loose crown at the top.
function tallPine(x, h, crown, r) {
  let d = trunk(x, h * 0.97, Math.max(3, h * 0.034));
  const levels = Math.round(6 + crown * 6);
  const spread = h * 0.135;
  for (let i = 0; i < levels; i++) {
    const t = i / (levels - 1);
    const cy = GROUND - h + h * 0.03 + t * h * crown;
    const reach = spread * (0.25 + Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.72) * 0.95);
    const side = i % 2 ? 1 : -1;
    const w = reach * (0.62 + r() * 0.25);
    d += clump(x + side * reach * 0.52, cy, w, h * 0.036, r);
    if (t > 0.12) {
      const cx2 = x - side * reach * (0.5 + r() * 0.35);
      d += clump(cx2, cy + h * 0.018, w * 0.72, h * 0.03, r);
      const bx = x - side * reach * 0.7;
      d += `M${n(x)} ${n(cy + h * 0.055)}L${n(bx)} ${n(cy + h * 0.015)}L${n(x)} ${n(cy + h * 0.066)}Z`;
    }
  }
  return d;
}

function row(count, r, jitter, offset = 0) {
  const gap = W / count;
  return Array.from({ length: count }, (_, i) => (i + 0.5) * gap + (r() - 0.5) * gap * jitter + offset);
}

export function stages() {
  const r = rng(1987);
  const layer = (tone, xs, draw) => ({ tone, d: xs.map(draw).join('') });

  const stump = (x, w, h) =>
    `M${n(x - w * 0.62)} ${GROUND + 1}L${n(x - w / 2)} ${n(GROUND - h)}L${n(x + w * 0.45)} ${n(GROUND - h - 2)}L${n(x + w * 0.62)} ${GROUND + 1}Z`;

  return [
    [
      layer('near', [38, 142, 236], (x, i) => stump(x, [17, 14, 19][i], [12, 9, 14][i])),
      layer('near', row(9, r, 0.3), (x) => youngPine(x, 13 + r() * 6, r)),
    ],
    [
      layer('far', row(15, r, 0.5), (x) => youngPine(x, 92 + r() * 24, r)),
      layer('near', row(13, r, 0.6), (x) => youngPine(x, 74 + r() * 26, r)),
      layer('near', row(11, r, 0.6), (x) => youngPine(x, 46 + r() * 26, r)),
    ],
    [
      layer('far', row(9, r, 0.5), (x) => tallPine(x, 178 + r() * 16, 0.42, r)),
      layer('near', row(7, r, 0.4), (x) => tallPine(x, 160 + r() * 22, 0.42, r)),
    ],
    [
      layer('far', row(4, r, 0.4, -14), (x) => tallPine(x, 238 + r() * 14, 0.36, r)),
      layer('near', row(3, r, 0.35, 10), (x) => tallPine(x, 264 + r() * 18, 0.38, r)),
      layer('near', [118], (x) => youngPine(x, 34, r)),
    ],
  ];
}
