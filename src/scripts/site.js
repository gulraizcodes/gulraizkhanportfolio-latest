// Client runtime for the portfolio. Ported from the Claude Design prototype's
// logic class: every canvas/animation routine is kept as in the design so the
// motion matches; React state is replaced by `state` + a tiny DOM binder.
import Lenis from 'lenis';
import { initialState, renderVals, resolve } from './vals.js';

// Design "tweak" props, frozen at the values the design shipped with.
const PROPS = { asciiIntensity: 0.68, textZoneDim: 0.85, asciiHover: true, asciiAnimate: false };
export const MOBILE_BREAKPOINT = 900; // px; below this the 390px mobile design is used

const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------------------------------------------------------------------------
// State + binder
// ---------------------------------------------------------------------------
const state = initialState();
const timers = {};
const bindings = [];

const splitDecls = (css) => { const out = []; let depth = 0, start = 0; for (let i = 0; i < css.length; i++) { const c = css[i]; if (c === '(') depth++; else if (c === ')') depth = Math.max(0, depth - 1); else if (c === ';' && depth === 0) { out.push(css.slice(start, i)); start = i + 1; } } out.push(css.slice(start)); return out.map((d) => d.trim()).filter(Boolean); };
const tpl = (s, v) => s.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, p) => { const r = resolve(v, p); return r == null ? '' : String(r); });

function collectBindings(root) {
  root.querySelectorAll('[data-bs]').forEach((el) => {
    splitDecls(el.dataset.bs).forEach((d) => { if (!d.includes('{{')) return; const i = d.indexOf(':'); bindings.push({ el, kind: 'style', prop: d.slice(0, i).trim(), t: d.slice(i + 1).trim(), prev: null }); });
  });
  root.querySelectorAll('[data-bt]').forEach((el) => bindings.push({ el, kind: 'text', t: '{{ ' + el.dataset.bt + ' }}', prev: el.textContent }));
  root.querySelectorAll('[data-bc]').forEach((el) => bindings.push({ el, kind: 'class', t: el.dataset.bc, prev: null }));
  const v = renderVals(state, act);
  bindings.forEach((b) => { if (b.kind !== 'text') b.prev = tpl(b.t, v); });
  root.querySelectorAll('[data-on]').forEach((el) => {
    el.dataset.on.split('|').forEach((pair) => {
      const [ev, path] = pair.split(':');
      el.addEventListener(ev, (e) => { const fn = resolve(renderVals(state, act), path); if (typeof fn === 'function') fn(e); });
    });
  });
}

function render() {
  const v = renderVals(state, act);
  for (const b of bindings) {
    const next = tpl(b.t, v);
    if (next === b.prev) continue;
    b.prev = next;
    if (b.kind === 'style') b.el.style.setProperty(b.prop, next);
    else if (b.kind === 'text') b.el.textContent = next;
    else {
      // keep generated pseudo-state classes, swap the bound part
      const keep = [...b.el.classList].filter((c) => /^dc-[0-9a-z]+$/.test(c));
      b.el.className = [next, ...keep].join(' ');
    }
  }
}

const setState = (patch) => { Object.assign(state, patch); render(); };

const act = {
  setState,
  clearWordTimer: () => clearTimeout(timers.w),
  wordTimer: (fn, ms) => { timers.w = setTimeout(fn, ms); },
  scramble,
  speak: () => {
    try {
      const u = new SpeechSynthesisUtterance('Gul raiz'); u.rate = 0.8; u.onend = () => setState({ speaking: false });
      speechSynthesis.cancel(); speechSynthesis.speak(u); setState({ spoke: true, speaking: true });
      clearTimeout(timers.sp); timers.sp = setTimeout(() => setState({ speaking: false }), 2500);
    } catch (e) { /* speech synthesis unavailable */ }
  },
  tapTestimonial: () => { clearTimeout(timers.tq); setState({ tqH: true }); timers.tq = setTimeout(() => setState({ tqH: false }), 2600); },
};

// ---------------------------------------------------------------------------
// Nav: corner pills join into one rail on scroll (desktop)
// ---------------------------------------------------------------------------
function startNavJoin() {
  document.querySelectorAll('[data-nav-shell]').forEach((shell) => {
    const bar = shell.querySelector('[data-nav-bar]'), L = shell.querySelector('[data-nav-logo]'), N = shell.querySelector('[data-nav-links]'), C = shell.querySelector('[data-nav-cta]'), B = shell.querySelector('[data-nav-book]');
    const host = shell.parentElement; let joined = null;
    const place = (j) => {
      const cw = shell.offsetWidth, wl = L.offsetWidth, wn = N.offsetWidth, wc = C.offsetWidth, g = 6, W = wl + wn + wc + g * 2, x0 = (cw - W) / 2;
      L.style.transform = 'translateX(' + (j ? x0 - 40 : 0) + 'px)';
      N.style.transform = j ? 'translateX(' + (x0 + wl + g - cw / 2) + 'px)' : 'translateX(-50%)';
      C.style.transform = 'translateX(' + (j ? x0 + W - (cw - 40) : 0) + 'px)';
      if (B) B.style.opacity = j ? '0' : '1';
    };
    const ro = new ResizeObserver(() => { if (joined) place(true); }); [shell, L, N, C].forEach((el) => ro.observe(el));
    const tick = () => {
      if (!shell.isConnected) return;
      const r = shell.getBoundingClientRect(), z = r.width / (shell.offsetWidth || 1), past = -r.top / z;
      const max = Math.max(0, host.offsetHeight - shell.offsetHeight - 40);
      bar.style.transform = 'translateY(' + Math.max(0, Math.min(past, max)) + 'px)';
      const j = past > 24; if (j !== joined) { joined = j; place(j); }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

// ---------------------------------------------------------------------------
// Nav mark (spinning ASCII logo) + optional tickers
// ---------------------------------------------------------------------------
function startNav() {
  const marks = [...document.querySelectorAll('canvas[data-nav-mark]')];
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const M = marks.map((cv) => { const W = cv.width; cv.width = W * dpr; cv.height = W * dpr; const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return { cv, W, ctx, hov: 0, tg: 0 }; });
  M.forEach((m) => { const host = m.cv.closest('a') || m.cv; host.addEventListener('mouseenter', () => (m.tg = 1)); host.addEventListener('mouseleave', () => (m.tg = 0)); });
  const chars = ['|', '/', '-', '\\'];
  const drawMark = (m, t) => {
    const { ctx, W } = m, N = 9, c = W / N; ctx.clearRect(0, 0, W, W); ctx.font = '700 ' + (c * 1.25).toFixed(1) + "px 'Geist Mono', monospace"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    m.hov += (m.tg - m.hov) * 0.12; const sp = 0.6 + m.hov * 2.4;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const u = (i + 0.5) / N * 2 - 1, v = (j + 0.5) / N * 2 - 1, r = Math.hypot(u, v); if (r > 1.05) continue;
      const a = Math.atan2(v, u) + r * 3.2 - t * sp, q = ((Math.round(a / (Math.PI / 4)) % 4) + 4) % 4;
      const lit = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(r * 6 - t * 2 * sp));
      ctx.fillStyle = m.hov > 0.05 && r < 0.45 ? 'rgba(213,247,138,' + (0.5 + 0.5 * m.hov) + ')' : 'rgba(244,243,237,' + (lit * (1 - r * 0.45)).toFixed(2) + ')';
      ctx.fillText(chars[q], (i + 0.5) * c, (j + 0.5) * c);
    }
  };
  let acc = 0, last = performance.now(); const t0 = performance.now();
  const tickF = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; acc += dt;
    if (acc > 0.06) { acc = 0; const t = (now - t0) / 1000; M.forEach((m) => drawMark(m, t)); }
    requestAnimationFrame(tickF);
  };
  requestAnimationFrame(tickF);
}

// ---------------------------------------------------------------------------
// ASCII seams between differently coloured sections
// ---------------------------------------------------------------------------
function startSeams() {
  const mix = (p, q, k) => 'rgb(' + p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',') + ')';
  document.querySelectorAll('canvas[data-name="Seam"]').forEach((cv, si) => {
    const S = si * 7.31 + 1;
    const A = cv.dataset.from.split(',').map(Number), B = cv.dataset.to.split(',').map(Number);
    const cA = 'rgb(' + A.join(',') + ')', cB = 'rgb(' + B.join(',') + ')', gA = mix(A, B, 0.09), gAe = mix(A, B, 0.25), gBe = mix(B, A, 0.06), gB = mix(B, A, 0.12);
    const ctx = cv.getContext('2d'), CW = 3, RH = 3; let W = 0, H = 0, cols = 0, rows = 0, vis = true, mx = -999, my = -999;
    const size = () => { const r = cv.getBoundingClientRect(), d = 4; W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); ctx.imageSmoothingEnabled = false; cols = Math.ceil(W / CW); rows = Math.ceil(H / RH); };
    size(); new ResizeObserver(size).observe(cv);
    new IntersectionObserver((es) => { vis = es[0].isIntersecting; }).observe(cv);
    const host = cv.parentElement;
    host.addEventListener('mousemove', (ev) => { const r = cv.getBoundingClientRect(); mx = (ev.clientX - r.left) * W / r.width; my = (ev.clientY - r.top) * H / r.height; });
    host.addEventListener('mouseleave', () => { mx = my = -999; });
    const draw = (now) => {
      const t = now / 1000; ctx.fillStyle = cB; ctx.fillRect(0, 0, W, H); ctx.font = "500 3.75px 'Geist Mono', monospace"; ctx.textBaseline = 'middle';
      for (let r = 0; r < rows; r++) {
        const off = Math.floor(t * (1.5 + hash(r + S, 3) * 3)) + r * 37 + Math.floor(S * 53), y = r * RH, ty = (r + 0.5) / rows;
        for (let c = 0; c < cols; c++) {
          const x = c * CW, n = Math.sin(c * 0.05 + t * 0.35 + S * 2.1) * 0.13 + Math.sin(c * 0.17 - t * 0.6 + 1.7 + S * 3.7) * 0.07 + Math.sin(c * 0.011 + 0.4 + S) * 0.1;
          let v = ty + n + (hash(c + S * 97, r + S * 31) - 0.5) * 0.3;
          const dx = x - mx, dy = y - my, dd = dx * dx + dy * dy; if (dd < 8100) v += (hash(c + Math.floor(t * 8), r) - 0.5) * 0.5 * (1 - dd / 8100);
          const ch = ' .:-=+*#'[Math.max(1, Math.min(7, Math.round((1 - v) * 7 + (hash(c + off, r + S) - 0.5) * 3)))]; const fl = hash(c + Math.floor(t * 3) * 13 + S * 41, r * 7 + S);
          if (v < 0.4) { ctx.fillStyle = cA; ctx.fillRect(x, y, CW, RH); const fa = Math.min(1, ty / 0.45); if (fl < 0.35 * fa) { ctx.globalAlpha = fa * fa; ctx.fillStyle = gA; ctx.fillRect(x + 1, y + 1, 1, 1); ctx.globalAlpha = 1; } }
          else if (v < 0.6) { const k = hash(c * 3 + S * 17, r * 5 + Math.floor(t * 2)); if (k < 0.42) { ctx.fillStyle = cA; ctx.fillRect(x, y, CW, RH); ctx.fillStyle = gAe; if (fl < 0.5) ctx.fillRect(x + 1, y + 1, 1, 1); } else if (k < 0.43) { ctx.fillStyle = gBe; ctx.fillRect(x, y, CW, RH); } else if (fl < 0.3) { ctx.fillStyle = gB; ctx.fillRect(x + 1, y + 1, 1, 1); } }
          else { const p = Math.pow(Math.max(0, 1 - (v - 0.6) / 0.4), 2) * 0.1; if (fl < p && ch !== ' ') { ctx.fillStyle = gB; ctx.fillRect(x + 1, y + 1, 1, 1); } }
        }
      }
    };
    let last = 0; const loop = (now) => { requestAnimationFrame(loop); if (!vis || now - last < 70) return; last = now; draw(now); }; requestAnimationFrame(loop);
  });
}

// ---------------------------------------------------------------------------
// Hero ASCII field (desktop): clouds, dot grid and dome, cursor-reactive
// ---------------------------------------------------------------------------
const hero = { cv: null, m: { x: -9999, y: -9999, s: 0, target: 0 }, raf: null, ascii: null };

function buildAscii() {
  const W = 1468.8, H = 737.084, sx = W / 2009, sy = H / 1007;
  const cw = 6.45, ch = 11.75, cols = Math.ceil(W / cw), rows = Math.ceil(H / ch);
  const clouds = [
    { yb: 160, x0: 150, x1: 560, b: [[300, 150, 40], [390, 112, 55], [470, 80, 52], [520, 72, 30]] },
    { yb: 158, x0: 660, x1: 1075, b: [[760, 140, 30], [830, 112, 45], [905, 92, 50], [975, 102, 40], [1040, 112, 25]] },
    { yb: 300, x0: 1105, x1: 1690, b: [[1180, 285, 30], [1260, 240, 50], [1340, 182, 70], [1440, 152, 65], [1530, 176, 45], [1600, 190, 40], [1650, 192, 30]] },
    { yb: 310, x0: 225, x1: 380, b: [[262, 296, 25], [320, 272, 35], [355, 262, 25]] },
    { yb: 292, x0: 545, x1: 745, b: [[592, 280, 25], [650, 258, 35], [705, 250, 30], [735, 256, 15]] },
    { yb: 390, x0: 285, x1: 580, b: [[330, 375, 30], [400, 352, 45], [470, 346, 40], [540, 366, 30], [570, 372, 15]] },
    { yb: 465, x0: 1500, x1: 1790, b: [[1560, 455, 30], [1640, 426, 45], [1720, 400, 45], [1770, 410, 25]] },
  ].map((c) => ({ yb: c.yb * sy, x0: c.x0 * sx, x1: c.x1 * sx, b: c.b.map(([x, y, r]) => [x * sx, y * sy, r * sx]) }));
  hero.ascii = { W, H, cw, ch, cols, rows, clouds };
}

function cloudCell(c, px, py, drift) {
  const x = px - drift;
  if (x < c.x0 - 20 || x > c.x1 + 20) return null;
  let f = -1e9;
  for (const [bx, by, r] of c.b) f = Math.max(f, r - Math.hypot(x - bx, py - by));
  const inside = f > 0 && py <= c.yb;
  if (Math.abs(py - c.yb) < 4.5 && x > c.x0 && x < c.x1) return { k: 'base' };
  if (py <= c.yb + 2 && Math.abs(f) < 4.2) return { k: 'edge' };
  if (inside && py > c.yb - 34 && py < c.yb - 8 && f > 7) return { k: 'shade' };
  if (inside) return { k: 'void' };
  return null;
}

function drawField(cv, t, m, L) {
  const { W, H, cw, ch, cols, rows, clouds } = hero.ascii;
  const anim = PROPS.asciiAnimate;
  const ms = m ? m.s : 0, R = 150;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  const ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = 'rgb(249,249,246)'; ctx.fillRect(0, 0, W, H);
  ctx.font = "500 9.2px 'Geist Mono', ui-monospace, monospace";
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const ramp = ['.', '.', ':', '-', '+', '+', '*', '#', '#'];
  const cx = W * 0.498, rx = W * 0.40, ry = H * 0.58;
  const drift = anim ? (t * 6) % 40 : 0, tw = anim ? t * 0.6 : 0, pulse = t * 3;
  const HL = [61, 67, 255];
  const mix = (c, k) => 'rgba(' + Math.round(c[0] + (HL[0] - c[0]) * k) + ',' + Math.round(c[1] + (HL[1] - c[1]) * k) + ',' + Math.round(c[2] + (HL[2] - c[2]) * k) + ',';
  // text-safe zone behind the hero headline/copy block; glyphs fade out with a soft feather
  const Z = { x0: 54, y0: 122, x1: 846, y1: 512, f: 70, k: PROPS.textZoneDim };
  const sstep = (v) => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
  const zoneDim = (x, y) => { const dx = Math.max(Z.x0 - x, 0, x - Z.x1), dy = Math.max(Z.y0 - y, 0, y - Z.y1); return 1 - Z.k * (1 - sstep(Math.hypot(dx, dy) / Z.f)); };
  let curDim = 1;
  const fillText = (s, x, y) => { if (curDim < 0.999) { const ga = ctx.globalAlpha; ctx.globalAlpha = ga * curDim; ctx.fillText(s, x, y); ctx.globalAlpha = ga; } else ctx.fillText(s, x, y); };
  for (let j = 0; j < rows; j++) {
    const py0 = j * ch + ch * 0.5;
    for (let i = 0; i < cols; i++) {
      const px0 = i * cw + cw * 0.5, h = hash(i, j);
      curDim = zoneDim(px0, py0);
      let inf = 0, px = px0, py = py0, dist = 1e9;
      if (ms > 0) {
        const dx = px0 - m.x, dy = py0 - m.y; dist = Math.hypot(dx, dy);
        if (dist < R) { const q = 1 - dist / R; inf = q * q * ms; const push = inf * 7 / (dist || 1); px += dx * push; py += dy * push; }
      }
      const lift = inf > 0 ? inf * (0.85 + 0.15 * Math.sin(pulse - dist * 0.08)) : 0;
      if (lift > 0) curDim = curDim + (1 - curDim) * lift * 0.35;
      let cell = null;
      for (const c of clouds) { cell = cloudCell(c, px0, py0, drift); if (cell) break; }
      if (cell) {
        if (cell.k === 'void') { if (lift > 0.25 && h < lift) { ctx.fillStyle = mix(HL, 1) + (lift * 0.7) + ')'; fillText('.', px, py); } continue; }
        const keep = cell.k === 'shade' ? (j % 2 === 0 ? 0.85 : 0) : cell.k === 'base' ? 0.75 : 0.82;
        if (h > keep + lift * 0.3) continue;
        const chs = cell.k === 'shade' ? ['+', '#', '+', '*'] : cell.k === 'base' ? ['.', '.', ':', "'"] : ['.', ':', "'", '+', '.', '*'];
        const base = (cell.k === 'base' ? 0.7 : 0.9) * L;
        ctx.fillStyle = mix([72, 56, 170], lift) + Math.min(1, base + lift * 0.8) + ')';
        fillText(chs[Math.floor(hash(j, i) * chs.length)], px, py);
        continue;
      }
      const dx = (px0 - cx) / rx, dy = (H - py0) / ry;
      const d = 1 - Math.sqrt(dx * dx * 0.8 + dy * dy);
      let dd = 0;
      if (d > 0) dd = Math.max(0, Math.min(1, Math.pow(d, 0.8) * 1.45 + (h - 0.5) * 0.16 + (anim ? Math.sin(tw + i * 0.35 + j * 0.6) * 0.05 : 0)));
      const e = Math.min(1, dd + lift * 0.75);
      if (e > 0.02 && h < 0.4 + e * 1.6) {
        const k = Math.min(ramp.length - 1, Math.floor(e * ramp.length));
        const c = [200 - 158 * dd, 195 - 145 * dd, 252 - 4 * dd];
        const a0 = (0.45 + 0.55 * dd) * L;
        ctx.fillStyle = mix(c, lift) + Math.min(1, a0 + lift * 0.85) + ')';
        fillText(ramp[k], px, py);
        continue;
      }
      const ex = px0 / W, ey = py0 / H;
      if (ex > 0.075 && ex < 0.89 && ey < 0.985) { ctx.fillStyle = 'rgba(140,140,200,' + (0.3 * L) + ')'; fillText('.', px, py); }
    }
  }
}

const drawHero = (t) => { if (hero.ascii && hero.cv) drawField(hero.cv, t, PROPS.asciiHover ? hero.m : null, PROPS.asciiIntensity); };

function kick(force) {
  if (force) drawHero(performance.now() / 1000);
  if (hero.raf) return;
  let last = 0;
  const tick = (t) => {
    let active = PROPS.asciiAnimate;
    const m = hero.m; m.s += (m.target - m.s) * 0.12; if (Math.abs(m.target - m.s) < 0.01) m.s = m.target; if (m.s !== m.target || m.target > 0) active = true;
    if (t - last > 33) { drawHero(t / 1000); last = t; }
    if (active) hero.raf = requestAnimationFrame(tick); else { hero.raf = null; drawHero(t / 1000); }
  };
  hero.raf = requestAnimationFrame(tick);
}

function startHero() {
  const cv = document.querySelector('canvas[data-name="Hero ASCII background"]'); if (!cv) return;
  hero.cv = cv;
  const host = cv.parentElement, m = hero.m;
  host.addEventListener('mousemove', (e) => { const r = cv.getBoundingClientRect(); const k = hero.ascii.W / r.width; m.x = (e.clientX - r.left) * k; m.y = (e.clientY - r.top) * k; m.target = 1; kick(); });
  host.addEventListener('mouseleave', () => { m.target = 0; kick(); });
  kick(true);
}

// ---------------------------------------------------------------------------
// Mobile hero dome
// ---------------------------------------------------------------------------
function startMobileDome() {
  document.querySelectorAll('canvas[data-name="Mobile hero ASCII"]').forEach((cv) => {
    const W = 390, H = 260, d = Math.min(2, window.devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; const ctx = cv.getContext('2d'); ctx.setTransform(d, 0, 0, d, 0, 0);
    const cw = 6.45, ch = 11.75, cols = Math.ceil(W / cw), rows = Math.ceil(H / ch), R = ' ..:-=+*##';
    let vis = true; new IntersectionObserver((es) => { vis = es[0].isIntersecting; }).observe(cv);
    const draw = (t) => {
      ctx.fillStyle = 'rgb(249,249,246)'; ctx.fillRect(0, 0, W, H); ctx.font = "500 9.2px 'Geist Mono', monospace"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const x = i * cw + cw / 2, y = j * ch + ch / 2, u = (x - W * 0.55) / (W * 0.8), v = (y - H * 1.15) / (H * 1.05), q = 1 - (u * u + v * v); if (q <= 0) continue;
        const n = q + (hash(i, j) - 0.5) * 0.25 + Math.sin(i * 0.3 + t * 0.8) * 0.04; const k = Math.max(0, Math.min(R.length - 1, Math.floor(n * R.length * 1.25))); const c = R[k]; if (c === ' ') continue;
        ctx.fillStyle = 'rgba(61,67,255,' + (0.12 + Math.min(1, n) * 0.55).toFixed(2) + ')'; ctx.fillText(c, x, y);
      }
    };
    let last = 0; const loop = (now) => { requestAnimationFrame(loop); if (!vis || now - last < 120) return; last = now; draw(now / 1000); }; requestAnimationFrame(loop);
  });
}

// ---------------------------------------------------------------------------
// About: building drawn as ASCII (87x63 density grid, 0-9)
// ---------------------------------------------------------------------------
const BUILDING_RLE = '_7t_1344431_22_1222345655656431_1w_22334335566655555543212_1l_1110222233322222112222122333332211_99_14641_15_13234433_v_243079861_11_2345566544431001_n_1331007999861_t_122222333322201221220121_k_2410100799998873_o_1111222221_11_251121079999878973_1x_24112116889845876862_1v_24213117999911578778731_1s_243131079999111147877973_1r_25323107999921111246999973_1p_2532300799992332221237998974_1n_24323116989811134222223898885_1m_25323116999911112432222148994_1m_25323116999911234532231111895_1m_24323117999932321245642221995_1k_143432211688891_4_110146211784_1k_143432211699991_9_3521794_1k_153432111799991_a_531894_1k_153531111799991_a_172894_1k_15343211168588_b_162895_1k_143521111511892_a_161894_1h_333355998511611991_8_11421795_1h_621113899911511991_7_115411895_1h_6211138999115119911110011342211895_1h_6211138999116119912332233132221795_1h_62212389981151199111_4_1132321795_1h_623123899911511991_6_1133222895_1h_6222339999105119911_5_1143321895_1h_622222898810511991_7_14322189533586_1a_24622232787810411881_7_13332188621398_1a_446222337888115118911_5_114332189621399_1a_63722223776624756993211110114432189521399_1a_63722233655521111899875111114432289521398_1a_52621233544211111787787111114332189521398_19_264622223533211121899998111214332178522399_16_33644443556787632122199999811221333217853239903_14_51611255322499999222189998857754423226753239814_14_4363452111127888922217788781587776653565312772457643_x_4343211111111268888211178886611479999998864127711168982_w_412200132222226765647877655551223599999999964652225566511_r_13341221224223223655211247887544111112577667767675122445524572_n_122421121222422322265421112157677754212226877788778763234344225332_l_23222222223233232224322112212434456776222389999999999876523332224332212101_d_222223322333444344455555454567667778999998999999999999999887767655544433222222221211_3_111222222222343444456665555576668778888888998988878877777666655554444333222222111_a_10011112223323344555455676666767666777776787657765666665544443332222211101_g_1111112222122233223344434454444455544556544554343433332222222211101001_j_101100111121222222333232433333434343443233332222222221111101001_y_1_3_1111111111122322222221222112221111112011_1h_10010110010111111101111_5_1_1t_1_4_1_4_11_8c_';

function startBuilding(cv) {
  const g = BUILDING_RLE.replace(/_([0-9a-z]+)_/g, (_, n) => '0'.repeat(parseInt(n, 36)));
  const cols = 87, rows = 63, cw = 5.2, ch = 8.6, W = 455.986, H = 543.7;
  const ramp = ['', '.', '.', ':', '-', '+', '+', '*', '#', '#'];
  const m = { x: -9999, y: -9999, s: 0, target: 0 }; let raf = null;
  const host = cv.parentElement;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const K = (cv.offsetWidth || W) / W;
  cv.width = Math.round(W * K * dpr); cv.height = Math.round(H * K * dpr);
  const ctx = cv.getContext('2d');
  const draw = (t) => {
    const ms = PROPS.asciiHover ? m.s : 0, R = 110, pulse = t * 3;
    ctx.setTransform(dpr * K, 0, 0, dpr * K, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.font = "500 7.4px 'Geist Mono', ui-monospace, monospace";
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const L = +g[j * cols + i];
      const px0 = i * cw + cw / 2, py0 = j * ch + ch / 2;
      let px = px0, py = py0, lift = 0;
      if (ms > 0) {
        const dx = px0 - m.x, dy = py0 - m.y, dist = Math.hypot(dx, dy);
        if (dist < R) { const q = 1 - dist / R, inf = q * q * ms; const push = inf * 6 / (dist || 1); px += dx * push; py += dy * push; lift = inf * (0.85 + 0.15 * Math.sin(pulse - dist * 0.09)); }
      }
      if (!L) { if (lift > 0.3 && hash(i, j) < lift * 0.6) { ctx.fillStyle = 'rgba(213,247,138,' + lift * 0.6 + ')'; ctx.fillText('.', px, py); } continue; }
      const Le = Math.min(9, L + Math.round(lift * 3));
      const a = Math.min(1, 0.1 + 0.055 * L + lift * 0.7);
      const r = Math.round(255 + (213 - 255) * lift), gg = Math.round(255 + (247 - 255) * lift), b = Math.round(255 + (138 - 255) * lift);
      ctx.fillStyle = 'rgba(' + r + ',' + gg + ',' + b + ',' + a + ')';
      ctx.fillText(ramp[Le][0] ? (hash(j, i) < 0.15 && Le > 4 ? '*' : ramp[Le]) : '.', px, py);
    }
  };
  const loop = () => {
    if (raf) return;
    const tick = (t) => {
      m.s += (m.target - m.s) * 0.12; if (Math.abs(m.target - m.s) < 0.01) m.s = m.target;
      draw(t / 1000);
      if (m.s !== m.target || m.target > 0) raf = requestAnimationFrame(tick); else raf = null;
    };
    raf = requestAnimationFrame(tick);
  };
  host.addEventListener('mousemove', (e) => { const r = cv.getBoundingClientRect(), k = W / r.width; m.x = (e.clientX - r.left) * k; m.y = (e.clientY - r.top) * k; m.target = 1; loop(); });
  host.addEventListener('mouseleave', () => { m.target = 0; loop(); });
  draw(0);
}

// "imagination" scramble — writes straight to the DOM over a fixed-width sizer
function scramble() {
  const els = document.querySelectorAll('[data-name="Scramble word"]'); if (!els.length) return;
  clearInterval(timers.scr);
  const target = 'imagination', glyphs = '.:-+*#=~';
  let f = 0;
  timers.scr = setInterval(() => {
    f++;
    const done = Math.floor(f / 2);
    let s = '';
    for (let i = 0; i < target.length; i++) s += i < done ? target[i] : glyphs[Math.floor(Math.random() * glyphs.length)];
    els.forEach((el) => (el.textContent = s));
    if (done >= target.length) { clearInterval(timers.scr); els.forEach((el) => (el.textContent = target)); }
  }, 40);
}

// ---------------------------------------------------------------------------
// Hero testimonial rotation (ring progress + scramble)
// ---------------------------------------------------------------------------
function startTestimonials() {
  const T = ['...LOVED WORKING WITH THIS GUY! EXCELLENT SKILLS.', '...SHIPPED IN TWO WEEKS. OUR USERS NOTICED, FAST.', '...DESIGN AND CODE FROM ONE PERSON. ZERO HANDOFF.', '...OUR CONVERSIONS WENT UP THE WEEK IT WENT LIVE.'], D = 5000, G = '#*+=-:.';
  const els = [...document.querySelectorAll('[data-name="Testimonial text"]')], bars = [...document.querySelectorAll('[data-name="Testimonial progress"]')];
  if (!els.length) return;
  let i = 0, t0 = performance.now(), anim = null;
  const tick = (now) => {
    if (state.tqH && !anim) t0 = now - Math.min(now - t0, D - 1);
    const p = Math.min(1, (now - t0) / D); bars.forEach((b) => (b.style.background = 'conic-gradient(rgb(61,67,255) ' + (p * 360).toFixed(1) + 'deg, rgba(32,33,30,0.1) 0)'));
    if (!state.tqH && p >= 1 && !anim) {
      const from = T[i]; i = (i + 1) % T.length; const to = T[i]; setState({ tqI: i }); const s0 = now;
      anim = (n) => { const k = Math.min(1, (n - s0) / 700), done = Math.floor(k * to.length); let out = ''; for (let c = 0; c < to.length; c++) out += c < done ? to[c] : (c < done + 6 ? G[Math.floor(Math.random() * G.length)] : from[c]); els.forEach((e) => (e.textContent = out)); if (k >= 1) { anim = null; t0 = n; } };
    }
    if (anim) anim(now);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// ---------------------------------------------------------------------------
// Footer: ASCII sprinkle + ground line, animated crew glyphs, roaming agents
// ---------------------------------------------------------------------------
function startFooterAscii(cv) {
  const sec = cv.parentElement, W = 1440, H = 1235, cw = 6.45, ch = 11.75, cols = Math.floor(W / cw), rows = Math.floor(H / ch);
  const m = { x: -9999, y: -9999, s: 0, t: 0 };
  let raf = null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2); cv.width = W * dpr; cv.height = H * dpr; const ctx = cv.getContext('2d');
  const put = (g, x, y, rgb, a) => {
    let px = x, py = y, lift = 0;
    if (m.s > 0) { const dx = x - m.x, dy = y - m.y, d = Math.hypot(dx, dy); if (d < 140) { const q = 1 - d / 140, inf = q * q * m.s; px += dx * inf * 6 / (d || 1); py += dy * inf * 6 / (d || 1); lift = inf; } }
    ctx.fillStyle = 'rgba(' + rgb + ',' + Math.min(1, a + lift * 0.6) + ')'; ctx.fillText(g, px, py);
  };
  const draw = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.font = "500 9.2px 'Geist Mono', ui-monospace, monospace"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let j = 0; j < rows; j += 2) for (let i = 0; i < cols; i += 3) { const h = hash(i, j); if (h < 0.07) put(h < 0.02 ? '+' : '·', i * cw + cw / 2, j * ch + ch / 2, '244,243,237', 0.08); }
    for (let i = 0; i < cols; i++) { const h = hash(i, 999); put(h < 0.5 ? '_' : '.', i * cw + cw / 2, H - 22, '244,243,237', 0.07 + 0.05 * h); }
  };
  const kickF = () => { if (raf) return; const tick = () => { m.s += (m.t - m.s) * 0.12; if (Math.abs(m.t - m.s) < 0.01) m.s = m.t; draw(); raf = (m.s !== m.t || m.t > 0) ? requestAnimationFrame(tick) : null; }; raf = requestAnimationFrame(tick); };
  sec.addEventListener('mousemove', (e) => { const r = cv.getBoundingClientRect(), k = W / r.width; m.x = (e.clientX - r.left) * k; m.y = (e.clientY - r.top) * k; m.t = 1; kickF(); });
  sec.addEventListener('mouseleave', () => { m.t = 0; kickF(); });
  draw();
}

function startCrewGlyphs(sec) {
  const acc = ['244,204,86', '142,220,242', '200,166,237', '160,227,200', '213,247,138'];
  const cl = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
  const F = [
    (u, v, t, i, j) => { const s = 0.95 + 0.18 * Math.sin(t * 3), d = (Math.sqrt(Math.abs(u)) + Math.sqrt(Math.abs(v))) / Math.sqrt(s), r = Math.hypot(u, v);
      if (r < 0.16) return [1, '#']; const val = cl(1.3 - d); if (val > 0.05) return [val];
      const h = hash(i, j); if (h < 0.07 && Math.sin(t * 4 + h * 90) > 0.6) return [0.75, '+']; return [0]; },
    (u, v, t) => { const bt = t % 4.2, open = bt > 3.9 ? Math.abs(Math.cos((bt - 3.9) / 0.15 * Math.PI)) : 1, hh = 0.6 * open + 0.03;
      const e = (u / 0.9) ** 2 + (v / hh) ** 2; if (e > 1) return [0]; if (open < 0.3) return [0.8, '-'];
      const px = 0.36 * Math.sin(t * 0.9), py = 0.06 * Math.sin(t * 1.7), pr = Math.hypot(u - px, v - py);
      if (Math.hypot(u - px + 0.09, v - py + 0.09) < 0.07) return [0.2, '.'];
      if (pr < 0.2) return [1, '#']; if (pr < 0.36) return [0.6, '*']; if (e > 0.62) return [0.7, '=']; return [0.16, '.']; },
    (u, v, t) => { const a = t * 0.5, x = u * Math.cos(a) - v * Math.sin(a), y = u * Math.sin(a) + v * Math.cos(a), p = 1.1 + 3 * (0.5 + 0.5 * Math.sin(t * 0.9));
      const r = Math.pow(Math.pow(Math.abs(x), p) + Math.pow(Math.abs(y), p), 1 / p); if (Math.hypot(u, v) < 0.13) return [0.9, '+'];
      return [cl(1 - Math.abs(r - 0.64) / 0.16)]; },
    (u, v, t, i, j, N) => { if (j === N - 2) { if (i === 1) return [1, '>']; if (i === 3 && Math.floor(t * 2) % 2 === 0) return [1, '_']; return [0]; }
      if (j < 1 || j > N - 4 || i < 1 || i > N - 2) return [0];
      const sd = j + Math.floor(t * 1.4), ind = Math.floor(hash(sd, 1) * 3), len = 2 + Math.floor(hash(sd, 2) * (N - 5 - ind));
      if (i >= 1 + ind && i < 1 + ind + len) return [0.45 + 0.45 * hash(sd, i), hash(sd, i * 3) < 0.25 ? '=' : '-']; return [0]; },
    (u, v, t) => { const pos = (q) => [0.6 * Math.sin(q * 1.6), 0.5 - 1.15 * Math.abs(Math.sin(q * 2.4))];
      if (v > 0.66 && v < 0.84 && Math.abs(u) < 0.85) return [0.4, '=']; const [x, y] = pos(t); if (Math.hypot(u - x, v - y) < 0.21) return [1, '#'];
      for (let k = 1; k < 7; k++) { const [a, b] = pos(t - k * 0.055); if (Math.hypot(u - a, v - b) < 0.13) return [0.62 - k * 0.08, k < 3 ? '*' : '.']; } return [0]; },
  ];
  const ramp = ' .:-=+*#';
  const items = [...sec.querySelectorAll('canvas[data-crew-glyph]')].map((cv) => {
    const k = +cv.dataset.crewGlyph, big = !!cv.dataset.big, W = cv.width, N = +cv.dataset.n || (big ? 22 : 9);
    const dpr = Math.min(window.devicePixelRatio || 1, 2); cv.width = W * dpr; cv.height = W * dpr; const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { k, big, W, N, ctx, t: hash(k, 7) * 10 };
  });
  let raf = null, vis = true, last = performance.now(), acc2 = 0;
  const draw = (it) => {
    const { ctx, W, N, k } = it, c = W / N; ctx.clearRect(0, 0, W, W);
    ctx.font = '700 ' + (c * 1.5).toFixed(1) + "px 'Geist Mono', ui-monospace, monospace"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const u = (i + 0.5) / N * 2 - 1, v = (j + 0.5) / N * 2 - 1, r = F[k](u, v, it.t, i, j, N), val = r[0];
      if (val < 0.05) continue;
      ctx.fillStyle = 'rgba(' + acc[k] + ',' + (0.5 + 0.5 * val).toFixed(2) + ')'; ctx.fillText(r[1] || ramp[Math.max(1, Math.min(7, Math.round(val * 7)))], (i + 0.5) * c, (j + 0.5) * c);
    }
  };
  const tick = (now) => {
    const dt = Math.min(0.1, (now - last) / 1000); last = now; acc2 += dt;
    const hv = state[sec.dataset.hkey || 'fcH'];
    items.forEach((it) => { it.t += dt * (hv === it.k ? 2.2 : 1); });
    if (acc2 > 0.05) { acc2 = 0; items.forEach(draw); }
    raf = vis ? requestAnimationFrame(tick) : null;
  };
  const io = new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }, { threshold: 0 }); io.observe(sec);
  items.forEach(draw); raf = requestAnimationFrame(tick);
}

function startRoam(sec) {
  const ags = [...sec.querySelectorAll('[data-roam]')], bubs = ags.map((a) => a.querySelector('[data-roam-bubble]')), trail = sec.querySelector('[data-name="Roam trail"]');
  const acc = ['244,204,86', '142,220,242', '200,166,237', '160,227,200', '213,247,138'];
  const W = 1440, H = 850, S = 96, cta = sec.querySelector('[data-name="Roam CTA"]'), sr = sec.getBoundingClientRect(), cr = cta.getBoundingClientRect(), kk = W / sr.width;
  const avoid = { x0: (cr.left - sr.left) * kk - 30, y0: (cr.top - sr.top) * kk - 20, x1: (cr.right - sr.left) * kk + 30, y1: (cr.bottom - sr.top) * kk + 10 }, box = { x0: 20, y0: 40, x1: W - S - 20, y1: 790 - S };
  const inAvoid = (x, y) => x + S > avoid.x0 && x < avoid.x1 && y + S > avoid.y0 && y < avoid.y1;
  const pick = () => { for (let n = 0; n < 40; n++) { const x = box.x0 + Math.random() * (box.x1 - box.x0), y = box.y0 + Math.random() * (box.y1 - box.y0); if (!inAvoid(x, y)) return { x, y }; } return { x: 1100, y: 300 }; };
  const home = [{ x: 120, y: 120 }, { x: 1200, y: 140 }, { x: 160, y: 520 }, { x: 1180, y: 560 }, { x: 620, y: 680 }];
  const P = ags.map((el, k) => ({ el, k, x: home[k].x < W / 2 ? -S - 60 - k * 40 : W + 60 + k * 40, y: home[k].y, vx: -2, vy: 0, tg: home[k], wait: 0, path: [], ph: Math.random() * 6 }));
  const dpr = Math.min(window.devicePixelRatio || 1, 2); trail.width = W * dpr; trail.height = H * dpr; const tc = trail.getContext('2d');
  let raf = null, vis = false, last = performance.now();
  const step = (now) => {
    const dt = Math.min(2, (now - last) / 16.67); last = now; const hv = state.fdH;
    P.forEach((p, i) => {
      if (hv === p.k) { p.vx *= 0.7; p.vy *= 0.7; }
      else {
        if (p.wait > 0) p.wait -= dt;
        const dx = p.tg.x - p.x, dy = p.tg.y - p.y, d = Math.hypot(dx, dy);
        if (d < 8 && p.wait <= 0) { p.wait = 60 + Math.random() * 160; p.tg = pick(); }
        const sp = p.wait > 0 ? 0 : 1.4; const ax = d > 1 ? dx / d * sp : 0, ay = d > 1 ? dy / d * sp : 0;
        p.vx += (ax - p.vx) * 0.04 * dt; p.vy += (ay - p.vy) * 0.04 * dt;
        P.forEach((q, j) => { if (i === j) return; const ex = p.x - q.x, ey = p.y - q.y, ed = Math.hypot(ex, ey); if (ed < 140 && ed > 0) { p.vx += ex / ed * 0.06 * dt; p.vy += ey / ed * 0.06 * dt; } });
        if (inAvoid(p.x, p.y)) { const cx = (avoid.x0 + avoid.x1) / 2, cy = (avoid.y0 + avoid.y1) / 2; p.vx += Math.sign(p.x - cx) * 0.08 * dt; p.vy += Math.sign(p.y + S / 2 - cy) * 0.08 * dt; }
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < box.x0 && p.vx < 0 && p.wait >= 0 && p.tg.x >= box.x0) p.vx *= -0.5; if (p.x > box.x1 && p.vx > 0 && p.tg.x <= box.x1) p.vx *= -0.5; if (p.y < box.y0 && p.vy < 0) p.vy *= -0.5; if (p.y > box.y1 && p.vy > 0) p.vy *= -0.5;
      }
      const moving = Math.hypot(p.vx, p.vy), bob = moving > 0.2 ? Math.sin(now / 110 + p.ph) * 3 : Math.sin(now / 600 + p.ph) * 1.5;
      p.el.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + (p.y + bob).toFixed(1) + 'px) rotate(' + (p.vx * 3).toFixed(1) + 'deg)';
      const left = p.x > 1000; const b = bubs[i]; if (b.dataset.side !== (left ? 'l' : 'r')) { b.dataset.side = left ? 'l' : 'r'; b.style.left = left ? 'auto' : 'calc(100% + 14px)'; b.style.right = left ? 'calc(100% + 14px)' : 'auto'; }
      if (moving > 0.15) { const lp = p.path[p.path.length - 1]; if (!lp || Math.hypot(lp.x - p.x, lp.y - p.y) > 9) { p.path.push({ x: p.x, y: p.y, t: now }); if (p.path.length > 34) p.path.shift(); } }
    });
    tc.setTransform(dpr, 0, 0, dpr, 0, 0); tc.clearRect(0, 0, W, H); tc.font = "600 10px 'Geist Mono', ui-monospace, monospace"; tc.textAlign = 'center'; tc.textBaseline = 'middle';
    P.forEach((p) => { p.path = p.path.filter((q) => now - q.t < 3200); p.path.forEach((q, n) => { const a = (1 - (now - q.t) / 3200) * 0.5; if (a <= 0) return; tc.fillStyle = 'rgba(' + acc[p.k] + ',' + a.toFixed(2) + ')'; tc.fillText(n % 3 === 0 ? '+' : '.', q.x + S / 2, q.y + S - 4); }); });
    raf = vis ? requestAnimationFrame(step) : null;
  };
  const io = new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } }, { threshold: 0 }); io.observe(sec);
  P.forEach((p) => { p.el.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px)'; });
}

// ---------------------------------------------------------------------------
// Scroll-linked section effects
// ---------------------------------------------------------------------------
function startSectionFx(root) {
  const q = (s) => root.querySelector(s), cl = (v) => Math.max(0, Math.min(1, v)), ss = (v) => v * v * (3 - 2 * v);
  const heroSec = q('[data-screen-label="Hero"],[data-screen-label="M Hero"]'), h1 = heroSec && heroSec.querySelector('h1'), heroTx = h1 && h1.parentElement;
  const heroCv = heroSec && heroSec.querySelector('canvas[data-name="Hero ASCII background"],canvas[data-name="Mobile hero ASCII"]');
  const about = q('[data-screen-label="About"],[data-screen-label="M About"]'), aboutCv = about && about.querySelector('canvas[data-name="About ASCII"]');
  const foot = q('[data-screen-label="CTA & footer"],[data-screen-label="M Footer"]'), footH = foot && foot.querySelector('h2');
  const exp = q('[data-screen-label="Experience & partners"],[data-screen-label="M Experience"]'), dots = exp && exp.querySelector('div[style*="background-size:12px 12px"]');
  if (footH) footH.style.transformOrigin = '50% 100%';
  const tick = () => {
    const vh = window.innerHeight, z = (root.getBoundingClientRect().width / (root.offsetWidth || 1)) || 1;
    if (heroSec) {
      const r = heroSec.getBoundingClientRect(), p = cl(-r.top / Math.max(1, r.height)), e = ss(p);
      if (heroTx) { heroTx.style.transform = p > 0 ? 'translate3d(0,' + (-e * 140 / z).toFixed(1) + 'px,0)' : ''; heroTx.style.opacity = p > 0 ? (1 - e * 0.75).toFixed(3) : ''; }
      if (heroCv && heroCv.style.transition.indexOf('clip') < 0) heroCv.style.transform = p > 0 ? 'translate3d(0,' + (e * 110 / z).toFixed(1) + 'px,0)' : '';
    }
    if (aboutCv && aboutCv.style.transition.indexOf('clip') < 0) { const r = about.getBoundingClientRect(), p = cl((vh - r.top) / (vh + r.height)); aboutCv.style.transform = 'translate3d(0,' + ((0.5 - p) * 140 / z).toFixed(1) + 'px,0)'; }
    if (footH) { const r = foot.getBoundingClientRect(), e = ss(cl((vh - r.top) / (vh * 0.9))); footH.style.transform = 'scale(' + (0.88 + 0.12 * e).toFixed(4) + ')'; }
    if (dots) { const r = dots.getBoundingClientRect(); dots.style.backgroundPosition = '0px ' + ((vh - r.top) * 0.08 / z).toFixed(1) + 'px'; }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// ---------------------------------------------------------------------------
// Pixel-dissolve preloader
// ---------------------------------------------------------------------------
function runLoader(mode, done) {
  const m = mode === 'mobile', LIME = 'rgb(213,247,138)';
  const cv = document.createElement('canvas'); cv.setAttribute('data-name', 'Preloader'); cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:9999;display:block;pointer-events:auto';
  document.body.appendChild(cv); document.documentElement.style.overflow = 'hidden';
  const x = cv.getContext('2d'); let W = 0, H = 0;
  const size = () => { const d = Math.min(2, window.devicePixelRatio || 1); W = window.innerWidth; H = window.innerHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); };
  size(); window.addEventListener('resize', size);
  const cl = (v) => Math.max(0, Math.min(1, v)), io = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  const S = m ? 6 : 8, LOAD = 2.0, OUT = 1.0, FS = m ? 56 : 96;
  let t0 = null, outAt = null, called = false, ready = false;
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { ready = true; });
  const finish = () => { if (called) return; called = true; document.documentElement.style.overflow = ''; done(); };
  setTimeout(() => { if (!called) { cv.remove(); finish(); } }, 5000);
  const frame = (now) => {
    if (t0 === null) t0 = now;
    const t = (now - t0) / 1000, k = cl(t / LOAD), e = Math.max(0, io(k));
    if (k >= 1 && ready && outAt === null) { outAt = now; setTimeout(finish, 250); }
    const o = outAt === null ? 0 : cl((now - outAt) / 1000 / OUT);
    x.clearRect(0, 0, W, H); x.fillStyle = 'rgb(17,17,16)';
    if (o === 0) x.fillRect(0, 0, W, H); else for (let y = 0; y < H; y += S) for (let xx = 0; xx < W; xx += S) { const th = (y / H) * 0.72 + hash(xx / S, y / S) * 0.28; if (o > th) continue; x.fillRect(xx, y, S, S); }
    if (o < 0.35) {
      x.globalAlpha = 1 - cl(o / 0.35); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = LIME; x.font = '400 ' + FS + "px 'Geist Pixel', sans-serif";
      x.fillText(String(Math.round(e * 100)).padStart(3, '0'), W / 2, H / 2 - FS * 0.08);
      x.font = '500 ' + (m ? 10 : 11) + "px 'Geist Mono', monospace"; x.fillStyle = 'rgb(150,151,142)'; x.fillText('GULRAIZ — PRODUCT DESIGN ENGINEER', W / 2, H / 2 + FS * 0.62); x.globalAlpha = 1;
    }
    if (o >= 1) { cv.remove(); window.removeEventListener('resize', size); return; }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------------------
// Bottom blur, fit-to-width zoom, smooth scroll, reveal-on-scroll
// ---------------------------------------------------------------------------
function startScrollFx(root, mode) {
  {
    const B = document.createElement('div'); B.setAttribute('data-name', 'Bottom blur'); B.setAttribute('aria-hidden', 'true');
    const Hh = window.innerWidth < 600 ? 96 : 140; B.style.cssText = 'position:fixed;left:0;right:0;bottom:0;height:' + Hh + 'px;pointer-events:none;z-index:9000';
    const L = [[0.5, 0, 25], [1, 12.5, 37.5], [2, 25, 50], [4, 37.5, 62.5], [8, 50, 75], [16, 62.5, 87.5], [32, 75, 100]];
    L.forEach(([b, s, e], i) => { const d = document.createElement('div'); const mk = 'linear-gradient(to bottom, rgba(0,0,0,0) ' + s + '%, rgba(0,0,0,1) ' + (s + 12.5) + '%, rgba(0,0,0,1) ' + e + '%' + (i < L.length - 1 ? ', rgba(0,0,0,0) ' + Math.min(100, e + 12.5) + '%' : '') + ')'; d.style.cssText = 'position:absolute;left:0;top:0;right:0;bottom:0;backdrop-filter:blur(' + b + 'px);-webkit-backdrop-filter:blur(' + b + 'px);-webkit-mask-image:' + mk + ';mask-image:' + mk; B.appendChild(d); });
    document.body.appendChild(B);
  }
  const W0 = mode === 'desktop' ? 1440 : 390;
  const fit = () => { root.style.zoom = Math.min(1, window.innerWidth / W0); }; fit(); window.addEventListener('resize', fit);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) { const l = new Lenis({ lerp: 0.1, smoothWheel: true }); const raf = (t) => { l.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  if (reduce) { root.style.opacity = 1; return; }
  const EZ = 'cubic-bezier(.16,1,.3,1)';
  const bad = (el) => !!el.closest('[data-nav-shell],[data-screen-label="M Nav"],a,[role="button"],[data-name="Pronunciation card"],[data-name="Roam field"],[data-name="Roam CTA"] div') || !!el.style.transform;
  const items = [];
  const add = (el, kind, delay = 0) => { if (!el || el._fx || bad(el)) return null; if (items.some((it) => it.el.contains(el))) return null; el._fx = 1; const it = { el, kind, delay, hero: !!el.closest('[data-screen-label="Hero"],[data-screen-label="M Hero"]') }; items.push(it); return it; };
  const split = (hd) => {
    const walk = (n) => { [...n.childNodes].forEach((c) => { if (c.nodeType === 3) { const parts = c.textContent.split(/(\s+)/); const f = document.createDocumentFragment(); parts.forEach((p) => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const mm = document.createElement('span'); mm.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:0.1em;margin-bottom:-0.1em'; const w = document.createElement('span'); w.style.cssText = 'display:inline-block;transform:translateY(110%)'; w.textContent = p; mm.appendChild(w); f.appendChild(mm); }); c.replaceWith(f); } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c); }); };
    walk(hd);
    const ws = [...hd.querySelectorAll('span')].filter((s) => s.parentElement && s.parentElement.style.overflow === 'hidden' && s.style.transform);
    let top = null, line = -1; ws.forEach((w) => { const t = w.parentElement.getBoundingClientRect().top; if (top === null || Math.abs(t - top) > 6) { line++; top = t; } w._line = line; });
    return ws;
  };
  const isNum = (t) => /^\d+K?\+$/.test(t);
  const sections = [...root.querySelectorAll('[data-screen-label]')].filter((s) => !/Nav$/.test(s.dataset.screenLabel));
  sections.forEach((sec) => {
    const isHero = /Hero$/.test(sec.dataset.screenLabel); let k = 0; const d = () => (isHero ? 260 + (k++) * 90 : 0);
    sec.querySelectorAll('h1,h2').forEach((el) => { const it = add(el, 'lines', isHero ? 180 : 0); if (it) it.words = split(el); });
    sec.querySelectorAll('span').forEach((el) => { const s = el.style; if (!/Geist Pixel/.test(s.fontFamily) || parseFloat(s.fontSize) < 40 || el.children.length) return; const t = el.textContent.trim(); if (isNum(t)) { const it = add(el, 'count'); if (it) it.target = t; } else if (t.length > 6) { const it = add(el, 'lines'); if (it) it.words = split(el); } });
    sec.querySelectorAll('span[style*="border-radius:2px"]').forEach((sq) => { if (parseFloat(sq.style.width) <= 8 && sq.parentElement) add(sq.parentElement, 'fade', d()); });
    sec.querySelectorAll('p').forEach((el) => add(el, 'fade', d()));
    sec.querySelectorAll('[data-name="Testimonial text"]').forEach((el) => add(el.closest('div'), 'fade', isHero ? 160 : 0));
    sec.querySelectorAll('canvas[data-name="About ASCII"], canvas[data-name="Hero ASCII background"], canvas[data-name="Mobile hero ASCII"]').forEach((el) => add(el, 'clip', isHero ? 400 : 0));
    sec.querySelectorAll('div').forEach((el) => { const s = el.getAttribute('style') || ''; if (!/border-radius:1[468]px/.test(s) || !/background/.test(s) || el.offsetHeight < 80) return; const it = add(el, 'rise'); if (it) it.stagger = [...el.parentElement.children].indexOf(el); });
    sec.querySelectorAll('div[style*="background:rgb(236,236,250)"], span[style*="background:rgb(236,236,250)"]').forEach((el) => add(el, 'clip'));
    sec.querySelectorAll('div[style*="border-top:1px solid rgb(222,222,214)"]').forEach((el, i) => { const it = add(el, 'fade'); if (it) it.stagger = i; });
  });
  const init = (it) => {
    const s = it.el.style; it.prev = { t: s.transition, o: s.opacity, tr: s.transform, c: s.clipPath };
    if (it.kind === 'fade') { s.opacity = 0; s.transform = 'translateY(18px)'; }
    if (it.kind === 'rise') { s.opacity = 0; if (it.el.closest('[data-screen-label="Pricing"],[data-screen-label="M Pricing"]')) { s.transformOrigin = '50% 100%'; s.transform = 'perspective(1400px) translateY(64px) rotateX(10deg)'; } else s.transform = 'translateY(36px)'; }
    if (it.kind === 'clip') s.clipPath = 'inset(0 0 100% 0)';
    if (it.kind === 'count') it.el.textContent = it.target.replace(/\d+/, '0');
  };
  const play = (it) => {
    if (it.done) return; it.done = true; const s = it.el.style, dl = it.delay + (it.stagger || 0) * 80;
    if (it.kind === 'lines') { it.words.forEach((w) => { w.style.transition = 'transform 1.1s ' + EZ + ' ' + (dl + w._line * 90) + 'ms'; w.style.transform = 'translateY(0)'; }); return; }
    if (it.kind === 'count') { const n = parseInt(it.target), suf = it.target.replace(/^\d+/, ''), t0 = performance.now() + dl; const step = (now) => { const k = Math.max(0, Math.min(1, (now - t0) / 1400)), e = 1 - Math.pow(2, -10 * k); it.el.textContent = Math.round(n * (k >= 1 ? 1 : e)) + suf; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); return; }
    const dur = it.kind === 'clip' ? 1.3 : it.kind === 'rise' ? 1.15 : 0.9;
    s.transition = 'opacity ' + dur + 's ' + EZ + ' ' + dl + 'ms, transform ' + dur + 's ' + EZ + ' ' + dl + 'ms, clip-path ' + dur + 's ' + EZ + ' ' + dl + 'ms';
    requestAnimationFrame(() => { s.opacity = it.prev.o || ''; s.transform = it.prev.tr || ''; s.clipPath = 'inset(0 0 0% 0)'; });
    setTimeout(() => { s.transition = it.prev.t; s.clipPath = it.prev.c; }, dur * 1000 + dl + 60);
  };
  items.forEach(init);
  const nav = root.querySelector('[data-nav-shell],[data-screen-label="M Nav"]');
  if (nav) { nav.style.opacity = 0; nav.style.transition = 'opacity .8s ' + EZ + ' 80ms'; }
  root.style.opacity = 1;
  const tgt = (it) => (it.kind === 'clip' ? (it.el.parentElement || it.el) : it.el);
  const obs = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; items.filter((x) => !x.done && tgt(x) === e.target).forEach(play); obs.unobserve(e.target); }), { rootMargin: '0px 0px -10% 0px', threshold: 0 });
  items.forEach((it) => { if (!it.hero) obs.observe(tgt(it)); });
  runLoader(mode, () => { if (nav) nav.style.opacity = 1; items.forEach((it) => { if (it.hero) play(it); }); });
  startSectionFx(root);
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------
function boot() {
  const isMobile = window.innerWidth < MOBILE_BREAKPOINT;
  const mode = isMobile ? 'mobile' : 'desktop';
  // Both designs are server-rendered; keep only the one for this viewport so the
  // routines below (which query the document) only see one tree.
  document.querySelectorAll('[data-site]').forEach((el) => { if (el.dataset.site !== mode) el.remove(); });
  const root = document.querySelector('[data-site]');
  window.addEventListener('resize', () => { if ((window.innerWidth < MOBILE_BREAKPOINT) !== isMobile) location.reload(); });
  setTimeout(() => { if (root.style.opacity !== '1') root.style.opacity = 1; }, 3000);
  collectBindings(root);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    buildAscii();
    setTimeout(() => startScrollFx(root, mode), 80);
    startNav();
    startTestimonials();
    startMobileDome();
    if (root.querySelector('[data-nav-shell]')) setTimeout(startNavJoin, 200);
    startSeams();
    document.querySelectorAll('[data-name="Footer v5"]').forEach((el) => { startCrewGlyphs(el); startRoam(el); });
    document.querySelectorAll('canvas[data-name="Footer ASCII"]').forEach(startFooterAscii);
    document.querySelectorAll('canvas[data-name="About ASCII"]').forEach(startBuilding);
    startHero();
  });
}

boot();
