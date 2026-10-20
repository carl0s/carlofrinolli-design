/* capture-motion.js — runtime motion harvest for a rendered page.
   Paste into the page (browser pane / devtools) or run via Playwright's
   page.evaluate. Returns one JSON report. No network, no dependencies.

   Why: a stylesheet read finds keyframes and transitions, but not which ones
   the page actually plays. Utility classes in the markup (animate-*),
   scroll-reveal libraries (data-sal, data-aos) and script-driven motion
   (Web Animations, inline style writes) never show up in a component sheet.
   This harvest looks at the page while it runs.

   Usage: await captureMotion({ observeMs: 4000, scroll: true }) */
async function captureMotion(opts) {
  const o = Object.assign({ observeMs: 4000, scroll: true }, opts || {});
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const short = (e) => {
    const c = (typeof e.className === 'string' ? e.className : '').trim().split(/\s+/).slice(0, 3).join('.');
    return e.tagName.toLowerCase() + (c ? '.' + c : '') + (e.textContent ? ' «' + e.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) + '»' : '');
  };
  const overshoot = (tf) => {
    const m = /cubic-bezier\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)/.exec(tf || '');
    if (!m) return /linear\(.{40,}\)/.test(tf || '') ? 'linear() curve (possible spring)' : null;
    const y1 = +m[2], y2 = +m[4];
    if (y1 < 0 && y2 > 1) return 'anticipation + overshoot (spring)';
    if (y2 > 1) return 'overshoot';
    if (y1 < 0) return 'anticipation';
    return null;
  };

  // 1 · Stylesheets: keyframes, and every rule that names an animation or a transition
  const keyframes = {}, animRules = [], transRules = [];
  const walk = (rules, ctx) => {
    for (const r of rules) {
      if (r.type === 7) { keyframes[r.name] = r.cssText.replace(/\s+/g, ' '); continue; }
      if (r.cssRules && !r.selectorText) { walk(r.cssRules, r.conditionText || ctx); continue; }
      if (!r.style) continue;
      const an = r.style.getPropertyValue('animation-name') || (r.style.getPropertyValue('animation') ? r.style.getPropertyValue('animation') : '');
      if (an && an !== 'none') animRules.push({ selector: r.selectorText, media: ctx || '', animation: r.style.getPropertyValue('animation') || an, timing: r.style.getPropertyValue('animation-timing-function') });
      const td = r.style.getPropertyValue('transition-duration') || r.style.getPropertyValue('transition');
      if (td) transRules.push({ selector: r.selectorText, media: ctx || '', transition: r.style.getPropertyValue('transition') || td, timing: r.style.getPropertyValue('transition-timing-function') });
    }
  };
  for (const sh of document.styleSheets) { try { walk(sh.cssRules, null); } catch (e) { /* cross-origin sheet */ } }

  // 2 · Which animation rules match something on this page
  const matched = [];
  for (const a of animRules) {
    let n = 0; try { n = document.querySelectorAll(a.selector).length; } catch (e) {}
    if (n) matched.push(Object.assign({ elements: n, curve: overshoot(a.timing || a.animation) }, a));
  }

  // 3 · What is running (CSS animations, CSS transitions, Web Animations from scripts)
  const running = () => (document.getAnimations ? document.getAnimations() : []).map((an) => {
    const t = an.effect && an.effect.getTiming ? an.effect.getTiming() : {};
    const kind = an.constructor && an.constructor.name; // CSSAnimation | CSSTransition | Animation (script)
    let frames = []; try { frames = an.effect.getKeyframes().map((k) => Object.keys(k).filter((x) => !['offset', 'computedOffset', 'easing', 'composite'].includes(x)).join('+')); } catch (e) {}
    // A CSS animation's effect timing is always linear; its real curve is the element's animation-timing-function
    const tgt = an.effect && an.effect.target;
    const easing = kind === 'CSSAnimation' && tgt ? getComputedStyle(tgt).animationTimingFunction : t.easing;
    return { kind, name: an.animationName || an.transitionProperty || an.id || '', target: tgt ? short(tgt) : '', duration: t.duration, delay: t.delay, iterations: t.iterations === Infinity ? 'infinite' : t.iterations, easing, curve: overshoot(easing), props: [...new Set(frames)].join(' | ') };
  });

  // 4 · Scroll-reveal libraries and script-driven style writes
  const libs = {};
  for (const [lib, sel, keys] of [['sal.js', '[data-sal]', ['sal', 'salDuration', 'salEasing', 'salDelay']], ['AOS', '[data-aos]', ['aos', 'aosDuration', 'aosEasing']], ['locomotive', '[data-scroll]', ['scroll']], ['GSAP / ScrollTrigger', '[data-gsap],[data-speed]', ['speed']]]) {
    const els = [...document.querySelectorAll(sel)];
    if (!els.length) continue;
    const combos = {};
    for (const e of els) { const k = keys.map((x) => e.dataset[x] || '').join(' · '); combos[k] = (combos[k] || 0) + 1; }
    libs[lib] = { elements: els.length, settings: combos };
  }
  const writes = new Map();
  const mo = new MutationObserver((ms) => { for (const m of ms) { const s = m.target.getAttribute('style') || ''; if (/transform|opacity|translate|scale|rotate/.test(s)) { const k = short(m.target); writes.set(k, (writes.get(k) || 0) + 1); } } });
  mo.observe(document.body, { attributes: true, attributeFilter: ['style', 'class'], subtree: true });

  const before = running();
  if (o.scroll) {
    const h = document.scrollingElement.scrollHeight;
    for (let y = 0; y < h; y += Math.round(innerHeight * 0.6)) { scrollTo(0, y); await sleep(250); }
    scrollTo(0, 0);
  }
  await sleep(o.observeMs);
  mo.disconnect();
  const after = running();

  const uniq = (arr) => { const seen = new Set(); return arr.filter((a) => { const k = JSON.stringify([a.kind, a.name, a.duration, a.easing, a.iterations, a.props]); if (seen.has(k)) return false; seen.add(k); return true; }); };
  const all = uniq(before.concat(after));
  const flags = [];
  for (const a of all) {
    if (a.iterations === 'infinite') flags.push({ a11y: 'infinite-motion', target: a.target, name: a.name, note: 'WCAG 2.2.2: motion that lasts more than 5 s needs a pause control' });
    if (a.curve) flags.push({ motion: a.curve, target: a.target, name: a.name, easing: a.easing });
  }
  const reduceRules = animRules.concat(transRules).filter((r) => /prefers-reduced-motion/.test(r.media));
  return {
    url: location.href, viewport: innerWidth + 'x' + innerHeight, at: new Date().toISOString(),
    running: all,
    matchedAnimationRules: matched,
    keyframesDeclared: Object.keys(keyframes).length,
    keyframesPlayed: [...new Set(all.filter((a) => a.kind === 'CSSAnimation').map((a) => a.name))],
    transitionsDistinct: [...new Set(transRules.map((t) => (t.transition || '').replace(/\s+/g, ' ')))].length,
    revealLibraries: libs,
    scriptStyleWrites: Object.fromEntries([...writes].slice(0, 20)),
    reducedMotionRules: reduceRules.map((r) => r.selector + ' { ' + (r.animation || r.transition) + ' }'),
    flags,
  };
}
