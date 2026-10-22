// Bakes the brand mark (one way) and the loader (loop) from logo-metaball.html into self-contained SVG files.
// Each file: SMIL + filters, no script; the colour is the token value read from styles/tokens.css.
// Usage: node bake-assets.js [repoRoot]   (default: the folder above this file)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const LAB = path.join(ROOT, 'lab');
const OUT = path.join(ROOT, 'assets');

const tokens = fs.readFileSync(path.join(ROOT, 'styles/tokens.css'), 'utf8');
const tok = n => tokens.match(new RegExp(n + ':\\s*(#[0-9a-fA-F]{3,8})'))[1];
const COLORS = { '': tok('--vermilion-500'), '-ink': tok('--bone-500') };

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage();
  await p.goto('file://' + path.join(LAB, 'logo-metaball.html'));
  await p.waitForTimeout(1500);
  const sample = (kind) => p.evaluate((kind) => {
    const bz = (x1, y1, x2, y2) => x => { if (x <= 0) return 0; if (x >= 1) return 1; const bx = s => 3*(1-s)*(1-s)*s*x1 + 3*(1-s)*s*s*x2 + s*s*s, by = s => 3*(1-s)*(1-s)*s*y1 + 3*(1-s)*s*s*y2 + s*s*s; let lo = 0, hi = 1, s = x; for (let k = 0; k < 40; k++) { s = (lo + hi) / 2; if (bx(s) < x) lo = s; else hi = s; } return by(s); };
    const std = bz(0.4, 0, 0.2, 1);    // --ease-standard: the composition
    const pulse = bz(0.4, 0, 0.6, 1);  // --ease-pulse: the decomposition
    const D = 2;                       // --d-pulse
    const R = 2 * D;                   // composition and decomposition: 2 x --d-pulse (B3)
    const H = 0.8;                     // hold on the mark: --d-reveal
    const w = 2 * Math.PI / (2 * D);   // orbit speed of the loading flow: one turn per 2 x --d-pulse
    const at = (pp, phi) => window.__compose(pp, Array.from({ length: window.__nb }, (_, j) => window.__flowLoop(j, phi)));
    const S = [], STEP = 0.1;
    if (kind === 'brand') {
      // one way: droplets already turning, the orbit slows to rest as they compose
      for (let t = 0; t <= R + 1e-6; t += STEP) { const x = t / R; S.push(at(std(x), w * R * (x - x * x / 2))); }
      return { dur: R, S };
    }
    // loop: compose (orbit slows to rest) · hold · decompose (orbit speeds up from rest, same direction)
    // the orbit turns once per cycle (w*R/2 + w*R/2 = 2*pi), so the last frame meets the first
    const C = 2 * R + H;
    for (let t = 0; t <= C + 1e-6; t += STEP) {
      let pp, phi;
      if (t < R) { const x = t / R; pp = std(x); phi = w * R * (x - x * x / 2); }
      else if (t < R + H) { pp = 1; phi = w * R / 2; }
      else { const x = Math.min((t - R - H) / R, 1); pp = 1 - pulse(x); phi = w * R / 2 + w * R * x * x / 2; }
      S.push(at(pp, phi));
    }
    return { dur: C, S };
  }, kind);
  const brand = await sample('brand');
  const loop = await sample('loop');
  await b.close();

  const html = fs.readFileSync(path.join(LAB, 'logo-metaball.html'), 'utf8');
  const BLOB = html.match(/const BLOB = '([^']+)'/)[1];
  const RING = html.match(/const RING = '([^']+)'/)[1];
  const RES = 512, VB_W = 38.3, VB_H = 51.85, FIT = 0.80;
  const scale = RES * FIT / VB_H, ox = (RES - VB_W * scale) / 2, oy = (RES - VB_H * scale) / 2;
  const k = scale * 200 / RES, tx = ox * 200 / RES - 100, ty = oy * 200 / RES - 100;
  const mark = `<g transform="translate(${tx.toFixed(3)} ${ty.toFixed(3)}) scale(${k.toFixed(5)})"><path d="${BLOB}"/><path fill-rule="evenodd" d="${RING}"/></g>`;
  const f = v => { const s = (Math.abs(v) < 0.005 ? 0 : v).toFixed(2).replace(/\.?0+$/, ''); return s === '' || s === '-0' ? '0' : s; };

  function bake({ dur, S }, { loop, color, title, desc }) {
    const n = S.length - 1;
    const keyTimes = S.map((_, i) => f(i / n)).join(';');
    const rep = loop ? 'repeatCount="indefinite"' : 'fill="freeze"';
    const anim = (attr, vals) => `<animate attributeName="${attr}" dur="${f(dur)}s" ${rep} calcMode="linear" keyTimes="${keyTimes}" values="${vals.map(f).join(';')}"/>`;
    const blur = S.map(s => Math.max(s.k * 100 * 0.3, 0.01));
    const erode = S.map(s => Math.max(s.erode * 100, 0.01));
    const crisp = S.map(s => Math.min(Math.max((0.06 - s.k) / 0.045, 0), 1));   // the exact mark fades in as the field sharpens
    const circles = [];
    for (let j = 0; j < S[0].balls.length; j++) {
      const cx = S.map(s => s.balls[j][0] * 100), cy = S.map(s => -s.balls[j][1] * 100);
      const r = S.map((s, i) => { const [, , z, w] = s.balls[j]; const rr = Math.sqrt(Math.max(w * w - z * z * 0.3, 0)) * 100; return rr > 0 ? Math.max(rr, Math.min(1.4 * blur[i], rr * 3)) : 0; });
      circles.push(`<circle cx="${f(cx[0])}" cy="${f(cy[0])}" r="${f(r[0])}">${anim('cx', cx)}${anim('cy', cy)}${anim('r', r)}</circle>`);
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-130 -130 260 260" role="img" aria-labelledby="t">
<title id="t">${title}</title>
<!-- ${desc.replace(/--/g, '')} Generated by lab/bake-assets.js from lab/logo-metaball.html; do not edit by hand. -->
<defs>
<filter id="goo" filterUnits="userSpaceOnUse" x="-130" y="-130" width="260" height="260" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceGraphic" stdDeviation="${f(blur[0])}">${anim('stdDeviation', blur)}</feGaussianBlur>
<feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 18 -5"/>
</filter>
<filter id="grow" filterUnits="userSpaceOnUse" x="-130" y="-130" width="260" height="260">
<feMorphology operator="erode" radius="${f(erode[0])}">${anim('radius', erode)}</feMorphology>
</filter>
</defs>
<g fill="${color}">
<g filter="url(#goo)">
<g filter="url(#grow)">${mark}</g>
${circles.join('\n')}
</g>
<g opacity="${f(crisp[0])}">${mark}${anim('opacity', crisp)}</g>
</g>
</svg>
`;
  }
  const staticMark = color => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-130 -130 260 260" role="img" aria-labelledby="t">
<title id="t">CarloFrinolli</title>
<!-- The mark, still: the reduced-motion frame of the brand mark and the loader. Same box as the animated files. Generated by lab/bake-assets.js. -->
<g fill="${color}">${mark}</g>
</svg>
`;
  fs.mkdirSync(OUT, { recursive: true });
  for (const [suf, color] of Object.entries(COLORS)) {
    fs.writeFileSync(path.join(OUT, `brand-mark${suf}.svg`), bake(brand, { loop: false, color, title: 'CarloFrinolli', desc: `Brand mark: droplets compose the mark in ${brand.dur}s, once (--ease-standard, 2 x --d-pulse).` }));
    if (!suf) fs.writeFileSync(path.join(OUT, `loader${suf}.svg`), bake(loop, { loop: true, color, title: 'Loading', desc: `Loader: compose ${4}s (--ease-standard), hold 0.8s (--d-reveal), decompose ${4}s (--ease-pulse); the orbit turns once per ${loop.dur}s cycle, always the same way.` }));
    fs.writeFileSync(path.join(OUT, `mark${suf}.svg`), staticMark(color));
  }
  for (const fn of fs.readdirSync(OUT).filter(x => /^(brand-mark|loader|mark)(-ink)?\.svg$/.test(x))) console.log(fn, fs.statSync(path.join(OUT, fn)).size);
})();
