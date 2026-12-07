/* A five-second confetti burst from both bottom corners. */
export function burst(canvas) {
  if (!canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d"), dpr = devicePixelRatio || 1, w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cols = ["#ff5d73", "#ffc93f", "#9a6ad8", "#2bb39a", "#fff6ee", "#4d8ef0"];
  const ps = Array.from({ length: 220 }, (_, i) => ({
    x: i % 2 ? w * 0.1 : w * 0.9, y: h * 0.75, vx: (i % 2 ? 1 : -1) * (3 + Math.random() * 9), vy: -Math.random() * 16 - 8,
    r: Math.random() * 6, s: Math.random() * 0.3 - 0.15, c: cols[i % cols.length], z: 6 + Math.random() * 7,
  }));
  const t0 = performance.now();
  const step = (now) => {
    ctx.clearRect(0, 0, w, h);
    for (const p of ps) {
      p.vy += 0.35; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.s;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.z / 2, -p.z / 4, p.z, p.z / 2); ctx.restore();
    }
    if (now - t0 < 5000) requestAnimationFrame(step); else ctx.clearRect(0, 0, w, h);
  };
  requestAnimationFrame(step);
}
