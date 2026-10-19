#!/usr/bin/env python3
"""Build gift/index.html: one self-contained file. Scratch tool, not a deliverable."""
import re, sys, html
from pathlib import Path

ROOT = Path(sys.argv[1])
TOK = (ROOT / "styles/tokens.css").read_text(encoding="utf-8")
THEME = (ROOT / "styles/theme.css").read_text(encoding="utf-8")
COMP = (ROOT / "styles/components.css").read_text(encoding="utf-8")
VERSION = "1.0.0"
E = html.escape

# ---------- state simulation: every :hover/:focus/:active rule, re-emitted on .sim-* classes ----------
def sim_rules(css):
    css = re.sub(r"/\*[\s\S]*?\*/", "", css)
    out, buf, depth, media = [], "", 0, []
    i = 0
    sel = ""
    while i < len(css):
        ch = css[i]
        if ch == "{":
            head = buf.strip(); buf = ""
            if head.startswith("@media"):
                media.append(head); depth += 1
            else:
                sel = head
                j = css.index("}", i)
                body = css[i + 1:j]
                keep = sel.replace(":focus-within", "\x00").replace(":focus-visible", "\x01")
                if re.search(r":(hover|focus|active)\b", keep):
                    s2 = re.sub(r":hover\b", ".sim-hover", keep)
                    s2 = re.sub(r":focus\b", ".sim-focus", s2)
                    s2 = re.sub(r":active\b", ".sim-active", s2)
                    s2 = s2.replace("\x00", ":focus-within").replace("\x01", ":focus-visible")
                    rule = f"{s2}{{{body.strip()}}}"
                    out.append((" ".join(media), rule))
                i = j
        elif ch == "}":
            if depth and buf.strip() == "":
                media.pop(); depth -= 1
            buf = ""
        else:
            buf += ch
        i += 1
    plain = [r for m, r in out if not m]
    med = {}
    for m, r in out:
        if m: med.setdefault(m, []).append(r)
    s = "\n".join(plain)
    for m, rs in med.items():
        s += f"\n{m}{{\n" + "\n".join(rs) + "\n}"
    return s

SIM = sim_rules(COMP)

# ---------- site chrome (token-only) ----------
CHROME = """
/* ---- documentation-site chrome (not part of the contract) ---- */
.doc-app{display:grid;grid-template-columns:minmax(0,1fr);min-height:100vh}
.doc-sidebar{position:fixed;inset-block:0;inset-inline-start:0;width:var(--s-64);max-width:85vw;overflow-y:auto;padding:var(--s-6) var(--s-4) var(--s-10);background-color:var(--ground-bar);backdrop-filter:blur(var(--blur-bar));border-inline-end:var(--bw-1) solid var(--ink-faint);transform:translateX(-100%);transition:var(--transition-all);z-index:var(--z-bar)}
.doc-sidebar.is-open{transform:none}
.doc-scrim{position:fixed;inset:0;background-color:var(--scrim);z-index:var(--z-sticky);opacity:0;visibility:hidden;transition:var(--transition-all)}
.doc-scrim.is-open{opacity:1;visibility:visible}
.doc-brand{display:flex;flex-direction:column;gap:var(--s-0-5);margin-bottom:var(--s-6)}
.doc-brand-name{font-family:var(--font-display);font-size:var(--t-h3-md);font-weight:var(--fw-bold);text-transform:uppercase;color:var(--ink);letter-spacing:var(--tr-snug)}
.doc-brand-meta{font-family:var(--font-mono);font-size:var(--t-micro);color:var(--accent);text-transform:uppercase;letter-spacing:var(--tr-caps)}
.doc-nav-group{margin-bottom:var(--s-4)}
.doc-nav-label{font-family:var(--font-mono);font-size:var(--t-micro);letter-spacing:var(--tr-caps);text-transform:uppercase;color:var(--ink-muted);margin:var(--s-0) var(--s-0) var(--s-1)}
.doc-nav-item{display:flex;gap:var(--s-2);align-items:baseline;padding:var(--s-1) var(--s-2);border-inline-start:var(--bw-2) solid transparent;color:var(--ink);font-family:var(--font-display);font-size:var(--t-small);text-transform:uppercase;text-decoration:none;white-space:nowrap;transition:var(--transition-all)}
.doc-nav-item .num{color:var(--ink-muted);font-family:var(--font-mono);min-width:var(--s-5)}
.doc-nav-item:hover{color:var(--accent)}
.doc-nav-item.is-active{color:var(--accent);border-inline-start-color:var(--border-accent)}
.doc-nav-item .tag{margin-inline-start:auto;color:var(--ink-faint);font-family:var(--font-mono);font-size:var(--t-micro);text-transform:none}
.doc-sidebar-foot{margin-top:var(--s-6);padding-top:var(--s-4);border-top:var(--bw-1) solid var(--ink-faint);font-family:var(--font-mono);font-size:var(--t-micro);color:var(--ink-muted)}
.doc-main{min-width:0;padding:var(--s-0) max(var(--s-4),env(safe-area-inset-right,var(--s-0))) var(--s-16) max(var(--s-4),env(safe-area-inset-left,var(--s-0)))}
.doc-topbar{position:sticky;top:0;display:flex;align-items:center;gap:var(--s-3);padding:var(--s-3) var(--s-0);margin-bottom:var(--s-6);background-color:var(--ground-bar);backdrop-filter:blur(var(--blur-bar));z-index:var(--z-sticky)}
.doc-topbar .breadcrumb{flex:1;min-width:0}
.doc-section{padding:var(--s-8) var(--s-0);border-top:var(--bw-1) solid var(--ink-faint);scroll-margin-top:var(--s-16)}
.doc-section:first-of-type{border-top:none}
.doc-head{margin-bottom:var(--s-6)}
.doc-title{margin:var(--s-2) var(--s-0);color:var(--ink);font-family:var(--font-display);font-size:var(--t-pull-md);font-weight:var(--fw-bold);line-height:var(--lh-snug);letter-spacing:var(--tr-snug);overflow-wrap:anywhere}
.doc-title .accent{color:var(--accent)}
.doc-lede{margin:var(--s-0);max-width:var(--content-max-read);color:var(--ink);font-family:var(--font-body);font-size:var(--t-lead);font-weight:var(--fw-light);line-height:var(--lh-lead)}
.doc-prose{max-width:var(--content-max-read);font-family:var(--font-body);font-size:var(--t-body);font-weight:var(--fw-light);line-height:var(--lh-wide);color:var(--ink)}
.doc-prose p{margin:var(--s-0) var(--s-0) var(--s-3)}
.doc-prose code,.doc-code-inline{font-family:var(--font-mono);font-size:var(--t-small);color:var(--accent)}
.doc-sub{margin:var(--s-8) var(--s-0) var(--s-3);display:flex;align-items:baseline;justify-content:space-between;gap:var(--s-4);border-bottom:var(--bw-1) solid var(--ink-faint);padding-bottom:var(--s-2)}
.doc-sub h3{margin:var(--s-0);font-family:var(--font-display);font-size:var(--t-h3);font-weight:var(--fw-bold);color:var(--ink)}
.doc-sub .num{font-family:var(--font-mono);font-size:var(--t-micro);color:var(--ink-muted);text-transform:uppercase;letter-spacing:var(--tr-caps)}
.doc-usage{display:grid;gap:var(--s-4);margin:var(--s-0) var(--s-0) var(--s-6)}
@media (min-width:700px){.doc-usage{grid-template-columns:1fr 1fr}}
.doc-usage .hd{font-family:var(--font-mono);font-size:var(--t-micro);letter-spacing:var(--tr-caps);text-transform:uppercase;color:var(--accent);margin-bottom:var(--s-1)}
.doc-usage ul{margin:var(--s-0);padding-inline-start:var(--s-4);font-family:var(--font-body);font-size:var(--t-body);font-weight:var(--fw-light);line-height:var(--lh-wide)}
.doc-pre{margin:var(--s-0);padding:var(--s-4);overflow-x:auto;background-color:var(--surface-wash);border:var(--bw-1) solid var(--ink-faint);color:var(--ink);font-family:var(--font-mono);font-size:var(--t-small);line-height:var(--lh-loose);white-space:pre}
/* kit card: stage + panel */
.kit{display:grid;grid-template-columns:minmax(0,1fr);border:var(--bw-1) solid var(--ink-faint);margin-bottom:var(--s-6)}
@media (min-width:1024px){.kit{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)}}
.kit-stage{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--s-6);min-width:0;padding:var(--s-8) var(--s-4);background-color:var(--surface-wash);background-image:linear-gradient(var(--surface-wash) var(--bw-1),transparent var(--bw-1)),linear-gradient(to right,var(--surface-wash) var(--bw-1),transparent var(--bw-1));background-size:var(--s-4) var(--s-4);overflow:hidden}
.kit-stage.is-left{align-items:stretch;padding:var(--s-0)}
.kit-stage.is-top{justify-content:flex-start;padding-top:var(--s-16)}
.kit-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:var(--s-4);width:100%;min-width:0}
.kit-col{display:flex;flex-direction:column;gap:var(--s-3);width:100%;max-width:var(--content-max-form)}
.kit-states{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--s-4) var(--s-6);width:100%;padding-top:var(--s-4);border-top:var(--bw-1) solid var(--ink-faint)}
.kit-state{display:flex;flex-direction:column;align-items:center;gap:var(--s-2);min-width:0}
.kit-state-label{font-family:var(--font-mono);font-size:var(--t-micro);letter-spacing:var(--tr-caps);text-transform:uppercase;color:var(--ink-muted)}
.kit-panel{min-width:0;border-top:var(--bw-1) solid var(--ink-faint)}
@media (min-width:1024px){.kit-panel{border-top:none;border-inline-start:var(--bw-1) solid var(--ink-faint)}}
.kit-panel .tabs{padding:var(--s-0) var(--s-2)}
.kit-panel .tab-panel{padding:var(--s-4)}
.kit-part{display:grid;grid-template-columns:var(--s-6) minmax(0,1fr);gap:var(--s-1) var(--s-2);padding:var(--s-2) var(--s-0);border-bottom:var(--bw-1) solid var(--ink-faint);font-family:var(--font-mono);font-size:var(--t-small);line-height:var(--lh-loose)}
.kit-part:last-child{border-bottom:none}
.kit-num{color:var(--accent);font-family:var(--font-display);font-weight:var(--fw-bold)}
.kit-label{color:var(--ink);font-family:var(--font-display);font-size:var(--t-small);font-weight:var(--fw-bold);text-transform:uppercase;letter-spacing:var(--tr-snug)}
.kit-main{grid-column:2;color:var(--ink-muted);overflow-wrap:anywhere}
.kit-main .state{display:block;color:var(--ink-faint)}
.kit-code-bar{display:flex;align-items:center;justify-content:space-between;gap:var(--s-2);margin-bottom:var(--s-2)}
.kit-code-bar .lbl{font-family:var(--font-mono);font-size:var(--t-micro);letter-spacing:var(--tr-caps);text-transform:uppercase;color:var(--ink-muted)}
.kit-code{margin:var(--s-0);padding:var(--s-3);overflow-x:auto;background-color:var(--surface-wash);border:var(--bw-1) solid var(--ink-faint);color:var(--ink);font-family:var(--font-mono);font-size:var(--t-small);line-height:var(--lh-loose);white-space:pre;tab-size:2}
.kit-stage .toast-region{position:static;width:100%;max-width:var(--content-max-narrow)}
.kit-stage .modal{position:static;display:block;width:100%;max-width:var(--content-max-form);margin:var(--s-0)}
.kit-stage .navbar,.kit-stage .footer,.kit-stage .notice{width:100%}
.kit-stage .form-banner,.kit-stage .section{width:100%}
.kit-stage .card{width:100%;max-width:var(--content-max-narrow)}
.kit-stage .card-media{width:100%;aspect-ratio:16/9;background-color:var(--surface-raised)}
.kit-stage .h1{text-align:center}
.sim-focus{outline:var(--focus-width) solid var(--focus-ring);outline-offset:var(--focus-offset)}
/* foundations tiles */
.doc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-3)}
@media (min-width:700px){.doc-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (min-width:1024px){.doc-grid{grid-template-columns:repeat(5,minmax(0,1fr))}}
.doc-grid.is-wide{grid-template-columns:1fr}
@media (min-width:700px){.doc-grid.is-wide{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:1024px){.doc-grid.is-wide{grid-template-columns:repeat(3,minmax(0,1fr))}}
.swatch{display:flex;flex-direction:column;border:var(--bw-1) solid var(--ink-faint);min-width:0}
.swatch-fill{height:var(--s-16)}
.swatch-meta{padding:var(--s-2);font-family:var(--font-mono);font-size:var(--t-micro);line-height:var(--lh-loose);color:var(--ink-muted);overflow-wrap:anywhere}
.swatch-meta .name{display:block;color:var(--ink);font-family:var(--font-display);font-size:var(--t-small);text-transform:uppercase}
.swatch-meta .hex{display:block;color:var(--accent)}
.doc-table{margin-bottom:var(--s-6)}
.spec{display:flex;flex-direction:column;gap:var(--s-1);padding:var(--s-3) var(--s-0);border-bottom:var(--bw-1) solid var(--ink-faint);min-width:0}
.spec-meta{font-family:var(--font-mono);font-size:var(--t-micro);letter-spacing:var(--tr-caps);text-transform:uppercase;color:var(--ink-muted)}
.spec-sample{min-width:0;overflow-wrap:anywhere}
.ruler{display:grid;grid-template-columns:var(--s-16) minmax(0,1fr) var(--s-12);align-items:center;gap:var(--s-3);padding:var(--s-1) var(--s-0);font-family:var(--font-mono);font-size:var(--t-micro);color:var(--ink-muted)}
.ruler .bar{height:var(--s-2);background-color:var(--accent);max-width:100%}
.ruler .px{text-align:end;color:var(--ink)}
.tile{display:flex;flex-direction:column;align-items:center;gap:var(--s-2);padding:var(--s-4);border:var(--bw-1) solid var(--ink-faint);font-family:var(--font-mono);font-size:var(--t-micro);color:var(--ink-muted);text-align:center;overflow-wrap:anywhere;min-width:0}
.tile .shape{width:var(--s-16);height:var(--s-16);border:var(--bw-2) solid var(--border-accent)}
.tile .shadow{width:var(--s-20);height:var(--s-12);background-color:var(--ground);border:var(--bw-1) solid var(--border)}
.tile .name{color:var(--ink)}
.motion-demo{display:flex;flex-direction:column;gap:var(--s-4);padding:var(--s-6);border:var(--bw-1) solid var(--ink-faint)}
.motion-track{position:relative;height:var(--s-8);border:var(--bw-1) solid var(--ink-faint)}
.motion-ball{position:absolute;inset-block:var(--s-0-5);inset-inline-start:var(--s-0-5);width:var(--s-6);background-color:var(--accent);transition:var(--transition-all)}
.motion-demo.is-on .motion-ball{inset-inline-start:calc(100% - var(--s-6) - var(--s-0-5));background-color:var(--accent-2)}
.motion-curve{width:100%;max-width:var(--s-40);height:auto}
.doc-footer{margin-top:var(--s-16);padding-top:var(--s-6);border-top:var(--bw-1) solid var(--ink-faint);display:flex;flex-wrap:wrap;justify-content:space-between;gap:var(--s-3);font-family:var(--font-mono);font-size:var(--t-micro);color:var(--ink-muted);text-transform:uppercase;letter-spacing:var(--tr-caps)}
.doc-cheat{font-size:var(--t-small)}
.prov{font-family:var(--font-mono);font-size:var(--t-micro);letter-spacing:var(--tr-caps);text-transform:uppercase;color:var(--ink-muted)}
.prov.is-derived{color:var(--accent-2)}
@media (min-width:1024px){
  .doc-app{grid-template-columns:var(--s-64) minmax(0,1fr)}
  .doc-sidebar{position:sticky;top:0;height:100vh;transform:none;max-width:none}
  .doc-scrim,.doc-menu{display:none}
  .doc-main{padding-inline:var(--s-12)}
}
"""

# ---------- content ----------
def kit(cid, stage_html, parts, code_html, stage_cls=""):
    parts_html = "".join(
        f'<div class="kit-part"><span class="kit-num">{i+1}</span><span class="kit-label">{E(l)}</span><span class="kit-main">{E(t)}' +
        (f'<span class="state">{E(s)}</span>' if s else "") + "</span></div>"
        for i, (l, t, s) in enumerate(parts))
    return f'''<div class="kit" data-kit="{cid}">
<div class="kit-stage {stage_cls}">{stage_html}</div>
<div class="kit-panel">
<div class="tabs" role="tablist" aria-label="Anatomy or code"><button class="tab" role="tab" id="kit-{cid}-a-tab" aria-selected="true" aria-controls="kit-{cid}-a">Anatomy</button><button class="tab" role="tab" id="kit-{cid}-c-tab" aria-selected="false" aria-controls="kit-{cid}-c" tabindex="-1">Code</button></div>
<div class="tab-panel" role="tabpanel" id="kit-{cid}-a" aria-labelledby="kit-{cid}-a-tab">{parts_html}</div>
<div class="tab-panel" role="tabpanel" id="kit-{cid}-c" aria-labelledby="kit-{cid}-c-tab" hidden><div class="kit-code-bar"><span class="lbl">HTML</span><button class="btn btn-ghost btn-sm" type="button" data-copy="kit-{cid}-code">Copy</button></div><pre class="kit-code" id="kit-{cid}-code">{E(code_html)}</pre></div>
</div></div>'''

def states(el_fn, labels=("default", "hover", "focus", "active", "disabled")):
    cells = []
    for s in labels:
        cls = "" if s in ("default", "disabled") else f"sim-{s}"
        cells.append(f'<div class="kit-state">{el_fn(cls, s == "disabled")}<span class="kit-state-label">{s}</span></div>')
    return '<div class="kit-states">' + "".join(cells) + "</div>"

def btn(variant, label):
    def f(cls, dis):
        return f'<button class="btn {variant} {cls}" type="button"{" disabled" if dis else ""}>{label}</button>'
    return f

SECTIONS = []  # (group, id, num, title, provenance, html)
NAV = {"overview":"Overview","color":"Colors","type":"Typography","spacing":"Spacing","radius":"Radius","shadow":"Shadow","motion":"Motion","layout":"Layout","button":"Button","headings":"Headings","paragraph":"Paragraph and quote","card":"Card","forms":"Form controls","form-banner":"Form banner","header":"Header","footer":"Footer","notice":"Notice bar","dataviz":"Data viz","section":"Section shell","accessibility":"Accessibility","changelog":"Changelog"}
def section(group, sid, num, title, lede, body, prov=None, eyebrow=None, accent_word=None):
    t = title
    if accent_word:
        t = title.replace(accent_word, f'<span class="accent">{accent_word}</span>')
    eb = eyebrow or (f"§ {num} · {'Components' if group == 'Derived' else group}" if num else group)
    if prov:
        eb += f' · <span class="prov{" is-derived" if prov == "derived" else ""}">{prov}</span>'
    plain_title = re.sub(r"<[^>]+>", "", title)
    SECTIONS.append((group, sid, num, title, prov, f'''<section class="doc-section" id="{sid}" data-title="{E(plain_title)}">
<div class="doc-head"><p class="eyebrow-mono">{eb}</p><h2 class="doc-title">{t}</h2><p class="doc-lede">{lede}</p></div>
{body}
</section>'''))

def usage(when, other):
    return ('<div class="doc-usage"><div><div class="hd">Use it when</div><ul>' + "".join(f"<li>{x}</li>" for x in when) +
            '</ul></div><div><div class="hd">Use something else when</div><ul>' + "".join(f"<li>{x}</li>" for x in other) + "</ul></div></div>")

def sub(title, num):
    return f'<div class="doc-sub"><h3>{title}</h3><span class="num">§ {num}</span></div>'

# --- Overview ---
cheat = """Color:    --ground (#011d22) · --ink (#fcfcfc) · --accent (#ff4500) for eyebrows, button edges, the lede · --accent-2 (#02d2a6) on press and success.
Type:     Space Mono = display, headings, buttons, labels. Open Sans = body, captions, inputs. Cormorant Garamond = quotes. Fira Code = mono eyebrows and captions.
Spacing:  rem on the 4px grid: --s-0-5 (2) … --s-72 (288). Defaults: gap --s-2, button pad --s-2 --s-6, section pad --s-6 --s-4.
Radius:   --r-none on buttons and cards. --r-md (6) inputs. --r-lg (8) edged cards on hover. --r-full pills and discs.
Border:   --bw-2 accent on every bordered button. --bw-1 on inputs and hairlines. --bw-4 ink on the stacked card.
Motion:   --d-quick (150ms) · --ease-standard cubic-bezier(.4,0,.2,1), on all. Hover opens the icon gap --s-2 → --s-6.
Focus:    :focus-visible outline --focus-width --focus-ring at --focus-offset, on every focusable element.
Buttons:  .btn-primary (outline square) · .btn-filled · .btn-secondary · .btn-ghost · .btn-link · .btn-accent. Size: .btn-sm. Shape: .btn-pill.
A11y:     ink/ground 17.06 : 1 · accent/ground 5.09 : 1 · accent-2/ground 8.98 : 1 · ink-on-accent/accent 5.09 : 1."""
install = """<link rel="stylesheet" href="styles/tokens.css">
<link rel="stylesheet" href="styles/theme.css">
<link rel="stylesheet" href="styles/components.css">"""
section("Start", "overview", "", "The system, <span class=\"accent\">traced.</span>",
        "A dark ground, one vermilion accent, four typefaces with one job each, one motion pair. Every token and every evidenced component is read off the stylesheet of carlofrinolli.it; every component the site does not have is built from those tokens and marked derived.",
        f'''<div class="doc-prose"><p>CarloFrinolli is a specification and a contract. The CSS of the site is the evidence; <code>tokens.css</code> is the token layer read off it; <code>components.css</code> is the component layer. Two provenances run through every file: <strong>evidenced</strong>, measured from a rule of the site and traced with a <code>src:</code> comment, and <strong>derived</strong>, built from the tokens where the site shows nothing, marked <code>DERIVED</code> in the CSS and in the registry. A derived component introduces no value.</p>
<p>19 evidenced families. 13 derived families. 165 classes. 201 Figma Variables. Five checks in the gate. Five defects of the source addressed, with the source value kept on record at every rule.</p></div>
{sub("Install", "00.1")}
<pre class="doc-pre">{E(install)}</pre>
<div class="doc-prose"><p>Three files, in this order. No build step. Fonts load from Google Fonts: Space Mono, Open Sans, Cormorant Garamond, Fira Code.</p></div>
{sub("Cheat sheet", "00.2")}
<pre class="doc-pre doc-cheat">{E(cheat)}</pre>
{sub("Files", "00.3")}
<div class="table-scroll"><table class="table"><thead><tr><th>File</th><th>What it is</th></tr></thead><tbody>
<tr><td><code class="doc-code-inline">DESIGN.md</code></td><td>The contract: tokens, components with provenance, the state index, principles, motion, accessibility, GAPS</td></tr>
<tr><td><code class="doc-code-inline">styles/tokens.css</code></td><td>Every token, each with a src: trace or a DERIVED note</td></tr>
<tr><td><code class="doc-code-inline">styles/theme.css</code></td><td>The base layer: ground, selection, focus ring, reduced motion</td></tr>
<tr><td><code class="doc-code-inline">styles/components.css</code></td><td>The components, token-only</td></tr>
<tr><td><code class="doc-code-inline">skill/</code></td><td>The carlofrinolli-frontend Agent Skill and its HTML reference</td></tr>
<tr><td><code class="doc-code-inline">figma/carlofrinolli-figma.md</code></td><td>The Figma Variables spec, generated from tokens.css</td></tr>
<tr><td><code class="doc-code-inline">verify-ds.py</code></td><td>The gate: five deterministic checks</td></tr>
</tbody></table></div>''')

# --- Colors ---
prims = re.findall(r"(--(?:vermilion|abyss|bone|mint|cobalt)-\d+|--black)\s*:\s*(#[0-9a-f]{3,6});", TOK)
roles = [("--ground", "The page and every section"), ("--ink", "Text, hairlines"), ("--ink-muted", "Secondary text, captions"), ("--ink-faint", "Hairlines, the divider"),
         ("--accent", "Eyebrows, labels, the lede, every button edge"), ("--accent-2", "The press colour; success"), ("--ink-on-accent", "Text on an accent fill"),
         ("--border", "1px edges, 4px on the stacked card"), ("--border-accent", "The button edge"), ("--surface-wash", "The image well, the alert"), ("--surface-raised", "Pressed stack, avatar, track"),
         ("--success", "Success message fill"), ("--danger", "Error text and edge (the accent)"), ("--info", "The info alert (derived)"), ("--scrim", "Behind a modal (derived)")]
def hexof(h): return h.upper() if len(h) == 7 else "#" + "".join(c * 2 for c in h[1:]).upper()
sw = "".join(f'<div class="swatch"><div class="swatch-fill" style="background:var({n})"></div><div class="swatch-meta"><span class="name">{n[2:]}</span><span class="hex">{hexof(h)}</span></div></div>' for n, h in prims)
rl = "".join(f'<div class="swatch"><div class="swatch-fill" style="background:var({n})"></div><div class="swatch-meta"><span class="name">{n[2:]}</span>{E(r)}</div></div>' for n, r in roles)
section("Foundations", "color", "01", "Five ramps, one accent.",
        "The site's five --color-N ramps renamed by hue. Four are used; cobalt is declared and never referenced, and lends its 300 step to the derived info role.",
        f'{sub("Primitives", "01.1")}<div class="doc-grid">{sw}</div>{sub("Roles", "01.2")}<div class="doc-grid">{rl}</div>'
        '<div class="doc-prose" style="margin-top:var(--s-4)"><p>The accent is a type colour first: 654 text rules and 83 borders carry it, 164 fills do, and 97 of those are buttons. Ground and transparent surfaces are about 95 % of every fill the site paints.</p></div>')

# --- Typography ---
faces = [("--font-display", "Space Mono", "display, headings, buttons, labels"), ("--font-body", "Open Sans", "body, lede, captions, inputs"),
         ("--font-serif", "Cormorant Garamond", "quotes"), ("--font-mono", "Fira Code", "mono eyebrows, captions, annotations")]
fc = "".join(f'<div class="spec"><span class="spec-meta">{n} · {r}</span><span class="spec-sample" style="font-family:var({n});font-size:var(--t-h3-lg)">{f} — The quick brown fox</span></div>' for n, f, r in faces)
troles = [("h1", "H1 · .h1 · 4xl → 8xl → 12xl · 600", "Alchemy"), ("h2", "H2 · .h2 · 4xl · 700", "Potion"), ("h3", "H3 · .h3 · lg → xl → 2xl · 700", "Witchcraft, in three sizes"),
          ("eyebrow", "Eyebrow · .eyebrow · lg → 2xl · 400 · accent", "Before the title"), ("eyebrow-mono", "Eyebrow mono · .eyebrow-mono · Fira Code · uppercase", "Case study 04"),
          ("kicker", "Kicker · .kicker · xl · 700 · uppercase · accent", "After the title"), ("lead", "Lede · .lead · md → xl · accent", "The first paragraph is a claim, set apart by colour."),
          ("text", "Body · .text · base · 300", "Running text in Open Sans 300, on the ground, with the line-height of the body."), ("text-small", "Small · .text-small · sm · 400 · lh 1.714", "Card paragraph, metadata, footer."),
          ("caption", "Caption · .caption · sm · --caption-ink", "A caption under an image."), ("quote", "Quote · .quote · Cormorant · 4xl → 10xl → 12xl", "Magic is a method."), ("pull-quote", "Pull quote · .pull-quote · xl → 3xl · 500", "A pull quote in the case-study size.")]
tr = "".join(f'<div class="spec"><span class="spec-meta">{E(m)}</span><p class="{c} spec-sample" style="margin:0">{E(s)}</p></div>' for c, m, s in troles)
ramp = re.findall(r"(--font-(?:xs|sm|base|md|lg|xl|\d+xl))\s*:\s*([\d.]+px);\s*/\* src: [^·]*· used (\d+)", TOK)
rp = "".join(f'<tr><td><code class="doc-code-inline">{n}</code></td><td class="is-num">{v}</td><td class="is-num">{u}</td></tr>' for n, v, u in ramp if int(u) > 0)
section("Foundations", "type", "02", "Four voices, <span class=\"accent\">one each.</span>",
        "Space Mono speaks; Open Sans reads; Cormorant quotes; Fira Code annotates. A role does not borrow another's face. The ramp is the site's: base 14px, ratio about 1.2.",
        f'{sub("Families", "02.1")}{fc}{sub("Type roles", "02.2")}{tr}{sub("Size ramp (steps in use)", "02.3")}<div class="table-scroll"><table class="table"><thead><tr><th>Token</th><th class="is-num">Size</th><th class="is-num">Rules</th></tr></thead><tbody>{rp}</tbody></table></div>')

# --- Spacing ---
sp = re.findall(r"(--s-[0-9-]+)\s*:\s*(-?[\d.]+)(rem|px);", TOK)
rows = ""
for n, v, u in sp:
    pxv = float(v) * 16 if u == "rem" else float(v)
    if pxv < 0: continue
    rows += f'<div class="ruler"><span>{n}</span><div class="bar" style="width:var({n})"></div><span class="px">{pxv:g}px</span></div>'
section("Foundations", "spacing", "03", "The 4px grid, in rem.",
        "28 positive atoms and one negative, measured on every padding, margin and gap of the site. Name = px ÷ 4. The scale has no step below 2px.",
        rows + '<div class="doc-prose" style="margin-top:var(--s-4)"><p>--s-neg-6 (−24px) is the one negative: the actions row of a card pulls the following block up by one row.</p></div>')

# --- Radius ---
rad = re.findall(r"(--r-[a-z0-9]+)\s*:\s*([\d]+px);", TOK)
rt = "".join(f'<div class="tile"><div class="shape" style="border-radius:var({n})"></div><span class="name">{n}</span><span>{v}</span></div>' for n, v in rad)
section("Foundations", "radius", "04", "Square at rest, <span class=\"accent\">pill by choice.</span>",
        "Eight values. --r-none 3 469 times; --r-full 175. Round only where the site rounds: pills, the timeline disc, the success message, inputs at 6px.",
        f'<div class="doc-grid">{rt}</div>')

# --- Shadow ---
sh = [("--sh-hard", "The article card; the toast and the modal"), ("--sh-inset", "Generator default; unused"), ("--sh-lift", "Generator default; unused")]
st = "".join(f'<div class="tile"><div class="shadow" style="box-shadow:var({n})"></div><span class="name">{n}</span><span>{r}</span></div>' for n, r in sh)
section("Foundations", "shadow", "05", "Shadow is not a material.",
        "Three values, 8 uses in 5 197 rules. The one visible shadow is a hard ink offset. The one material is the bar: the ground at 80 % under a 12px blur; the derived scrim reuses it.",
        f'<div class="doc-grid is-wide">{st}</div>')

# --- Motion ---
curve = '<svg class="motion-curve" viewBox="0 0 100 100" aria-hidden="true"><rect x="0.5" y="0.5" width="99" height="99" fill="none" stroke="var(--ink-faint)"/><path d="M0 100 C 40 100, 20 0, 100 0" fill="none" stroke="var(--accent)" stroke-width="2"/></svg>'
section("Foundations", "motion", "06", "One move: <span class=\"accent\">the gap opens.</span>",
        "One duration, one easing, no others: 113 transitions in the site, all 0.15s on cubic-bezier(0.4, 0, 0.2, 1), on all. Hover does not lift, glow or scale; it moves the icon away from the label and repaints edge and text. Press turns mint.",
        f'''<div class="motion-demo" id="motion-demo">{curve}<div class="motion-track"><div class="motion-ball"></div></div><div class="kit-row" style="justify-content:flex-start"><button class="btn btn-primary btn-sm" type="button" id="motion-play">Play</button><span class="spec-meta">--d-quick 150ms · --ease-standard · under prefers-reduced-motion: reduce the duration is --d-reduced (0s)</span></div></div>
<div class="doc-prose" style="margin-top:var(--s-4)"><p>24 keyframes exist in the site's bundle; no component references one. They are not a motion scale, and the derived set adds none.</p></div>''')

# --- Layout ---
section("Foundations", "layout", "07", "Two widths, twelve columns.",
        "Every @media in the site is min-width 700px or 1024px, mobile-first. The grid is twelve percentage columns; the text container is eleven of them.",
        '''<div class="table-scroll"><table class="table"><thead><tr><th>Token</th><th class="is-num">Value</th><th>Use</th></tr></thead><tbody>
<tr><td>--bp-md</td><td class="is-num">700px</td><td>Tablet: the type roles step up, the card grid takes two columns</td></tr>
<tr><td>--bp-lg</td><td class="is-num">1024px</td><td>Desktop: the display sizes, three columns, the wide section padding</td></tr>
<tr><td>--content-max</td><td class="is-num">1320px</td><td>Section max width</td></tr>
<tr><td>--content-max-read</td><td class="is-num">860px</td><td>Reading column</td></tr>
<tr><td>--content-max-form</td><td class="is-num">700px</td><td>Form banner; the modal</td></tr>
<tr><td>--col-11</td><td class="is-num">91.6667%</td><td>Text container, image</td></tr>
<tr><td>--z-sticky · --z-bar · --z-overlay</td><td class="is-num">40 · 50 · 100</td><td>The three layers; the derived overlays share 100</td></tr>
</tbody></table></div>''')

# ---------- components ----------
def comp(sid, num, title, lede, prov, when, other, stage, parts, code, stage_cls="", accent=None, group="Components"):
    section(group, sid, num, title, lede, usage(when, other) + kit(sid, stage, parts, code, stage_cls), prov=prov, accent_word=accent)

# Button
stage = ('<div class="kit-row"><button class="btn btn-primary" type="button">Primary</button><button class="btn btn-filled" type="button">Filled</button><button class="btn btn-secondary" type="button">Secondary</button><button class="btn btn-ghost" type="button">Ghost</button><button class="btn btn-link" type="button">Link</button><button class="btn btn-accent" type="button">Accent</button></div>'
         '<div class="kit-row"><button class="btn btn-primary btn-sm" type="button">Small</button><button class="btn btn-primary btn-pill" type="button">Pill</button><button class="btn btn-ghost btn-sm" type="button">Ghost small</button></div>'
         + states(btn("btn-primary", "Primary")) + states(btn("btn-filled", "Filled")))
comp("button", "08", "Action, squared.", "The outline square is the primary: the site's most-shared button key (n=28). The filled accent is the one fill and drains to the outline on hover. Six variants, one extra size, one extra shape.", "evidenced",
     ["Any action on the current page: submit, open, apply, as .btn-primary.", "The one affirmative action of a form or a banner, as .btn-filled."],
     ["Going to another page from running text: a plain link in the accent.", "A secondary action inside a card: .btn-secondary."],
     stage,
     [("Label", "--font-display --t-btn --fw-bold uppercase --tr-snug --lh-btn", "hover --ink · focus --ink-on-accent · active --accent-2"),
      ("Edge", "--bw-2 --border-accent", "hover --border · active --border-accent-2"),
      ("Box", "padding --s-2 --s-6 · gap --s-2", "hover gap --s-6 — the icon moves away"),
      ("Shape", "--r-none", ".btn-pill --r-full · .btn-filled and .btn-accent are pills"),
      ("Fill", "transparent", "focus --accent (the inversion) · .btn-filled --accent, drains on hover"),
      ("Focus ring", "--focus-width --focus-ring --focus-offset", "theme.css, on :focus-visible"),
      ("Motion", "--d-quick --ease-standard on all", "reduced motion --d-reduced"),
      ("Disabled", "opacity --opacity-disabled · cursor not-allowed", "derived")],
     '<a class="btn btn-primary" href="/work">See the work</a>\n<button class="btn btn-filled" type="submit">Send</button>\n<button class="btn btn-secondary" type="button">Details</button>\n<button class="btn btn-ghost" type="button">Read more</button>\n<a class="btn btn-link" href="/notes">All notes</a>\n<button class="btn btn-accent" type="button">Confirm</button>\n<button class="btn btn-primary btn-sm" type="button">Tag</button>\n<a class="btn btn-primary btn-pill" href="/work">Pill</a>\n<button class="btn btn-primary" type="button" disabled>Unavailable</button>')

# Headings
comp("headings", "09", "Headings and eyebrows.", "The H1 is the site's .headings-main: 4xl, 8xl, 12xl across the three widths, tracking tightening to −4px at desktop. Eyebrows precede a title in the accent; the kicker follows it, uppercase.", "evidenced",
     ["One H1 per page, sentence case.", "An eyebrow above a title; a kicker below it; .eyebrow-mono in the case-study register."],
     ["A card title: .h2 for the feature size, .h3 for the list size."],
     '<div class="kit-col"><p class="eyebrow">Before the title</p><h1 class="h1">Alchemy</h1><p class="kicker">After the title</p><h2 class="h2">A feature title</h2><h3 class="h3">A list title</h3><p class="eyebrow-mono">Case study 04</p></div>',
     [("H1", "--font-display --t-h1 → --t-h1-md → --t-h1-lg · --fw-semibold · --tr-tight → --tr-display · --lh-tight → --lh-heading → --lh-display", "hover --accent (a linked title) · focus --bw-1 --border-accent --r-sm"),
      ("H2", "--t-h2 · --fw-bold · --tr-tight", ""), ("H3", "--t-h3 → --t-h3-md → --t-h3-lg · --fw-bold", ""),
      ("Eyebrow", "--accent --t-eyebrow → --t-eyebrow-lg · --fw-regular", ""), ("Eyebrow mono", "--font-mono --accent --t-caption uppercase --tr-wide", "divergence: 12px / 1.8px in the source"),
      ("Kicker", "--accent --t-h3-md --fw-bold uppercase", "")],
     '<p class="eyebrow">Before the title</p>\n<h1 class="h1">Title</h1>\n<p class="kicker">After the title</p>\n<h2 class="h2">A feature title</h2>\n<h3 class="h3">A list title</h3>\n<p class="eyebrow-mono">Case study 04</p>')

# Paragraph & quote
comp("paragraph", "10", "Paragraph and quote.", "The lede is set in the accent: the first paragraph of a block is a claim. Running text is Open Sans 300. Quotes change face to Cormorant Garamond; nothing else does.", "evidenced",
     ["The first paragraph of a block: .lead (accent) or .lead.is-ink.", "Running text: .text; card paragraphs and metadata: .text-small, .text-muted.", "A quotation: .quote centred, or .pull-quote in the case-study size."],
     ["A heading or a label: Space Mono, § 09."],
     '<div class="kit-col"><p class="lead">The lede, set in the accent.</p><p class="text">Running text in Open Sans 300. It wraps on the line-height of the body and keeps the ground under it.</p><p class="text-small text-muted">Metadata in the small size.</p><p class="caption">A caption, in the muted ink after the fix.</p><blockquote class="quote">Magic is a method.</blockquote><p class="pull-quote">A pull quote in the case-study size.</p></div>',
     [("Lede", "--font-body --t-lead → --t-lead-lg · --fw-medium → --fw-regular · --accent · --lh-lead", ".is-ink --ink"),
      ("Body", "--font-body --t-body --fw-light --lh-normal", ""), ("Small", "--t-small --fw-regular --tr-snug --lh-loose", ".text-muted --ink-muted"),
      ("Caption", "--caption-ink (--ink-muted) --t-caption --lh-loose", "applied fix: the source paints --black, 1.20 : 1"),
      ("Quote", "--font-serif --t-quote → --t-quote-md → --t-quote-lg · --lh-snug → --lh-tight → --lh-display · centred", ""),
      ("Pull quote", "--font-serif --t-pull → --t-pull-md · --fw-medium · --tr-snug", "divergence: line-height 1 in the source")],
     '<p class="lead">The lede, set in the accent.</p>\n<p class="lead is-ink">The lede, in the ink.</p>\n<p class="text">Running text in Open Sans 300.</p>\n<p class="text-small text-muted">Metadata.</p>\n<figcaption class="caption">A caption.</figcaption>\n<blockquote class="quote">A centred serif quotation.</blockquote>\n<p class="pull-quote">A pull quote.</p>')

# Card
card_html = '<article class="card"><p class="card-eyebrow eyebrow">2024 · Research</p><h3 class="card-title h3">A flat card</h3><p class="card-kicker kicker">Client</p><div class="card-media" aria-hidden="true"></div><p class="card-caption caption">Caption</p><p class="card-body text-small">Transparent, no edge, no radius. The grid does the separation.</p><div class="card-actions"><a class="btn btn-primary" href="#card">Open</a><a class="btn btn-secondary" href="#card">Details</a></div></article>'
stage = ('<div class="kit-col">' + card_html +
         '<article class="card card-timeline"><span class="card-timeline-num">01</span><h3 class="h3">Timeline</h3><p class="text-small">The one card with an accent edge at rest.</p></article>'
         '<article class="card card-stacked"><h3 class="h3">Stacked</h3><p class="text-small">A 4px ink edge; hover thins it to the accent and rounds it.</p></article>'
         '<article class="card card-article"><h3 class="h3">Article</h3><p class="text-small">The hard ink offset, the only shadow in the system.</p></article>'
         '<details class="card card-accordion"><summary>Accordion row <span class="card-accordion-icon">+</span></summary><p class="text">The answer, under a hairline.</p></details></div>'
         + states(lambda cls, dis: f'<article class="card card-stacked {cls}" style="width:var(--s-40)"><h3 class="h3">Stack</h3></article>', ("default", "hover", "active")))
comp("card", "11", "Flat cards, <span class=\"accent\">spaced by the grid.</span>", "23 of 24 card keys in the site are transparent with no edge. Separation is --s-16 --s-8 of grid gap. An edge means something: a timeline, a stack, an article.", "evidenced",
     ["One project, one step, one figure: eyebrow, title, kicker, media, caption, body, at most two actions.", "A list of cards: .card-grid, two columns from 700px, three from 1024px."],
     ["Secondary information shown on demand: Modal, § 23.", "A fill or a shadow on a card: never; only the article card has one, by a single rule."],
     stage,
     [("Surface", "transparent · --r-none · margin --s-2 --s-0 --s-6", "no hover rule"), ("Media", "opacity --tint-text-soft · --transition-all", ""),
      ("Actions", "flex wrap · gap --s-6 · margin --s-8 --s-0 --s-neg-6", ""), ("Grid", "gap --s-16 --s-8 · padding --s-4", "2 columns ≥700 · 3 columns ≥1024 (derived)"),
      ("Timeline", "--bw-1 --border-accent · --r-lg · padding --s-3 --s-3 --s-2 · disc --s-10 --accent --ink-on-accent", "≥1024 --bw-2 --r-2xl --s-6 --s-8"),
      ("Stacked", "--bw-4 --border · padding --s-5", "hover --bw-2 --border-accent --r-lg --s-4 --surface-wash · active --surface-raised"),
      ("Gallery", "padding --s-2 · gap --s-6 --s-2", "hover --ground --r-lg"), ("Article", "--bw-1 --border · --sh-hard · padding --s-4", ""),
      ("Accordion", "--bw-1 --border bottom · padding --s-4 · icon --t-pull-md", "open: icon rotates, --accent (derived)")],
     '<div class="card-grid">\n  <article class="card">\n    <p class="card-eyebrow eyebrow">2024 · Research</p>\n    <h3 class="card-title h3">Title</h3>\n    <p class="card-kicker kicker">Client</p>\n    <img class="card-media" src="cover.jpg" alt="What the image shows">\n    <p class="card-caption caption">Caption</p>\n    <p class="card-body text-small">Body.</p>\n    <div class="card-actions"><a class="btn btn-primary" href="/work/one">Open</a><a class="btn btn-secondary" href="/work/one#details">Details</a></div>\n  </article>\n</div>\n<article class="card card-timeline"><span class="card-timeline-num">01</span><h3 class="h3">Step</h3><p class="text-small">What happens.</p></article>\n<article class="card card-stacked"><h3 class="h3">Stacked</h3><p class="text-small">Hover thins the edge.</p></article>\n<article class="card card-article"><h3 class="h3">Article</h3><p class="text-small">The hard ink offset.</p></article>\n<details class="card card-accordion"><summary>Question <span class="card-accordion-icon">+</span></summary><p class="text">Answer.</p></details>')

# Form controls
stage = ('<div class="kit-col"><div class="field"><label class="label" for="d-email">Email</label><p class="help" id="d-email-help">Where the answer goes.</p><input class="input" id="d-email" type="email" aria-describedby="d-email-help"></div>'
         '<div class="field"><label class="label label-sm" for="d-msg">Message</label><textarea class="textarea" id="d-msg" rows="3"></textarea></div>'
         '<div class="field"><label class="select-label" for="d-topic">Topic</label><select class="select" id="d-topic"><option>Design</option><option>Code</option></select></div>'
         '<div class="field"><label class="label" for="d-bad">Name</label><input class="input" id="d-bad" aria-invalid="true" aria-describedby="d-bad-help"><p class="help is-error" id="d-bad-help">A name is required.</p></div>'
         '<fieldset class="check" style="border:0;padding:0"><legend class="label label-sm">Channels</legend><label class="check-option"><input type="checkbox" checked> Mail</label><label class="check-option"><input type="checkbox"> RSS</label></fieldset>'
         '<fieldset class="radio" style="border:0"><legend class="label label-sm">Size</legend><label class="radio-option"><input type="radio" name="d-sz" checked> Small</label><label class="radio-option"><input type="radio" name="d-sz"> Large</label></fieldset></div>'
         + states(lambda cls, dis: f'<input class="input input-strong {cls}" value="Text"{" disabled" if dis else ""} aria-label="Sample">', ("default", "focus", "disabled")))
comp("forms", "12", "Fields, labelled.", "One resting state in the site: no hover, focus, error or disabled rule on any control. The ring, the error row and the disabled row are derived, once, and apply to every field.", "evidenced",
     ["A text, email or number value: .input (or .input-strong, the 2px base-size twin).", "A long value: .textarea. A choice from a list: .select.", "On or off, one of many: .check-option, .radio-option."],
     ["A pressable filter: Chip, § 20."],
     stage,
     [("Label", "--font-display --t-label --fw-semibold --accent --tr-wide --lh-label", ".label-sm --t-label-sm"),
      ("Input", "transparent · --bw-1 --border-accent · --r-md · padding --s-4 · --font-body --t-lead --fw-light", "divergence: line-height 1.333 in the source"),
      ("Select", "--t-body --tr-wide uppercase · padding --s-2", ""), ("Help", "--font-body --t-lead --fw-light --lh-ghost", ".is-error --danger (derived)"),
      ("Error", "aria-invalid → --bw-2 --danger", "derived; the hue is the accent, the width carries the state"),
      ("Option row", "--font-body --t-body --fw-light uppercase · gap --s-2", "glyph native, accent-color --accent (derived)"),
      ("Focus ring", "--focus-width --focus-ring --focus-offset", "theme.css"), ("Disabled", "--opacity-disabled · cursor not-allowed", "derived")],
     '<div class="field">\n  <label class="label" for="email">Email</label>\n  <p class="help" id="email-help">Where the answer goes.</p>\n  <input class="input" id="email" type="email" aria-describedby="email-help">\n</div>\n<div class="field">\n  <label class="label label-sm" for="msg">Message</label>\n  <textarea class="textarea" id="msg" rows="4"></textarea>\n</div>\n<div class="field">\n  <label class="select-label" for="topic">Topic</label>\n  <select class="select" id="topic"><option>Design</option></select>\n</div>\n<div class="field">\n  <label class="label" for="bad">Name</label>\n  <input class="input" id="bad" aria-invalid="true" aria-describedby="bad-help">\n  <p class="help is-error" id="bad-help">A name is required.</p>\n</div>\n<label class="check-option"><input type="checkbox" name="ch"> Mail</label>\n<label class="radio-option"><input type="radio" name="sz"> Small</label>')

# Form banner
comp("form-banner", "13", "The form banner.", "The newsletter and contact block: a Fira Code eyebrow, inputs in a column, the outline button to submit, a mint pill for success and the accent for an error.", "evidenced",
     ["A single-field form in the flow of a page: subscribe, contact."], ["A full form with several fields: § 12 in a section."],
     '<section class="form-banner"><p class="form-eyebrow">newsletter</p><form class="form-body" onsubmit="return false"><div class="form-inputs"><label class="label label-sm" for="d-nl">Email</label><input class="input" id="d-nl" type="email"></div><button class="btn btn-primary form-submit" type="submit">Subscribe</button><p class="form-error" role="alert">The address did not resolve.</p><p class="form-success" role="status">Done</p></form></section>',
     [("Banner", "column · padding --s-6 --s-0 · margin --s-4 --s-0 --s-0", ""), ("Body", "--col-11 · gap --s-6", ""), ("Inputs", "gap --s-2 · margin --s-2 --s-0", ""),
      ("Eyebrow", "--font-mono --accent --t-lead → --t-btn", ""), ("Submit", "= .btn", ""), ("Error", "--danger --font-body --t-body --tr-wide centred", ""),
      ("Success", "--success fill · --success-ink · --r-full · uppercase · --tr-snug", "divergence: weight 800 in the source, --fw-bold declared")],
     '<section class="form-banner">\n  <p class="form-eyebrow">newsletter</p>\n  <form class="form-body">\n    <div class="form-inputs"><label class="label label-sm" for="nl">Email</label><input class="input" id="nl" type="email"></div>\n    <button class="btn btn-primary form-submit" type="submit">Subscribe</button>\n    <p class="form-success" role="status">Done</p>\n  </form>\n</section>')

# Header
comp("header", "14", "The bar material.", "The header is the ground at 80 % under a 12px blur. Links are Space Mono uppercase; the sublink is the accent and switches to Fira Code at desktop; the language item sits on an accent surface.", "evidenced",
     ["The site header, on --z-bar.", "A sub-navigation under a link: .nav-sublink."], ["A documentation sidebar: site chrome, not the contract."],
     '<header class="navbar"><a class="nav-link" href="#header">Home</a><a class="nav-link" href="#header">Work</a><a class="nav-sublink" href="#header">Potion</a><button class="nav-btn" type="button">Menu</button><span style="background:var(--accent);display:inline-flex"><a class="nav-lang" href="#header">IT</a><a class="nav-lang is-active" href="#header" aria-current="page">EN</a></span></header>',
     [("Bar", "--ground-bar · blur --blur-bar · --z-bar · padding --s-0 --s-2 → --s-10 --s-2", "mobile top: --ground-bar-mobile · --blur-bar-mobile · padding --s-7 --s-6"),
      ("Link", "--font-display --ink uppercase", "hover --accent · active --accent-2 · ≥1024 --fw-bold"),
      ("Sublink", "--accent --t-lead --fw-regular --tr-wide uppercase · padding --s-2 --s-0 --s-2 --s-4", "≥1024 --font-mono --t-h3-md"),
      ("Button", "--font-display --fw-bold uppercase", "hover --accent --border-accent · ≥700 --accent at rest"),
      ("Language", "--ink-on-accent --t-btn --fw-bold · padding --s-1 --s-16", "current --accent --t-body --fw-semibold")],
     '<header class="navbar">\n  <a class="nav-link" href="/">Home</a>\n  <a class="nav-link" href="/work">Work</a>\n  <a class="nav-sublink" href="/work/potion">Potion</a>\n  <button class="nav-btn" type="button">Menu</button>\n  <a class="nav-lang is-active" href="/en" aria-current="page">EN</a>\n</header>', stage_cls="is-left")

# Footer
comp("footer", "15", "The footer.", "A centred row of accent glyphs on the ground, and a legal line in Space Mono small.", "evidenced",
     ["The site footer."], ["A page's end actions: a section with buttons."],
     '<footer class="footer"><div class="footer-social"><a class="footer-social-link" href="#footer" aria-label="Site">S</a><a class="footer-social-link" href="#footer" aria-label="Mail">M</a></div><p class="footer-legal">Every value traced. Nothing invented.</p></footer>',
     [("Social row", "--ground · gap --s-3 · padding --s-2 · centred", ""), ("Glyph", "--accent --t-h3-lg --lh-loose", "hover --ink (derived)"),
      ("Legal", "--font-display --t-small --fw-regular --ink centred", "divergence: line-height 2.143 in the source")],
     '<footer class="footer">\n  <div class="footer-social"><a class="footer-social-link" href="https://example.com" aria-label="Site">S</a></div>\n  <p class="footer-legal">Every value traced.</p>\n</footer>', stage_cls="is-left")

# Notice
comp("notice", "16", "The notice bar.", "The banner family: the only block whose text is ground-coloured at rest, so it sits on an accent surface. Read as the cookie or notice bar; no selector in the site says so.", "evidenced",
     ["A site-wide notice with one action."], ["A message inside a flow: Alert, § 21."],
     '<div class="notice"><p class="notice-title">Notice</p><div class="notice-body">This site keeps no cookie it does not need.</div><div class="notice-actions"><button class="btn btn-primary btn-sm" type="button">OK</button></div></div>',
     [("Surface", "--accent · --ink-on-accent · padding --s-6 --s-0", "derived: the surface the family's text implies"),
      ("Title", "--font-display --t-h3-lg --fw-semibold uppercase --tr-wide --lh-compact", ""), ("Body", "--font-body --t-body", "register derived"),
      ("Actions", "--ground · end-aligned · gap --s-2 · padding --s-2 --s-6", "")],
     '<div class="notice">\n  <p class="notice-title">Notice</p>\n  <div class="notice-body">This site keeps no cookie it does not need.</div>\n  <div class="notice-actions"><button class="btn btn-primary btn-sm" type="button">OK</button></div>\n</div>', stage_cls="is-left")

# Data viz
comp("dataviz", "17", "KPI, statistics, progress.", "A generator default in the site: raw px sizes, accent on accent. Fixed: the wrapper is transparent so the accent reads on the ground, the track takes the raised wash, sizes take the nearest ramp step with the source value on record.", "evidenced",
     ["One figure with a trend: .kpi. A pair of counters: .stats. A bar with a value: .progress."], ["A chart: off-system."],
     '<div class="kit-col"><section class="kpi"><h3 class="kpi-title">Reach</h3><div class="kpi-grid"><div><p class="kpi-value">12 400</p><p class="kpi-trend">+8 % this month</p><p class="kpi-comparison">vs 11 480</p></div></div></section>'
     '<section class="progress-block"><h3 class="progress-title">Progress</h3><div class="progress" role="progressbar" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" aria-label="Draft"><span class="progress-label">Draft</span><div class="progress-track"><div class="progress-fill" style="width:64%"></div></div><span class="progress-value">64 %</span></div></section></div>',
     [("Wrapper", "transparent · padding --s-8 block", "applied fix: --accent fill in the source (accent on accent)"),
      ("Title", "--accent --font-display --t-h3-md --fw-bold uppercase", "divergence: 24px in the source"),
      ("Value", "--accent --font-display --t-pull-md --fw-bold --lh-snug", "divergence: 28px / 32px in the source"),
      ("Track", "--surface-raised · --r-full · height --s-8", "applied fix: --accent in the source"), ("Fill", "--accent · --r-full · --transition-all", "")],
     '<section class="kpi"><h3 class="kpi-title">Reach</h3><div class="kpi-grid"><div><p class="kpi-value">12 400</p><p class="kpi-trend">+8 % this month</p></div></div></section>\n<section class="progress-block"><h3 class="progress-title">Progress</h3>\n  <div class="progress" role="progressbar" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" aria-label="Draft">\n    <span class="progress-label">Draft</span><div class="progress-track"><div class="progress-fill" style="width:64%"></div></div><span class="progress-value">64 %</span>\n  </div>\n</section>')

# Section shell
comp("section", "18", "The section shell.", "The wrapper of every content family: a centred column, padding --s-6 --s-4, --s-20 --s-16 at desktop. The media well is the 5 % ink wash behind a content image.", "evidenced",
     ["A block of a page: .section; a tall one: .section-tall; the hero: .section-hero.", "A figure on a wash: .media-well."], ["A card: § 11."],
     '<section class="section section-ground" style="padding:var(--s-6) var(--s-4)"><h3 class="h3">A section</h3><div class="media-well"><div style="width:var(--s-32);height:var(--s-16);background:var(--surface-raised)" aria-hidden="true"></div></div></section>',
     [("Section", "column · centred · padding --s-6 --s-4", "≥1024 --s-20 --s-16 · .section-tall --s-10 --s-4 → --s-20 --s-28 · .section-hero --s-12 --s-4 --s-72 → --s-56 --s-28 --s-48"),
      ("Ground", ".section-ground --ground", ""), ("Media well", "--surface-wash · padding --s-16 --s-6 · --r-none", "hover --r-xs")],
     '<section class="section section-ground"><h2 class="h2">A section</h2></section>\n<div class="media-well"><img src="figure.png" alt="The figure"></div>', stage_cls="is-left")

# ---- derived ----
G = "Derived"
comp("badge", "19", "Badge.", "A static label in the display face: Space Mono small, bold, uppercase, on a 1px accent edge, square. No hover, no focus.", "derived",
     ["A fact beside a title: live, shipped, archive."], ["A pressable filter: Chip."],
     '<div class="kit-row"><span class="badge">Live</span><span class="badge badge-filled">Featured</span><span class="badge badge-accent">Shipped</span><span class="badge badge-muted">Archive</span></div>',
     [("Label", "--font-display --t-small --fw-bold uppercase --tr-snug", ""), ("Edge", "--bw-1 --border-accent · --r-none", ".badge-accent --border-accent-2 · .badge-muted --ink-faint"),
      ("Fill", "transparent", ".badge-filled --accent with --ink-on-accent"), ("Box", "padding --s-0-5 --s-2 · gap --s-1", "")],
     '<span class="badge">Live</span>\n<span class="badge badge-filled">Featured</span>\n<span class="badge badge-accent">Shipped</span>\n<span class="badge badge-muted">Archive</span>', group=G)

comp("chip", "20", "Chip.", "A pressable label on a pill: Open Sans small on a 1px ink edge. Hover borrows the accent edge, press turns mint, a selected chip takes the raised wash.", "derived",
     ["A filter the reader toggles (aria-pressed).", "A tag that opens its list (a link)."], ["A static fact: Badge."],
     '<div class="kit-row"><button class="chip" type="button" aria-pressed="true">Design systems</button><a class="chip" href="#chip">Motion</a><span class="chip">Tooling <button class="chip-dismiss" type="button" aria-label="Remove Tooling">×</button></span></div>'
     + states(lambda cls, dis: f'<button class="chip {cls}" type="button"{" disabled" if dis else ""}>Chip</button>'),
     [("Label", "--font-body --t-small --fw-regular --tr-snug --lh-loose", "hover --accent · active --accent-2"), ("Edge", "--bw-1 --border · --r-full", "hover --border-accent · active --border-accent-2"),
      ("Selected", "aria-pressed → --surface-raised · --border-accent · --accent", ""), ("Box", "padding --s-1 --s-3 · gap --s-1", ""), ("Dismiss", "--font-display --t-small, inside the chip", "")],
     '<button class="chip" type="button" aria-pressed="true">Design systems</button>\n<a class="chip" href="/tags/motion">Motion</a>\n<span class="chip">Tooling <button class="chip-dismiss" type="button" aria-label="Remove Tooling">×</button></span>', group=G)

comp("alert", "21", "Alert.", "An inline message. The hue is on the start edge and the title, never on the fill alone; the fill is the wash.", "derived",
     ["A result or a note in the flow of a page or a form."], ["A message that arrives while the reader is elsewhere: Toast."],
     '<div class="kit-col"><div class="alert"><p class="alert-title">Note</p><p class="alert-body">A plain alert on the wash.</p></div><div class="alert alert-success" role="status"><p class="alert-title">Sent</p><p class="alert-body">The message is on its way.</p></div><div class="alert alert-danger" role="alert"><p class="alert-title">Not sent</p><p class="alert-body">The address did not resolve.</p></div><div class="alert alert-info"><p class="alert-title">Note</p><p class="alert-body">Replies take a day.</p></div></div>',
     [("Surface", "--surface-wash · --bw-1 --border · --bw-4 start · --r-none · padding --s-4 --s-6", ".alert-success --accent-2 at --tint-faint · .alert-danger --accent at --tint-faint"),
      ("Title", "--font-display --t-btn-sm --fw-bold uppercase --tr-wide", "success --success · danger --danger · info --info"), ("Body", "--font-body --t-body --fw-light", "")],
     '<div class="alert alert-success" role="status"><p class="alert-title">Sent</p><p class="alert-body">The message is on its way.</p></div>\n<div class="alert alert-danger" role="alert"><p class="alert-title">Not sent</p><p class="alert-body">The address did not resolve.</p></div>\n<div class="alert alert-info"><p class="alert-title">Note</p><p class="alert-body">Replies take a day.</p></div>', group=G)

comp("toast", "22", "Toast.", "An alert that arrives at the corner, on the ground with a 2px ink edge and the hard offset. Never dismissed on a timer.", "derived",
     ["A confirmation after an action the reader has moved on from."], ["A message in the flow: Alert."],
     '<div class="toast-region" aria-live="polite"><div class="toast" role="status"><div class="toast-body"><p class="alert-title">Saved</p><p style="margin:0">Your note is kept.</p></div><button class="toast-dismiss" type="button" aria-label="Dismiss">×</button></div><div class="toast toast-success" role="status"><div class="toast-body"><p class="alert-title">Sent</p><p style="margin:0">On its way.</p></div><button class="toast-dismiss" type="button" aria-label="Dismiss">×</button></div><div class="toast toast-danger" role="alert"><div class="toast-body"><p class="alert-title">Failed</p><p style="margin:0">Try again.</p></div><button class="toast-dismiss" type="button" aria-label="Dismiss">×</button></div></div>',
     [("Region", "fixed · inset --s-6 · --z-overlay · gap --s-3 · ≤ --content-max-narrow / 2", ""), ("Surface", "--ground · --bw-2 --border · --sh-hard · padding --s-4 --s-4 --s-4 --s-6", ".toast-success --success edge · .toast-danger --danger edge"),
      ("Title", "= .alert-title", ""), ("Dismiss", "--nav-size target · --font-display --t-btn --fw-bold", "hover --accent · active --accent-2")],
     '<div class="toast-region" aria-live="polite">\n  <div class="toast" role="status">\n    <div class="toast-body"><p class="alert-title">Saved</p><p>Your note is kept.</p></div>\n    <button class="toast-dismiss" type="button" aria-label="Dismiss">×</button>\n  </div>\n</div>', group=G)

comp("modal", "23", "Modal.", "A dialog on the ground, edged in the accent, with the hard offset, over the bar material as a veil. The browser traps focus and handles Escape.", "derived",
     ["A decision that blocks the page: confirm, delete."], ["Secondary content that does not block: a section, a card."],
     '<dialog class="modal" open aria-labelledby="d-dlg-title"><div class="modal-head"><h2 class="modal-title" id="d-dlg-title">Delete this note?</h2><button class="modal-close" type="button" aria-label="Close">×</button></div><div class="modal-body">The note and its drafts are removed.</div><div class="modal-foot"><button class="btn btn-ghost" type="button">Keep</button><button class="btn btn-filled" type="button">Delete</button></div></dialog>'
     '<button class="btn btn-primary btn-sm" type="button" id="modal-open">Open as a modal</button>'
     '<dialog class="modal" id="live-modal" aria-labelledby="live-title" style="position:fixed;display:none"><div class="modal-head"><h2 class="modal-title" id="live-title">Delete this note?</h2><button class="modal-close" type="button" aria-label="Close" data-close>×</button></div><div class="modal-body">The note and its drafts are removed.</div><div class="modal-foot"><button class="btn btn-ghost" type="button" data-close>Keep</button><button class="btn btn-filled" type="button" data-close>Delete</button></div></dialog>',
     [("Box", "≤ --content-max-form · --ground · --bw-2 --border-accent · --r-none · --sh-hard · --z-overlay", ""), ("Backdrop", "--scrim · blur --blur-bar", "the bar material as a veil"),
      ("Head", "padding --s-6 --s-6 --s-0 · gap --s-4", ""), ("Title", "--font-display --t-h3-md --fw-bold --lh-snug", ""), ("Body", "--font-body --t-body --fw-light · padding --s-4 --s-6", ""),
      ("Foot", "end-aligned · gap --s-4 · padding --s-0 --s-6 --s-6", ""), ("Close", "--nav-size target · --t-btn --fw-bold", "hover --accent · active --accent-2")],
     '<dialog class="modal" id="dlg" aria-labelledby="dlg-title">\n  <div class="modal-head"><h2 class="modal-title" id="dlg-title">Delete this note?</h2><button class="modal-close" type="button" aria-label="Close" onclick="dlg.close()">×</button></div>\n  <div class="modal-body">The note and its drafts are removed.</div>\n  <div class="modal-foot"><button class="btn btn-ghost" type="button" onclick="dlg.close()">Keep</button><button class="btn btn-filled" type="button">Delete</button></div>\n</dialog>\n<button class="btn btn-primary" type="button" onclick="dlg.showModal()">Delete</button>', group=G)

comp("tooltip", "24", "Tooltip.", "A Fira Code note in the ink with ground text, above its trigger, on hover and on focus-within. It names a glyph; it never holds an action.", "derived",
     ["A short name for a control whose glyph is not universal."], ["Help the reader needs to read: .help under the field, or an Alert."],
     '<div class="kit-row"><span class="tooltip-wrap"><button class="btn btn-ghost btn-sm" type="button" aria-describedby="d-tip">Hover me</button><span class="tooltip" role="tooltip" id="d-tip">Opens in a new tab</span></span><span class="tooltip-wrap sim-hover"><button class="btn btn-ghost btn-sm" type="button" aria-describedby="d-tip2">Shown</button><span class="tooltip" role="tooltip" id="d-tip2">Opens in a new tab</span></span></div>',
     [("Note", "--ink fill · --ground text · --font-mono --t-small · padding --s-1 --s-2 · --r-none", ""), ("Position", "above, centred · offset --s-2 · --z-overlay", ""),
      ("Show", "hover and focus-within of .tooltip-wrap", "opacity · visibility on --transition-all")],
     '<span class="tooltip-wrap">\n  <button class="btn btn-ghost btn-sm" type="button" aria-describedby="tip-1">?</button>\n  <span class="tooltip" role="tooltip" id="tip-1">Opens in a new tab</span>\n</span>', stage_cls="is-top", group=G)

comp("tabs", "25", "Tabs.", "A tablist on a hairline rail. Each tab is Space Mono small, bold, uppercase in the muted ink with a transparent bottom edge; the selected tab is the accent with the accent edge.", "derived",
     ["Two or more views of one thing, one shown at a time."], ["Navigation to another page: links in the header."],
     '<div class="kit-col"><div class="tabs" role="tablist" aria-label="Demo"><button class="tab" role="tab" id="d-t1" aria-selected="true" aria-controls="d-p1">Anatomy</button><button class="tab" role="tab" id="d-t2" aria-selected="false" aria-controls="d-p2" tabindex="-1">Code</button><button class="tab" role="tab" id="d-t3" aria-selected="false" aria-controls="d-p3" tabindex="-1">Notes</button></div><div class="tab-panel" role="tabpanel" id="d-p1" aria-labelledby="d-t1"><p class="text" style="margin:0;padding:0">The first view.</p></div><div class="tab-panel" role="tabpanel" id="d-p2" aria-labelledby="d-t2" hidden><p class="text" style="margin:0;padding:0">The second view.</p></div><div class="tab-panel" role="tabpanel" id="d-p3" aria-labelledby="d-t3" hidden><p class="text" style="margin:0;padding:0">The third view.</p></div></div>'
     + states(lambda cls, dis: f'<button class="tab {cls}" type="button"{" disabled" if dis else ""}>Tab</button>'),
     [("Rail", "--bw-1 --ink-faint bottom · scrolls on overflow", ""), ("Tab", "--font-display --t-btn-sm --fw-bold uppercase --tr-snug --lh-btn-sm · --ink-muted · padding --s-2 --s-4", "hover --ink · active --accent-2"),
      ("Selected", "aria-selected → --accent · --bw-2 --border-accent bottom", ""), ("Panel", "padding --s-4 --s-0 · hidden attribute", "")],
     '<div class="tabs" role="tablist" aria-label="Views">\n  <button class="tab" role="tab" id="t1" aria-selected="true" aria-controls="p1">Anatomy</button>\n  <button class="tab" role="tab" id="t2" aria-selected="false" aria-controls="p2" tabindex="-1">Code</button>\n</div>\n<div class="tab-panel" role="tabpanel" id="p1" aria-labelledby="t1">…</div>\n<div class="tab-panel" role="tabpanel" id="p2" aria-labelledby="t2" hidden>…</div>', group=G)

comp("table", "26", "Table.", "Open Sans cells on ink-faint rows; heads in Space Mono small, uppercase, in the accent over a 2px accent rule. A hovered row takes the wash.", "derived",
     ["Rows of records with the same columns."], ["A list of cards: § 11. Key and value pairs: a definition list in .text."],
     '<div class="table-scroll"><table class="table"><thead><tr><th>Project</th><th>Year</th><th class="is-num">Weeks</th></tr></thead><tbody><tr><td>Potion</td><td>2024</td><td class="is-num">12</td></tr><tr><td>Witchcraft</td><td>2023</td><td class="is-num">8</td></tr><tr><td>Alchemy</td><td>2022</td><td class="is-num">20</td></tr></tbody></table></div>',
     [("Head", "--font-display --t-small --fw-bold uppercase --tr-wide --accent · --bw-2 --border-accent bottom · padding --s-2 --s-3", ""),
      ("Cell", "--font-body --t-body --fw-light · --bw-1 --ink-faint bottom · padding --s-3", ".is-num --font-display end-aligned"), ("Row", "hover --surface-wash", ""), ("Scroll", ".table-scroll overflow-x", "")],
     '<div class="table-scroll"><table class="table">\n  <thead><tr><th>Project</th><th>Year</th><th class="is-num">Weeks</th></tr></thead>\n  <tbody><tr><td>Potion</td><td>2024</td><td class="is-num">12</td></tr></tbody>\n</table></div>', group=G)

comp("avatar", "27", "Avatar.", "A circle on the raised wash with Space Mono initials in the accent, in three sizes. A group overlaps by --s-2 with a ground edge.", "derived",
     ["A person beside a quote, a comment, a row."], ["A logo or a mark: an image in its own box."],
     '<div class="kit-row"><span class="avatar avatar-sm" aria-label="Dana Vale">DV</span><span class="avatar" aria-label="Dana Vale">DV</span><span class="avatar avatar-lg" aria-label="Dana Vale">DV</span><div class="avatar-group"><span class="avatar" aria-label="Dana Vale">DV</span><span class="avatar" aria-label="Ivo Mar">IM</span><span class="avatar" aria-label="Lia Orr">LO</span></div></div>',
     [("Circle", "--s-10 · --surface-raised · --r-full", ".avatar-sm --s-8 · .avatar-lg --s-16"), ("Initials", "--font-display --t-small --fw-bold uppercase --accent", "sm --t-micro · lg --t-h3"),
      ("Image", ".avatar-img object-fit cover", ""), ("Group", "overlap --s-2 · --bw-2 --ground edge", "")],
     '<span class="avatar" aria-label="Dana Vale">DV</span>\n<span class="avatar avatar-lg"><img class="avatar-img" src="dana.jpg" alt="Dana Vale"></span>\n<div class="avatar-group"><span class="avatar" aria-label="Dana Vale">DV</span><span class="avatar" aria-label="Ivo Mar">IM</span></div>', group=G)

comp("skeleton", "28", "Skeleton.", "Placeholders in the raised wash, square or round. Static: the site declares a pulse keyframe but no component references it.", "derived",
     ["The shape of content that is loading, where the layout is known."], ["An unknown wait: say so in text."],
     '<div class="kit-col"><div class="skeleton-stack" aria-busy="true" aria-label="Loading"><div class="kit-row" style="justify-content:flex-start"><div class="skeleton-circle"></div><div class="skeleton-line" style="flex:1"></div></div><div class="skeleton-line"></div><div class="skeleton-line is-short"></div><div class="skeleton-block"></div></div></div>',
     [("Line", "--surface-raised · height --s-4 · --r-none", ".is-short --col-11"), ("Circle", "--s-10 · --r-full", ""), ("Block", "height --s-32", ""), ("Stack", "gap --s-2 · aria-busy", "")],
     '<div class="skeleton-stack" aria-busy="true" aria-label="Loading">\n  <div class="skeleton-line"></div>\n  <div class="skeleton-line is-short"></div>\n  <div class="skeleton-block"></div>\n</div>', group=G)

comp("divider", "29", "Divider.", "The top rule the site draws in --ink-faint (8 rules), as a component: a horizontal rule, a vertical one between inline items, a labelled one in Fira Code micro.", "derived",
     ["A break between two blocks that the spacing alone does not make."], ["A break the grid already makes: nothing."],
     '<div class="kit-col"><p class="text" style="margin:0;padding:0">Before.</p><hr class="divider"><p class="text" style="margin:0;padding:0">After.</p><div class="divider-label">Earlier</div><div class="kit-row" style="justify-content:flex-start"><span class="text-small">One</span><span class="divider-vertical"></span><span class="text-small">Two</span></div></div>',
     [("Rule", "--bw-1 --ink-faint · margin --s-6 --s-0", ""), ("Vertical", "width --bw-1 · min-height --s-6 · margin --s-0 --s-4", ""), ("Label", "--font-mono --t-micro uppercase --tr-caps --ink-muted · gap --s-4", "")],
     '<hr class="divider">\n<div class="divider-label">Earlier</div>\n<span class="divider-vertical"></span>', group=G)

comp("pagination", "30", "Pagination.", "Square targets at the touch size, Space Mono small, bold, uppercase. The current page is the inverted button.", "derived",
     ["A list that spans pages."], ["A list that fits one page: nothing. Steps of a process: off-system."],
     '<nav class="pagination" aria-label="Pages"><ul class="pagination-list"><li><a class="pagination-link" href="#pagination" aria-current="page">1</a></li><li><a class="pagination-link" href="#pagination">2</a></li><li><a class="pagination-link" href="#pagination">3</a></li><li><span class="pagination-gap">…</span></li><li><a class="pagination-link" href="#pagination">9</a></li></ul></nav>'
     + states(lambda cls, dis: f'<a class="pagination-link {cls}" href="#pagination"{" aria-disabled=\"true\"" if dis else ""}>2</a>'),
     [("Link", "≥ --nav-size · --bw-2 transparent · --r-none · --font-display --t-btn-sm --fw-bold uppercase · --ink", "hover --accent --border-accent · active --accent-2 --border-accent-2"),
      ("Current", "aria-current → --accent fill · --ink-on-accent", ""), ("Gap", "--ink-muted · padding --s-1 --s-2", ""), ("List", "gap --s-1 · centred", "")],
     '<nav class="pagination" aria-label="Pages"><ul class="pagination-list">\n  <li><a class="pagination-link" href="?p=1" aria-current="page">1</a></li>\n  <li><a class="pagination-link" href="?p=2">2</a></li>\n  <li><span class="pagination-gap">…</span></li>\n  <li><a class="pagination-link" href="?p=9">9</a></li>\n</ul></nav>', group=G)

comp("breadcrumb", "31", "Breadcrumb.", "A Fira Code trail in the muted ink; the separator is the accent; the current page is the ink.", "derived",
     ["A page three or more levels deep."], ["A two-level site: the header is enough."],
     '<nav aria-label="Breadcrumb"><ol class="breadcrumb"><li><a href="#breadcrumb">Home</a></li><li class="breadcrumb-sep" aria-hidden="true">/</li><li><a href="#breadcrumb">Work</a></li><li class="breadcrumb-sep" aria-hidden="true">/</li><li aria-current="page">Potion</li></ol></nav>',
     [("Trail", "--font-mono --t-small uppercase --tr-wide --ink-muted · gap --s-2", ""), ("Link", "--ink-muted", "hover --accent"), ("Separator", "--accent", ""), ("Current", "aria-current → --ink", "")],
     '<nav aria-label="Breadcrumb"><ol class="breadcrumb">\n  <li><a href="/">Home</a></li><li class="breadcrumb-sep" aria-hidden="true">/</li>\n  <li><a href="/work">Work</a></li><li class="breadcrumb-sep" aria-hidden="true">/</li>\n  <li aria-current="page">Potion</li>\n</ol></nav>', group=G)

# ---- Meta ----
section("Meta", "accessibility", "", "Known issues, <span class=\"accent\">and the fixes.</span>",
        "Five defects of the site, measured, and what v1.0.0 does about each. The source value stays on record at every rule the fix touches.",
        '''<div class="table-scroll"><table class="table"><thead><tr><th>#</th><th>Defect in the source</th><th class="is-num">Measure</th><th>Fix in v1.0.0</th></tr></thead><tbody>
<tr><td class="is-num">1</td><td>Captions are black on the ground (144 rules)</td><td class="is-num">1.20 : 1</td><td>--caption-ink re-aliased to --ink-muted (9.21 : 1)</td></tr>
<tr><td class="is-num">2</td><td>Data-viz is accent on accent; the progress fill matches its track</td><td class="is-num">1.00 : 1</td><td>Wrappers transparent; track --surface-raised</td></tr>
<tr><td class="is-num">3</td><td>No focus ring anywhere; nothing marks focus on a field</td><td class="is-num">—</td><td>theme.css: the ring on every focusable element's :focus-visible</td></tr>
<tr><td class="is-num">4</td><td>No disabled state for any control</td><td class="is-num">—</td><td>One treatment, --opacity-disabled, on every control</td></tr>
<tr><td class="is-num">5</td><td>--t-small is 11.67px and the most used size</td><td class="is-num">&lt; 12px</td><td>The ramp is kept; running text is --t-body or larger, --t-small for captions and metadata</td></tr>
</tbody></table></div>
<div class="doc-prose"><p>The pairs the gate recomputes on every run: ink on ground 17.06 : 1, accent on ground 5.09 : 1, ink-on-accent on accent 5.09 : 1. One limit no token can fix: --danger is the accent, so an error is carried by the edge's width and by text, never by colour alone.</p></div>''')

section("Meta", "changelog", "", "Changelog.", "One stream, strict SemVer. The version line in DESIGN.md is the source of truth.",
        '''<div class="doc-prose"><p><strong>v1.0.0 — 2026.10.19.</strong> Initial release, built from the live stylesheet of carlofrinolli.it (captured 2026-10-19). 75 root properties, 5 197 component rules measured. 19 evidenced families transcribed with src: traces; 13 derived families built from the tokens. The six-button grammar. theme.css with the focus ring, selection and reduced motion. Derived tokens, all aliases: --focus-width, --focus-offset, --focus-ring, --opacity-disabled, --scrim, --info, --d-reduced. Applied fixes: --caption-ink to --ink-muted; data-viz wrappers transparent. Dropped: --swiper-theme-color. The gate, the skill, the Figma spec.</p></div>''')

# ---------- assemble ----------
nav_groups = {}
for g, sid, num, title, prov, _ in SECTIONS:
    nav_groups.setdefault(g, []).append((sid, num, title, prov))
nav = ""
for g, items in nav_groups.items():
    nav += f'<div class="doc-nav-group"><div class="doc-nav-label">{g}</div>'
    for sid, num, title, prov in items:
        plain = NAV.get(sid, re.sub(r"<[^>]+>", "", title).rstrip("."))
        nav += f'<a class="doc-nav-item" href="#{sid}" data-target="{sid}"><span class="num">{num or "·"}</span>{E(plain)}</a>'
    nav += "</div>"

JS = r"""
(function(){
  var sb=document.getElementById('sidebar'),sc=document.getElementById('scrim'),mt=document.getElementById('menu');
  function openNav(o){sb.classList.toggle('is-open',o);sc.classList.toggle('is-open',o);mt.setAttribute('aria-expanded',o?'true':'false');}
  mt.addEventListener('click',function(){openNav(!sb.classList.contains('is-open'));});
  sc.addEventListener('click',function(){openNav(false);});
  sb.addEventListener('click',function(e){if(e.target.closest('.doc-nav-item'))openNav(false);});
  var items=[].slice.call(document.querySelectorAll('.doc-nav-item')),crumb=document.getElementById('crumb');
  function activate(id){items.forEach(function(a){var on=a.dataset.target===id;a.classList.toggle('is-active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});var s=document.getElementById(id);if(s)crumb.textContent=s.dataset.title.replace(/\.$/,'');}
  var secs=[].slice.call(document.querySelectorAll('.doc-section'));
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)activate(e.target.id);});},{rootMargin:'-20% 0px -70% 0px'});secs.forEach(function(s){io.observe(s);});}
  activate((location.hash||'#overview').slice(1));
  document.querySelectorAll('[role=tablist]').forEach(function(list){
    var tabs=[].slice.call(list.querySelectorAll('[role=tab]'));
    function select(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;var p=document.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on;});}
    tabs.forEach(function(t,i){t.addEventListener('click',function(){select(t);});t.addEventListener('keydown',function(e){var j=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:e.key==='Home'?0:e.key==='End'?tabs.length-1:-1;if(j<0&&e.key!=='ArrowLeft')return;j=(j+tabs.length)%tabs.length;select(tabs[j]);tabs[j].focus();e.preventDefault();});});
  });
  document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var t=document.getElementById(b.dataset.copy).textContent;function done(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy';},1200);}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,done);}else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(e){}document.body.removeChild(ta);done();}});});
  var md=document.getElementById('motion-demo'),mp=document.getElementById('motion-play');if(mp)mp.addEventListener('click',function(){md.classList.toggle('is-on');});
  var lm=document.getElementById('live-modal'),mo=document.getElementById('modal-open');
  if(lm&&mo&&lm.showModal){mo.addEventListener('click',function(){lm.style.display='';lm.showModal();});lm.querySelectorAll('[data-close]').forEach(function(b){b.addEventListener('click',function(){lm.close();});});lm.addEventListener('close',function(){lm.style.display='none';});}
})();
"""

page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="dark">
<title>CarloFrinolli — Design System</title>
<meta name="description" content="The CarloFrinolli design system, v{VERSION}: tokens, components and rules read off carlofrinolli.it, with the derived set built from the same tokens.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Open+Sans:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@300;400;500&family=Fira+Code:wght@400&display=swap">
<style>
{TOK}
{THEME}
{COMP}
/* ---- state simulation for the Anatomy stage: every :hover / :focus / :active rule of components.css, re-emitted on .sim-hover / .sim-focus / .sim-active (generated) ---- */
{SIM}
{CHROME}
</style>
</head>
<body>
<div class="doc-app">
<aside class="doc-sidebar" id="sidebar" aria-label="Design system navigation">
<div class="doc-brand"><span class="doc-brand-name">CarloFrinolli</span><span class="doc-brand-meta">v{VERSION} · design system</span></div>
{nav}
<div class="doc-sidebar-foot">Build 2026.10 · Carlo Frinolli</div>
</aside>
<div class="doc-scrim" id="scrim" aria-hidden="true"></div>
<main class="doc-main" id="main">
<div class="doc-topbar"><button class="btn btn-ghost btn-sm doc-menu" type="button" id="menu" aria-label="Toggle navigation" aria-expanded="false" aria-controls="sidebar">Menu</button><nav aria-label="Breadcrumb"><ol class="breadcrumb"><li>CarloFrinolli</li><li class="breadcrumb-sep" aria-hidden="true">/</li><li id="crumb" aria-current="page">Overview</li></ol></nav></div>
{"".join(s[5] for s in SECTIONS)}
<footer class="doc-footer"><span>CarloFrinolli design system · v{VERSION} · 2026.10.19</span><span>Licensed MIT</span></footer>
</main>
</div>
<script>{JS}</script>
</body>
</html>
'''
(ROOT / "index.html").write_text(page, encoding="utf-8")
print(len(page), "bytes", len(SECTIONS), "sections")
