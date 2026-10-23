#!/usr/bin/env python3
"""Emit figma/carlofrinolli-figma.md from styles/tokens.css. Scratch tool, not a deliverable."""
import re, sys
from pathlib import Path

ROOT = Path(sys.argv[1])
css = (ROOT / "styles" / "tokens.css").read_text(encoding="utf-8")
root = css[css.index(":root {"):css.index("\n}\n", css.index(":root {"))]

decls = []
for m in re.finditer(r"(--[a-z0-9-]+)\s*:\s*([^;]+);(?:[ \t]*/\*\s*(.*?)\*/)?", root):
    decls.append((m.group(1), m.group(2).strip(), (m.group(3) or "").strip()))
table = {n: v for n, v, _ in decls}

# Responsive size ramp: the @media (min-width) :root blocks after the base :root
modes = {}
for bp in ("700", "1024"):
    m = re.search(r"@media \(min-width: " + bp + r"px\) \{\s*:root \{([\s\S]*?)\n  \}", css)
    if m:
        modes[bp] = dict(re.findall(r"(--font-[a-z0-9]+)\s*:\s*([^;]+);", m.group(1)))

def fig(name):
    """CSS custom property -> Figma Variable path."""
    n = name[2:]
    m = re.fullmatch(r"(vermilion|abyss|bone|mint|cobalt|gray)-(\d+)", n)
    if m: return f"color/{m.group(1)}/{m.group(2)}"
    if n in ("black", "transparent"): return f"color/{n}"
    if n.startswith("tint-") or n == "opacity-disabled": return "color/opacity/" + n.replace("tint-", "")
    if n in ("ground","ground-bar","ground-bar-mobile","ink","ink-muted","ink-faint","ink-on-accent","accent","accent-deep","accent-2","border","border-accent","border-accent-2","success","danger","warning","info","caption-ink","placeholder-ink","surface-wash","surface-raised","scrim","focus-ring","float-fill","float-fill-hover","border-soft"):
        return "color/role/" + n
    if n in ("font-display", "font-body", "font-serif", "font-mono"): return "type/family/" + n[5:]
    if n.startswith("font-"): return "type/size/" + n[5:]
    if n.startswith("t-"): return "type/role/" + n[2:]
    if n.startswith("fw-"): return "type/weight/" + n[3:]
    if n.startswith("lh-"): return "type/lineHeight/" + n[3:]
    if n.startswith("tr-"): return "type/tracking/" + n[3:]
    if n.startswith("s-"): return "spacing/" + n[2:]
    if n.startswith("content-max") or n in ("col-11", "nav-size") or n.startswith("bp-"): return "layout/" + n
    if n.startswith("z-"): return "layout/z/" + n[2:]
    if n.startswith("r-"): return "radius/" + n[2:]
    if n.startswith("bw-"): return "border/" + n[3:]
    if n.startswith("focus-"): return "border/focus/" + n[6:]
    if n.startswith("sh-"): return "shadow/" + n[3:]
    if n.startswith("blur-"): return "shadow/blur/" + n[5:]
    if n.startswith("d-"): return "motion/duration/" + n[2:]
    if n.startswith("ease-"): return "motion/easing/" + n[5:]
    if n == "transition-all": return "motion/transition/all"
    if n == "gradient-accent": return "color/gradient/accent"
    if n == "icon-chevron": return "icon/chevron"
    if n == "slider-fill": return "component/slider/fill"  # a runtime share the page sets from the value; carried for the record
    raise SystemExit("unmapped " + name)

def px(v):
    v = v.strip()
    if v.endswith("rem"): return f"{float(v[:-3]) * 16:g}"
    if v.endswith("px"): return v[:-2]
    if v.endswith("%"): return v
    return v

def alias(v):
    m = re.fullmatch(r"var\((--[a-z0-9-]+)\)", v)
    return fig(m.group(1)) if m else None

def row(name, value, comment):
    n = name[2:]
    a = alias(value)
    prov = "derived" if comment.startswith("DERIVED") else "evidenced"
    if n.startswith("tint-") or n == "opacity-disabled":
        typ, val = "Number", (a or value)
    elif re.fullmatch(r"#[0-9a-f]{3,6}", value):
        typ, val = "Color", value.upper() if len(value) == 7 else "#" + "".join(c * 2 for c in value[1:]).upper()
    elif value == "transparent":
        typ, val = "Color", "transparent (alpha 0)"
    elif a and n.startswith(("ground","ink","accent","border","success","danger","info","caption","placeholder","warning","surface","scrim","focus-ring","float")):
        typ, val = "Color (alias)", a
    elif value.startswith("rgb("):
        m = re.fullmatch(r"rgb\(var\((--[a-z0-9-]+)-rgb\)\s*/\s*var\((--[a-z0-9-]+)\)\)", value)
        typ, val = "Color (alias + alpha)", f"{fig(m.group(1))} at {fig(m.group(2))}"
    elif value.startswith("url("):
        typ, val = "Component (an icon, not a Variable)", "chevron 24 × 24 in color/bone/500 (Material expand_more)"
    elif value.startswith("linear-gradient"):
        typ, val = "Style (gradient, not a Variable)", "linear, to top right: color/vermilion/300 -> color/vermilion/900"
    elif n in ("font-display", "font-body", "font-serif", "font-mono"):
        typ, val = "String", value.split(",")[0].strip('"')
    elif n.startswith("t-"):
        typ, val = "Number (alias)", f"{a} ({px(table[value[4:-1]])})"
    elif n.startswith(("fw-", "lh-", "z-")):
        typ, val = "Number", value
    elif n.startswith(("font-", "s-", "r-", "bw-", "blur-", "tr-", "content-max", "col-11", "nav-size", "bp-")):
        typ, val = ("Number (alias)", a) if a else ("Number", px(value))
        if n.startswith("font-") and not a and all(name in modes.get(bp, {}) for bp in ("700", "1024")):
            val = f"{px(value)} / {px(modes['700'][name])} / {px(modes['1024'][name])} (modes base / md / lg)"
    elif n.startswith("focus-"):
        typ, val = "Number (alias)", f"{a} ({px(table[value[4:-1]])})"
    elif n.startswith("sh-"):
        typ = "Effect (drop shadow)"
        layers = []
        for layer in re.split(r",(?![^(]*\))", value):
            layer = layer.strip()
            inset = layer.startswith("inset")
            nums = [t.replace("px", "") for t in layer.split("rgb(")[0].replace("inset", "").split()]
            col = re.search(r"rgb\(var\((--[a-z0-9-]+)-rgb\)(?:\s*/\s*([\d.]+))?\)", layer)
            c = fig(col.group(1)) + (f" at {col.group(2)}" if col.group(2) else "")
            layers.append(("inner " if inset else "") + f"x {nums[0]} y {nums[1]} blur {nums[2]} spread {nums[3] if len(nums) > 3 else 0} {c}")
        val = " + ".join(layers)
    elif n.startswith("d-"):
        typ, val = "Number (ms)", f"{float(value[:-1]) * 1000:g}"
    elif n.startswith("ease-"):
        typ, val = "String", value
    elif n == "transition-all":
        typ, val = "String (alias)", "all motion/duration/quick motion/easing/standard"
    else:
        raise SystemExit("unhandled " + name)
    src = re.sub(r"\s+", " ", comment)
    return f"| `{fig(name)}` | `{name}` | {typ} | {val} | {prov} | {src} |"

sections = {
    "Color primitives": lambda n: fig(n).split("/")[1] in ("vermilion","abyss","bone","mint","cobalt","gray","black","transparent"),
    "Color roles": lambda n: fig(n).startswith(("color/role","color/opacity","color/gradient")),
    "Type": lambda n: fig(n).startswith("type/"),
    "Spacing": lambda n: fig(n).startswith(("spacing/", "layout/")),
    "Radius": lambda n: fig(n).startswith("radius/"),
    "Border": lambda n: fig(n).startswith("border/"),
    "Shadow": lambda n: fig(n).startswith("shadow/"),
    "Motion": lambda n: fig(n).startswith("motion/"),
}
out = []
out.append("# CarloFrinolli — Figma Variables spec · v1.0.0\n")
out.append("Generated from `styles/tokens.css` (every `:root` declaration, in file order). Regenerate on every release; never hand-edit. Direction is one-way: `tokens.css` → Figma. On conflict, `DESIGN.md` wins.\n")
out.append("**Conventions.** One Figma file, eight collections. One colour mode (the system is dark, single theme); the Type collection carries three modes, `base`, `md` (from 700px) and `lg` (from 1024px), because the size ramp is redeclared at each breakpoint: a `type/size/*` Variable lists its three values and the `type/role/*` aliases follow the frame's mode. The slash-separated name mirrors the token hierarchy; Figma renders `/` as a folder. An alias Variable points at the Variable named in its value. Lengths are in px (the source's rem × 16, since `html` sets no font-size). The `-rgb` twins of the colour primitives are not projected: Figma carries the triplet inside the Color. Durations are in ms. A gradient is not a Variable type in Figma: `--gradient-accent` becomes a colour style whose two stops are bound to the Variables named. Bind every fill, stroke, corner radius, padding, gap and effect on a generated node to a Variable; no raw values.\n")
out.append("| Collection | Variables |\n|---|---|")
counts = {}
body = []
for title, pred in sections.items():
    rows = [row(n, v, c) for n, v, c in decls if not n.endswith("-rgb") and n != "--sw" and pred(n)]  # --sw: the swatch's per-instance fill, not a variable
    counts[title] = len(rows)
    body.append(f"\n## {title}\n\n| Variable | Token | Type | Value | Provenance | Source |\n|---|---|---|---|---|---|\n" + "\n".join(rows))
for t, c in counts.items():
    out.append(f"| {t} | {c} |")
out.append(f"| **Total** | **{sum(counts.values())}** |")
out.extend(body)
out.append("\n## Component bindings\n\nThe component artboards bind to the role Variables, never to a primitive: a button's edge is `color/role/border-accent`, its label `color/role/accent`, its padding `spacing/2` and `spacing/6`, its corner `radius/none`; a card's edge is `color/role/border`; an input's edge `color/role/border-accent` at `border/1` with corner `radius/none`. Each artboard carries the state coverage of DESIGN.md § 3.0.1 (default · hover · focus · active · disabled, plus the component's own rows), one frame per state, named `component/variant/state`. Motion is not a Figma Variable type: `motion/duration/quick` and `motion/easing/standard` are carried as Numbers and Strings for a prototype's Smart Animate settings (150 ms, ease-in-out).\n")
(ROOT / "figma" / "carlofrinolli-figma.md").write_text("\n".join(out) + "\n", encoding="utf-8")
print(counts, sum(counts.values()))
