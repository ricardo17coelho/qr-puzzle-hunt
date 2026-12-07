/* Puzzle geometry: cuts the 300x400 picture into N jigsaw pieces.
   Everything is seeded, so every phone sees the same pieces in the same order. */
import { STEPS } from "./hunt.config.js";

export const W = 300;
export const H = 400;
export const N = STEPS.length;

let seed = 20261205;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* party confetti inside the picture */
const COLORS = ["#ff5d73", "#2bb39a", "#ffb627", "#6a3aa8", "#ffffff", "#4d8ef0"];
export const confetti = Array.from({ length: 70 }, (_, i) => {
  const x = +(rnd() * W).toFixed(1), y = +(rnd() * H).toFixed(1), r = Math.round(rnd() * 360);
  return { x, y, r, dot: i % 3 === 0, color: COLORS[i % COLORS.length] };
});
export const LENSES = [[106, 62], [106, 96], [140, 79]];

/* about-square cells; wider rows on top when N doesn't divide evenly */
const ROWS = Math.max(1, Math.round(Math.sqrt((N * H) / W)));
const RC = Array.from({ length: ROWS }, (_, r) => Math.floor(N / ROWS) + (r < N % ROWS ? 1 : 0));
const ch = H / ROWS;
const cells = [];
RC.forEach((n, r) => { for (let c = 0; c < n; c++) cells.push({ r, c, w: W / n, h: ch, x: (c * W) / n, y: r * ch }); });
const m = Math.min(ch, W / Math.max(...RC));
export const MARGIN = 0.3 * m;

/* jigsaw edges: +1 bump, -1 hole, shared by neighbours; flat where rows of different widths meet */
const hz = [], vt = [];
for (let r = 0; r < ROWS; r++) {
  hz[r] = Array.from({ length: RC[r] }, () => (r > 0 && RC[r] === RC[r - 1] ? (rnd() < 0.5 ? 1 : -1) : 0));
  vt[r] = Array.from({ length: RC[r] + 1 }, (_, c) => (c === 0 || c === RC[r] ? 0 : rnd() < 0.5 ? 1 : -1));
}
const topTab = (r, c) => hz[r][c] || 0;
const botTab = (r, c) => (r + 1 < ROWS ? hz[r + 1][c] : 0) || 0;

function edge(x0, y0, x1, y1, t) {
  const L = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / L, dy = (y1 - y0) / L, nx = dy, ny = -dx;
  const P = (u, v) => `${(x0 + dx * u + nx * v).toFixed(2)} ${(y0 + dy * u + ny * v).toFixed(2)}`;
  if (!t) return `L${P(L, 0)}`;
  const c = L / 2, a = c - 0.17 * m, b = c + 0.17 * m, d = 0.24 * m * t;
  return `L${P(a, 0)} C${P(a + 0.1 * m, 0)} ${P(c - 0.3 * m, d)} ${P(c, d)} C${P(c + 0.3 * m, d)} ${P(b - 0.1 * m, 0)} ${P(b, 0)} L${P(L, 0)}`;
}
function piecePath({ r, c, x, y, w, h }) {
  return `M${x} ${y} ` + edge(x, y, x + w, y, -topTab(r, c)) + edge(x + w, y, x + w, y + h, vt[r][c + 1]) +
    edge(x + w, y + h, x, y + h, botTab(r, c)) + edge(x, y + h, x, y, -vt[r][c]) + "Z";
}

/* which cell each code gives: shuffled, pieces showing the camera always come last */
const cam = cells.map((_, i) => i).filter((i) => {
  const q = cells[i];
  return q.x < 160 && q.x + q.w > 86 && q.y < 116 && q.y + q.h > 42; // the camera plateau
});
const order = cells.map((_, i) => i).filter((i) => !cam.includes(i));
for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
order.push(...cam);
/* scattered: every piece lies in some other piece's place, turned */
const spots = [...order.keys()];
for (let i = spots.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [spots[i], spots[j]] = [spots[j], spots[i]]; }
const turns = order.map(() => Math.round((rnd() * 2 - 1) * 35 + (rnd() < 0.3 ? 180 : 0)));
const jit = order.map(() => [rnd() - 0.5, rnd() - 0.5]);

/* PIECES[k-1] = everything needed to draw piece k */
export const PIECES = order.map((cell, i) => {
  const q = cells[cell], z = cells[order[spots[i]]], mg = MARGIN;
  return {
    k: i + 1,
    d: piecePath(q),
    viewBox: `${q.x - mg} ${q.y - mg} ${q.w + 2 * mg} ${q.h + 2 * mg}`,
    w: q.w + 2 * mg,
    h: q.h + 2 * mg,
    home: [q.x - mg, q.y - mg],
    away: [z.x + (z.w - q.w) / 2 - mg + jit[i][0] * 0.25 * z.w, z.y - mg + jit[i][1] * 0.25 * z.h, turns[i]],
  };
});
