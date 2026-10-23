/* verify-album — the rendered album's gate: what verify-ds.py cannot see because it only reads the CSS.
   Run: node tools/verify-album.js index.html  (Playwright + Chromium). Exit 1 on any failure. */
const {chromium}=require('playwright');const path=require('path');
const file=path.resolve(process.argv[2]||'index.html');
(async()=>{const b=await chromium.launch();const rows=[];let bad=0;
const ok=(id,name,pass,detail)=>{rows.push([id,name,pass?'pass':'FAIL',detail]);if(!pass)bad++};
for(const w of [1440,375]){
 const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+file);await p.waitForTimeout(1200);
 ok('1',`no script error @${w}`,errs.length===0,errs.slice(0,2).join(' / ')||'0');
 /* 2 — every easing ball runs its own curve, also after Replay and after the restart in view */
 await p.evaluate(()=>{location.hash='#motion'});await p.waitForTimeout(400);
 const before=await p.evaluate(()=>[...document.querySelectorAll('#motion .ease-ball')].map(e=>((e.getAttribute('style')||'').match(/var\((--[\w-]+)\)/)||[])[1]||null));
 const rb=await p.$('.ease-replay');if(rb){await rb.click();await p.waitForTimeout(300)}
 const ease=await p.evaluate(B=>[...document.querySelectorAll('#motion .ease-ball')].map((e,i)=>{const want=B[i];const t=getComputedStyle(e).animationTimingFunction;const v=want?getComputedStyle(document.documentElement).getPropertyValue(want).trim():null;return {want,v,t}}),before);
 const wrong=ease.filter(x=>x.want&&x.v.replace(/\s/g,'')!==x.t.replace(/\s/g,''));
 ok('2',`each ball runs its own curve @${w}`,ease.length>0&&before.every(Boolean)&&wrong.length===0,before.every(Boolean)?(wrong.map(x=>x.want+' runs '+x.t).join(' · ')||ease.length+' balls'):'a ball lost its own curve: '+ease.map(x=>x.t).join(' · '));
 /* 3 — nothing spills out of a card: a card's content fits its box unless the card clips it */
 const ids=await p.evaluate(()=>[...document.querySelectorAll('section.doc-section[id]')].map(s=>s.id));const spill=[];
 for(const id of ids){await p.evaluate(i=>{location.hash='#'+i},id);await p.waitForTimeout(120);spill.push(...await p.evaluate(()=>{const out=[];document.querySelectorAll('.variant, .tile, .ease-tile, .swatch-tile, .kit, .anatomy-specimen, .doc-grid > *').forEach(c=>{if(c.closest('[hidden]')||!c.offsetParent)return;const cs=getComputedStyle(c);if(cs.overflowX!=='visible')return;if(c.scrollWidth>c.clientWidth+2){const s=c.closest('section');out.push((s?s.id:'?')+' '+c.className.split(' ')[0]+' +'+(c.scrollWidth-c.clientWidth)+'px')}});return out}))}
 ok('3',`no content spills out of a card @${w}`,spill.length===0,[...new Set(spill)].slice(0,8).join(' · ')||ids.length+' pages');
 /* 4 — the page itself never scrolls sideways */
 let hs=0;for(const id of ids){await p.evaluate(i=>{location.hash='#'+i},id);await p.waitForTimeout(60);const h=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);if(h>hs)hs=h}
 ok('4',`no horizontal page scroll @${w}`,hs<=1,hs+'px');
 /* 11 — an overlay never leaves the screen: every popover demo and every origin chip hint opens inside the viewport,
    on a short screen, with its trigger high or low (2026-10-22: the arbitrated hint of a long URL list ran off the bottom) */
 await p.setViewportSize({width:w,height:600});const outs=[];let nov=0;
 await p.evaluate(()=>{location.hash='#popover'});await p.waitForTimeout(300);
 const trig=await p.evaluate(()=>[...document.querySelectorAll('#popover [popovertarget]')].map(t=>t.getAttribute('popovertarget')));
 for(const t of trig)for(const f of [0.15,0.85]){
  await p.evaluate(([t,f])=>{document.querySelectorAll('[popover]').forEach(q=>{try{q.hidePopover()}catch(e){}});const b=document.querySelector('[popovertarget="'+t+'"]');b.scrollIntoView({block:'center',behavior:'instant'});window.scrollBy(0,b.getBoundingClientRect().top-innerHeight*f);b.click()},[t,f]);
  await p.waitForTimeout(200);
  const r=await p.evaluate(t=>{const q=document.getElementById(t);if(!q||!q.matches(':popover-open'))return null;const b=q.getBoundingClientRect();return b.top<-0.5||b.left<-0.5||b.bottom>innerHeight+0.5||b.right>innerWidth+0.5},t);
  if(r!==null){nov++;if(r)outs.push('#'+t+' @'+f)}}
 await p.evaluate(()=>document.querySelectorAll('[popover]').forEach(q=>{try{q.hidePopover()}catch(e){}}));
 for(const id of ['button','radius']){await p.evaluate(i=>{location.hash='#'+i},id);await p.waitForTimeout(250);
  for(const c of (await p.$$('#'+id+' .origin-row.is-mini .origin')).slice(0,8)){if(!(await c.isVisible()))continue;await c.scrollIntoViewIfNeeded();await c.hover();await p.waitForTimeout(250);
   const r=await p.evaluate(()=>{const q=document.getElementById('origin-hint');if(!q||!q.matches(':popover-open'))return null;const b=q.getBoundingClientRect();return b.top<-0.5||b.left<-0.5||b.bottom>innerHeight+0.5||b.right>innerWidth+0.5});
   if(r!==null){nov++;if(r)outs.push(id+' chip hint')}await p.mouse.move(0,0);await p.waitForTimeout(150)}}
 await p.setViewportSize({width:w,height:900});
 ok('11',`every overlay inside the screen @${w}`,nov>0&&outs.length===0,[...new Set(outs)].slice(0,6).join(' · ')||nov+' openings');
 if(w!==1440){await p.close();continue}
 /* 5 — every component page: an anatomy specimen, then at least one live card (anatomy is never the only example) */
 const pages=await p.evaluate(()=>[...document.querySelectorAll('section[data-component]')].filter(s=>s.querySelector('.kit')).map(s=>({id:s.id,a:!!s.querySelector('.anatomy-specimen'),v:s.querySelectorAll('.variant').length})));
 const thin=pages.filter(x=>!x.a||x.v===0);
 ok('5','anatomy + demo on every component page',thin.length===0,thin.map(x=>x.id+(x.a?'':' no-anatomy')+(x.v?'':' no-demo')).join(' · ')||pages.length+' pages');
 /* 6 — no twin variants: names are unique inside a group */
 const twins=await p.evaluate(()=>{const o=[];document.querySelectorAll('.variants').forEach(g=>{const n=[...g.querySelectorAll('.variant-name')].map(x=>x.textContent.trim());n.forEach((x,i)=>{if(n.indexOf(x)!==i)o.push((g.closest('section')||{}).id+' '+x)})});return o});
 ok('6','no twin variant names',twins.length===0,twins.join(' · ')||'0');
 /* 7 — every live rail item lands on a page */
 const dead=await p.evaluate(()=>[...document.querySelectorAll('a.doc-nav-item')].map(a=>a.getAttribute('href')).filter(h=>h&&h[0]==='#'&&!document.getElementById(h.slice(1))));
 ok('7','every rail link has its page',dead.length===0,dead.join(' ')||'0');
 /* 13 — no specimen paints over the album bar: each stage scrolled under the bar, the bar wins the hit test (2026-10-23: the modal and the bookmark rose over it on their own z-index) */
 await p.setViewportSize({width:1440,height:360}); /* a short window, so every stage can scroll under the bar */
 const over=[];const sids=await p.evaluate(()=>{window.__inert=[...document.querySelectorAll('[inert]')];window.__inert.forEach(e=>e.removeAttribute('inert'));const st=document.createElement('style');st.id='__hit';st.textContent='.kit-stage *, .anatomy-specimen{pointer-events:auto!important}';document.head.appendChild(st);return [...document.querySelectorAll('section[data-component]')].map(s=>s.id)}); /* hit-testable for the check only: the anatomy is inert and pointer-transparent */
 for(const id of sids){const n=await p.evaluate(id=>document.querySelectorAll('#'+id+' .kit-stage').length,id);
  for(let i=0;i<n;i++){const hit=await p.evaluate(async([id,i])=>{const bar=document.querySelector('.doc-topbar');const st=document.querySelectorAll('#'+id+' .kit-stage')[i];if(!bar||!st)return null;
   if(location.hash!=='#'+id){location.hash='#'+id;await new Promise(r=>setTimeout(r,150))}const sec=st.closest('section');if(sec&&getComputedStyle(sec).display==='none')return null;
   const h=st.getBoundingClientRect().height;for(let off=0;off<h;off+=60){
    const b0=bar.getBoundingClientRect();window.scrollTo({top:st.getBoundingClientRect().top+scrollY-(b0.top+b0.height/2)+off,behavior:'instant'});await new Promise(r=>requestAnimationFrame(()=>r()));const b=bar.getBoundingClientRect(),s=st.getBoundingClientRect();
    const y=b.top+b.height/2;if(s.top>y||s.bottom<y)continue;
    for(let x=Math.max(b.left,s.left)+8;x<Math.min(b.right,s.right);x+=80){const e=document.elementFromPoint(x,y);if(e&&!bar.contains(e)&&st.contains(e))return id+'#'+i+' '+String(e.className).split(' ')[0]}}return null},[id,i]);
   if(hit)over.push(hit)}}
 await p.evaluate(()=>{(window.__inert||[]).forEach(e=>e.setAttribute('inert',''));const s=document.getElementById('__hit');if(s)s.remove()});
 await p.setViewportSize({width:1440,height:900});
 ok('13','no specimen over the album bar',over.length===0,over.slice(0,6).join(' · ')||sids.length+' pages');
 /* 12 — a container is never a component's anatomy (C9, steer BJ): the anatomy specimen's root carries no class of the Containers row.
    A demo may start from a container to show what it places (steer AX), so variant roots are listed, never failed. */
 const fs=require('fs');const dm=path.join(path.dirname(file),'DESIGN.md');
 const crow=fs.existsSync(dm)?(fs.readFileSync(dm,'utf8').split('\n').find(l=>l.startsWith('| Containers (rules)'))||''):'';
 const cont=[...new Set(((crow.split('|')[2]||'').match(/\.([a-zA-Z][\w-]*)/g)||[]).map(c=>c.slice(1)))];
 const roots=await p.evaluate(c=>{const o={a:[],v:[]};document.querySelectorAll('.anatomy-specimen > *, .variant-stage > *').forEach(e=>{const hit=c.filter(x=>e.classList.contains(x));if(hit.length)o[e.parentElement.classList.contains('anatomy-specimen')?'a':'v'].push((e.closest('section')||{}).id+' .'+hit.join('.'))});return o},cont);
 ok('12','no container as an anatomy (C9)',cont.length>0&&roots.a.length===0,!cont.length?'no Containers row read':(roots.a.join(' · ')||cont.length+' containers checked')+(roots.v.length?' · demos from a container: '+[...new Set(roots.v)].join(', '):''));
 /* 8 — token values are read, not typed: no swatch or tile shows an empty or NaN value */
 const nan=await p.evaluate(()=>[...document.querySelectorAll('.tok-val, .swatch-tile-hex')].filter(e=>/NaN|undefined|^\s*$/.test(e.textContent)).map(e=>(e.closest('section')||{}).id));
 ok('8','token values read at load',nan.length===0,nan.join(' ')||'0');
 /* 9 — a button's hover moves only its icon: the label stays where it was */
 await p.evaluate(()=>{location.hash='#button'});await p.waitForTimeout(400);
 const btns=await p.$$('#button .variant-stage .btn:has(> svg)');const moved=[];
 for(const h of btns){const lx=()=>h.evaluate(e=>{const t=[...e.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(!t)return null;const r=document.createRange();r.selectNodeContents(t);return r.getBoundingClientRect().left});
  const a0=await lx();await h.hover();await p.waitForTimeout(400);const a1=await lx();await p.mouse.move(0,0);await p.waitForTimeout(250);
  if(a0!==null&&Math.abs(a1-a0)>1)moved.push((await h.getAttribute('class'))+' '+Math.round(a1-a0)+'px')}
 ok('9','hover moves the icon, not the label',btns.length>0&&moved.length===0,moved.join(' · ')||btns.length+' buttons');
 /* 10 — a specimen link never navigates the album: clicking a demo link (anatomy, demo, states) keeps the page where it is.
    A demo link points to its own page; on the hash-routed album that click reopened the page at the top (2026-10-22, the chip). */
 const jumps=[];let nlinks=0;
 for(const id of ids){await p.evaluate(i=>{location.hash='#'+i},id);await p.waitForTimeout(80);
  const r=await p.evaluate(async id=>{const sec=document.getElementById(id),sc=document.scrollingElement,out=[];let n=0;const wait=t=>new Promise(r=>setTimeout(r,t));
   for(const a of sec.querySelectorAll('a[href^="#"]')){if(!a.closest('.kit-stage, .variant-stage, .variants, .anatomy-specimen')||a.closest('.kit-panel'))continue;n++;
    a.scrollIntoView({block:'center',behavior:'instant'});await wait(30);const y=sc.scrollTop,h=location.hash;a.click();await wait(250);
    if(Math.abs(sc.scrollTop-y)>2||location.hash!==h){out.push(id+' '+(a.className.split(' ')[0]||'a')+' → '+a.getAttribute('href'));location.hash='#'+id;await wait(80)}}return {n,out}},id);
  nlinks+=r.n;jumps.push(...r.out)}
 ok('10','a specimen link never navigates',jumps.length===0,[...new Set(jumps)].slice(0,6).join(' · ')||nlinks+' links');
 await p.close()}
await b.close();
const W=[3,42,6];console.log('id  '+'check'.padEnd(W[1])+'result  detail');rows.forEach(r=>console.log(r[0].padEnd(4)+r[1].padEnd(W[1])+r[2].padEnd(8)+r[3]));
console.log(bad?bad+' check(s) fail':'all checks pass');process.exit(bad?1:0)})();
