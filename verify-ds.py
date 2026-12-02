#!/usr/bin/env python3
"""CarloFrinolli — design system gate. Deterministic, stdlib only, no network.

Run from the package root:  python3 verify-ds.py
Prints one table, exits 1 on any failure. Six checks:
  a  components.css carries no hex / px / rem / ms literal outside comments and @media widths
  b  every var(--x) read by components.css and theme.css is declared in tokens.css or theme.css
  c  every token tokens.css declares is read at least once, or sits in its verify-allow-unused list
  d  the DESIGN.md component registry and the class selectors of components.css name the same set
  e  the three load-bearing colour pairs reach WCAG AA (4.5 : 1)
  f  containers are rules (C9): a class of the Containers row is in no other registry row, and a
     class named like a container (-grid -row -region -stack -scroll -group) sits only in that row,
     unless it is a wrapper with behaviour listed in CONTAINER_LIKE below, with its reason
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).parent
TOKENS = (ROOT / "styles" / "tokens.css").read_text(encoding="utf-8")
THEME = (ROOT / "styles" / "theme.css").read_text(encoding="utf-8")
COMPONENTS = (ROOT / "styles" / "components.css").read_text(encoding="utf-8")
DESIGN = (ROOT / "DESIGN.md").read_text(encoding="utf-8")

RESULTS = []


def strip_comments(css):
    return re.sub(r"/\*[\s\S]*?\*/", "", css)


def declared(css):
    """Custom properties declared in a stylesheet (outside comments)."""
    return set(re.findall(r"(--[a-z0-9-]+)\s*:", strip_comments(css)))


def used(css):
    return set(re.findall(r"var\(\s*(--[a-z0-9-]+)", strip_comments(css)))


def selectors(css):
    """Selector text before every `{`, skipping at-rule preludes."""
    out, buf = [], ""
    for ch in strip_comments(css):
        if ch == "{":
            sel = buf.strip()
            if sel and not sel.startswith("@"):
                out.append(sel)
            buf = ""
        elif ch in "};":
            buf = ""
        else:
            buf += ch
    return out


def check_a():
    body = strip_comments(COMPONENTS)
    body = re.sub(r"@media[^{]*\{", "{", body)          # a width in a media prelude is the breakpoint token's value
    hexes = re.findall(r"#[0-9a-fA-F]{3,8}\b", body)
    units = re.findall(r"(?<![\w-])-?\d*\.?\d+(?:px|rem|em|ms|s)\b", body)
    bad = hexes + units
    return (not bad, f"{len(bad)} literal(s)" + (": " + ", ".join(sorted(set(bad))[:8]) if bad else ""))


def check_b():
    have = declared(TOKENS) | declared(THEME)
    missing = sorted((used(COMPONENTS) | used(THEME)) - have)
    return (not missing, f"{len(missing)} unresolved" + (": " + ", ".join(missing[:8]) if missing else ""))


def check_c():
    allow_m = re.search(r"verify-allow-unused[\s\S]*?(?=\*/)", TOKENS)
    allow = set(re.findall(r"--[a-z0-9-]+", allow_m.group(0))) if allow_m else set()
    reads = used(TOKENS) | used(THEME) | used(COMPONENTS)
    unused = []
    for tok in sorted(declared(TOKENS)):
        base = tok[:-4] if tok.endswith("-rgb") else tok
        twin = base + "-rgb"
        if tok in reads or twin in reads or base in reads or base in allow:
            continue
        unused.append(tok)
    return (not unused, f"{len(unused)} unused, unlisted" + (": " + ", ".join(unused[:8]) if unused else ""))


def check_d():
    m = re.search(r"### § 3\.0 Component registry([\s\S]*?)\n### ", DESIGN)
    if not m:
        return (False, "registry section not found")
    rows = [ln for ln in m.group(1).splitlines() if ln.startswith("| ") and "`" in ln]
    reg = set()
    for ln in rows:
        cells = ln.split("|")
        if len(cells) >= 6:  # the five-column registry, not the three-column state key above it
            reg |= set(re.findall(r"\.([a-zA-Z][\w-]*)", " ".join(re.findall(r"`([^`]*)`", cells[2]))))
    css = set()
    for sel in selectors(COMPONENTS):
        css |= set(re.findall(r"\.([a-zA-Z][\w-]*)", sel))
    only_reg, only_css = sorted(reg - css), sorted(css - reg)
    ok = not only_reg and not only_css
    msg = f"{len(reg)} in registry, {len(css)} in CSS"
    if only_reg:
        msg += " · registry only: " + ", ".join(only_reg[:8])
    if only_css:
        msg += " · CSS only: " + ", ".join(only_css[:8])
    return (ok, msg)


def resolve(name, table, depth=0):
    val = table.get(name, "")
    m = re.fullmatch(r"var\(\s*(--[a-z0-9-]+)\s*\)", val.strip())
    return resolve(m.group(1), table, depth + 1) if m and depth < 10 else val.strip()


def luminance(hex6):
    def ch(c):
        c /= 255
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (int(hex6[i:i + 2], 16) for i in (0, 2, 4))
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)


def contrast(a, b):
    la, lb = luminance(a), luminance(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def check_e():
    table = dict(re.findall(r"(--[a-z0-9-]+)\s*:\s*([^;]+);", strip_comments(TOKENS)))
    pairs = [("--ink", "--ground"), ("--accent", "--ground"), ("--ink-on-accent", "--accent"), ("--danger", "--ground")]  # --danger joined 2026-12-02 (owner approval): 4.5 : 1 on the ground
    flagged = [("--placeholder-ink", "--ground")]  # kept below AA by decision; reported, never failing (DESIGN.md § Flagged pairs)
    fails, report = [], []
    for fg, bg in pairs:
        h = []
        for n in (fg, bg):
            v = resolve(n, table).lstrip("#")
            h.append(v * 2 if len(v) == 3 else v)
        ratio = contrast(h[0], h[1])
        report.append(f"{fg}/{bg} {ratio:.2f}")
        if ratio < 4.5:
            fails.append(fg)
    for fg, bg in flagged:
        h = []
        for n in (fg, bg):
            v = resolve(n, table).lstrip("#")
            h.append(v * 2 if len(v) == 3 else v)
        report.append(f"flagged {fg}/{bg} {contrast(h[0], h[1]):.2f}")
    return (not fails, " · ".join(report))


CONTAINER_SUFFIX = re.compile(r"-(grid|row|region|stack|scroll|group)$")
CONTAINER_LIKE = {  # named like a container, but a part with behaviour of its component (C9): the reason is the licence
    "nav-lang-group": "the language button and its list: it binds aria-controls and places the menu under its button",
}


def registry_rows():
    m = re.search(r"### § 3\.0 Component registry([\s\S]*?)\n### ", DESIGN)
    rows = []
    for ln in (m.group(1).splitlines() if m else []):
        cells = ln.split("|")
        if ln.startswith("| ") and "`" in ln and len(cells) >= 6:
            rows.append((cells[1].strip(), re.findall(r"\.([a-zA-Z][\w-]*)", " ".join(re.findall(r"`([^`]*)`", cells[2])))))
    return rows


def check_f():
    rows = registry_rows()
    cont = next((set(c) for n, c in rows if n.startswith("Containers")), None)
    if cont is None:
        return (False, "no Containers row in the registry")
    bad = []
    for name, classes in rows:
        if name.startswith("Containers"):
            continue
        for c in classes:
            if c in cont:
                bad.append(f"{c} (a container) in {name}")
            elif CONTAINER_SUFFIX.search(c) and not c.startswith("is-") and c not in CONTAINER_LIKE:
                bad.append(f"{c} in {name}: named like a container")
    if bad:
        return (False, "; ".join(bad[:4]))
    return (True, f"{len(cont)} rules in the Containers row, none elsewhere · {len(CONTAINER_LIKE)} wrapper with behaviour licensed")


CHECKS = [
    ("a", "no literal in components.css", check_a),
    ("b", "every var() resolves", check_b),
    ("c", "every token is read or allowlisted", check_c),
    ("d", "registry and CSS name the same classes", check_d),
    ("e", "colour pairs reach AA", check_e),
    ("f", "containers are rules (C9)", check_f),
]

if __name__ == "__main__":
    width = max(len(t) for _, t, _ in CHECKS)
    failed = 0
    print(f"{'id':<3} {'check':<{width}}  result  detail")
    for cid, title, fn in CHECKS:
        try:
            ok, detail = fn()
        except Exception as exc:  # a crashed check is a failed check
            ok, detail = False, f"error: {exc}"
        failed += not ok
        print(f"{cid:<3} {title:<{width}}  {'pass' if ok else 'FAIL':<6}  {detail}")
    print(f"{len(CHECKS) - failed} of {len(CHECKS)} checks pass")
    sys.exit(1 if failed else 0)
