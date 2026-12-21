/* Pure motion helpers. No clocks, timers, DOM reads or hidden random state. */
(function (global) {
  'use strict';
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const linear = x => clamp(x);
  const easeInOutCubic = x => (x = clamp(x)) < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
  const easeOutCubic = x => 1 - (1 - clamp(x)) ** 3;
  const lerp = (a, b, p) => a + (b - a) * p;
  function segment(t, start, end, easing = linear) {
    if (end <= start) return t >= end ? 1 : 0;
    return easing(clamp((t - start) / (end - start)));
  }
  function cubic(a, b, c, d, p) {
    const u = 1 - clamp(p); p = clamp(p);
    return {
      x: u ** 3 * a.x + 3 * u ** 2 * p * b.x + 3 * u * p ** 2 * c.x + p ** 3 * d.x,
      y: u ** 3 * a.y + 3 * u ** 2 * p * b.y + 3 * u * p ** 2 * c.y + p ** 3 * d.y
    };
  }
  // Quadratic curve between two points; `bend` pushes the middle sideways (0 = straight line).
  function quad(a, b, bend, p) {
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
    const c = { x: mx - dy / len * bend, y: my + dx / len * bend }, u = 1 - clamp(p), q = clamp(p);
    const x = u * u * a.x + 2 * u * q * c.x + q * q * b.x, y = u * u * a.y + 2 * u * q * c.y + q * q * b.y;
    const tx = 2 * u * (c.x - a.x) + 2 * q * (b.x - c.x), ty = 2 * u * (c.y - a.y) + 2 * q * (b.y - c.y);
    return { x, y, angle: Math.atan2(ty, tx) * 180 / Math.PI, c };
  }
  function quadLength(a, b, bend, steps = 24) {
    let total = 0, last = quad(a, b, bend, 0);
    for (let i = 1; i <= steps; i++) { const q = quad(a, b, bend, i / steps); total += Math.hypot(q.x - last.x, q.y - last.y); last = q; }
    return total;
  }
  function contain(source, destination) {
    if (source.w <= 0 || source.h <= 0) throw new Error('Source must have positive dimensions');
    const scale = Math.min(destination.w / source.w, destination.h / source.h);
    return {
      scale,
      x: destination.x + (destination.w - source.w * scale) / 2 - source.x * scale,
      y: destination.y + (destination.h - source.h * scale) / 2 - source.y * scale
    };
  }
  function seeded(seed, index) {
    let x = ((seed | 0) ^ Math.imul((index | 0) + 1, 0x9e3779b1)) >>> 0;
    x ^= x >>> 16; x = Math.imul(x, 0x85ebca6b) >>> 0;
    x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35) >>> 0;
    return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
  }
  const easeOutQuint = x => 1 - (1 - clamp(x)) ** 5;
  const easeInOutQuart = x => (x = clamp(x)) < .5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2;
  // Damped spring from 0 to 1, evaluated analytically so any seek gives the same frame.
  // Overshoot stays small (~4%): use for emphasis only, never for quantities with limits.
  function spring(x, { damping = .72, frequency = 2.2 } = {}) {
    x = clamp(x); if (x >= 1) return 1;
    const w = 2 * Math.PI * frequency, d = Math.sqrt(1 - damping ** 2);
    return 1 - Math.exp(-damping * w * x) * (Math.cos(w * d * x) + damping / d * Math.sin(w * d * x));
  }
  // Text and objects enter by fading and rising a few pixels; nothing slides across the screen.
  function enter(t, start, length = .55, rise = 14) {
    const p = easeOutCubic(segment(t, start, start + length));
    return { opacity: p, y: (1 - p) * rise, p, style: `opacity:${p.toFixed(3)};transform:translateY(${((1 - p) * rise).toFixed(2)}px)` };
  }
  // i-th item of a group: start + i * gap.
  const stagger = (t, i, start, gap = .08, length = .5, easing = easeOutCubic) => segment(t, start + i * gap, start + i * gap + length, easing);
  // 0 → 1 → 0 bump, e.g. a highlight that pulses once when something arrives.
  const pulse = (t, at, length = .6) => Math.sin(Math.PI * segment(t, at, at + length));
  // Interpolated SVG viewBox: a camera that frames the part being explained.
  function camera(a, b, p) { return [a.x, a.y, a.w, a.h].map((v, i) => lerp(v, [b.x, b.y, b.w, b.h][i], p).toFixed(2)).join(' '); }
  // Characters typed at a constant rate; the frame depends only on t.
  const typed = (text, t, start, cps = 28) => text.slice(0, Math.max(0, Math.floor((t - start) * cps)));
  function escape(value) {
    return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  }
  function number(value, { locale = 'pt-BR', digits = 1 } = {}) {
    return new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(value);
  }
  global.LessonMotion = Object.freeze({ clamp, linear, easeInOutCubic, easeOutCubic, easeOutQuint, easeInOutQuart, spring, enter, stagger, pulse, camera, typed, lerp, segment, cubic, quad, quadLength, contain, seeded, escape, number });
})(window);
