// Bakes logo-metaball.html into carlofrinolli-logo-liquid.svg (SMIL + filters). Needs Node + Playwright with Chromium.
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 520, height: 560 } });
  await p.goto('file://' + __dirname + '/logo-metaball.html');
  await p.waitForTimeout(1500);
  const data = await p.evaluate(() => {
    const DUR = 7, STEP = 0.1, n = Math.round(DUR / STEP);
    const S = []; for (let i = 0; i <= n; i++) S.push(window.__state(i * STEP));
    return { DUR, n, S };
  });
  await b.close();

  const { DUR, n, S } = data;
  const f = v => (Math.abs(v) < 0.005 ? 0 : v).toFixed(2).replace(/\.?0+$/, '') || '0';
  const keyTimes = Array.from({ length: n + 1 }, (_, i) => f(i / n)).join(';');
  const anim = (attr, vals) => `<animate attributeName="${attr}" dur="${DUR}s" fill="freeze" calcMode="linear" keyTimes="${keyTimes}" values="${vals.map(f).join(';')}"/>`;

  // Same mapping as the page: world [-1, 1] -> SVG units x100, y down
  const RES = 512, VB_W = 38.3, VB_H = 51.85, FIT = 0.80;
  const scale = RES * FIT / VB_H, ox = (RES - VB_W * scale) / 2, oy = (RES - VB_H * scale) / 2;
  const k = scale * 200 / RES, tx = ox * 200 / RES - 100, ty = oy * 200 / RES - 100;
  const html = fs.readFileSync(__dirname + '/logo-metaball.html', 'utf8');
  const BLOB = html.match(/const BLOB = '([^']+)'/)[1];
  const RING = html.match(/const RING = '([^']+)'/)[1];
  const mark = `<g transform="translate(${tx.toFixed(3)} ${ty.toFixed(3)}) scale(${k.toFixed(5)})"><path d="${BLOB}"/><path fill-rule="evenodd" d="${RING}"/></g>`;

  // smooth-min width (world) -> blur radius (SVG units); erode (world) -> morphology radius
  const blur = S.map(s => Math.max(s.k * 100 * 0.3, 0.01));
  const erode = S.map(s => Math.max(s.erode * 100, 0.01));
  const nb = S[0].balls.length;
  const circles = [];
  for (let j = 0; j < nb; j++) {
    const cx = S.map(s => s.balls[j][0] * 100), cy = S.map(s => -s.balls[j][1] * 100);
    const r = S.map((s, i) => { const [, , z, w] = s.balls[j]; const rr = Math.sqrt(Math.max(w * w - z * z * 0.3, 0)) * 100; return rr > 0 ? Math.max(rr, Math.min(1.4 * blur[i], rr * 3)) : 0; });  // a droplet smaller than the blur would read as a smudge
    circles.push(`<circle cx="${f(cx[0])}" cy="${f(cy[0])}" r="${f(r[0])}">${anim('cx', cx)}${anim('cy', cy)}${anim('r', r)}</circle>`);
  }
  const fadeKT = `0;0.9;1`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-130 -130 260 260" width="512" height="512" role="img" aria-labelledby="t">
<title id="t">CarloFrinolli</title>
<!-- Liquid droplets merge into the mark. 7s, one curve (ease-standard token) baked into the keyframes. Colour: vermilion-500 token. -->
<defs>
<filter id="goo" filterUnits="userSpaceOnUse" x="-130" y="-130" width="260" height="260" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceGraphic" stdDeviation="${f(blur[0])}">${anim('stdDeviation', blur)}</feGaussianBlur>
<feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 18 -5"/>
</filter>
<filter id="grow" filterUnits="userSpaceOnUse" x="-130" y="-130" width="260" height="260">
<feMorphology operator="erode" radius="${f(erode[0])}">${anim('radius', erode)}</feMorphology>
</filter>
</defs>
<g fill="#ff4500">
<g filter="url(#goo)">
<g filter="url(#grow)">${mark}</g>
${circles.join('\n')}
</g>
<g opacity="0">${mark}<animate attributeName="opacity" dur="${DUR}s" fill="freeze" keyTimes="${fadeKT}" values="0;0;1"/></g>
</g>
</svg>
`;
  fs.writeFileSync(__dirname + '/carlofrinolli-logo-liquid.svg', svg);
  console.log('bytes', svg.length);
})();
