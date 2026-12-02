# CarloFrinolli — HTML reference · v1.0.0

The class list of `styles/components.css` and one example per component. Read after `DESIGN.md`. Every class below is in the component registry; a class not here does not exist.

## Load

```html
<link rel="stylesheet" href="styles/tokens.css">
<link rel="stylesheet" href="styles/theme.css">
<link rel="stylesheet" href="styles/components.css">
```

## Class list

| Component | Origin | Classes |
|---|---|---|
| Button | evidenced | `.btn` · `.btn-primary` `.btn-filled` `.btn-ghost` · `.btn-sm` `.btn-lg` · `.on-accent` |
| Type roles (roles, not components) | role | `.h1` `.h2` `.h3` `.eyebrow` `.eyebrow-mono` `.kicker` · `.lead` `.lead.is-accent` `.text` `.text-small` `.text-muted` `.caption` `.caption-mono` · `.quote` `.pull-quote` `.serif` · `.kpi-value` `.stats-value` `.kpi-trend` `.kpi-comparison` `.stats-label` `.stats-icon` — they give text its voice inside a component or a container (DESIGN.md § Typography · Roles in markup) |
| Card | evidenced | `.card` `.card-eyebrow` `.card-title` `.card-kicker` `.card-body` `.card-media` `.card-caption` `.card-heading` `.card-text` `.card-ruled` · `.card-numeral-num` · `.card-stacked` · `.card-gallery` `.card-gallery-media` `.card-gallery-text` `.card-gallery-lead` `.card-gallery-title` · `.card-article` |
| Accordion | evidenced | `.card-accordion` `.card-accordion-icon` |
| Timeline | evidenced | `.card-timeline` `.card-timeline-num` |
| Form controls | evidenced | `.field` `.label` `.label-sm` `.help` `.help.is-error` `.input` `.input-strong` `.textarea` (+ `.textarea-wrap` `.textarea-count` `.textarea-status` for a field with `maxlength`; the host writes `n / max`, `.is-full` at the limit, and `n / max` in the live `.textarea-status` only at the limit) `.select` `.select-label` `.select-help` · `.check` `.radio` `.check-option` `.radio-option` `.check-help` `.radio-help` |
| Select · listbox | authored (the select) | `.select-wrap` `.select-trigger` `.select-value` `.select-menu` `.select-option` `.select-check` `.is-active` |
| Text input · search | derived | `.search-field` `.search-icon` `.search-input` |
| Header / Nav | evidenced | `.navbar-mobile-top` `.nav-brand` `.nav-end` `.nav-lang` `.nav-lang-chevron` `.nav-toggle` · `.navbar` `.nav-link` `.navbar-mobile-menu` |
| Footer | evidenced | `.footer` · `.footer-top` (`.footer-nav` `.footer-link` · `.footer-start` `.footer-brand` `.footer-brand-lead` `.footer-brand-name` `.footer-brand-tag` `.footer-find`) · `.footer-bottom` (`.footer-social` `.footer-social-link` `.footer-legal`) |
| Notice bar | evidenced | `.notice` `.notice-text` `.notice-title` `.notice-body` `.notice-actions` `.notice-scrim` `.notice-reopen`, inside the `.notice-layer` rule; actions `.btn-primary.on-accent` then `.btn-ghost.on-accent` |
| Crawler | evidenced | `.crawler` `.crawler-track` `.crawler-text` (twice, the second `aria-hidden`) `.crawler-hover` `.crawler-links` `.crawler-link` `.crawler-social` `.crawler-social-link` |
| Progress | mentioned · authored | `.progress` `.progress-label` `.progress-track` `.progress-fill` `.progress-value` · `role="progressbar"`; under a section title: the `.progress-block` rule |
| Containers (rules, not components) | rule | `.section` `.section-ground` `.section-tall` `.section-hero` `.is-centered` `.media-well` · `.card-grid` `.card-gallery-grid` `.card-actions` · `.btn-round-row` · `.avatar-group` · `.toast-region` · `.skeleton-stack` · `.table-scroll` · `.notice-layer` · `.kpi` `.stats` `.kpi-title` `.stats-title.is-ink` `.kpi-grid` `.stats-grid` — they place components and draw nothing; use them as written (DESIGN.md § Layout · Containers) |
| Link | evidenced | `.link` — a link inside running text: ink, an accent underline that turns ink on hover |
| Bookmark | evidenced (rendered) | `.bookmark` `.bookmark-panel` `.bookmark-title` `.bookmark-list` `.bookmark-item` `.is-sub` `.bookmark-link` |
| Badge | derived | `.badge` `.badge-filled` `.badge-accent` `.badge-muted` |
| Chip | derived | `.chip` `.chip-dismiss` |
| Alert | derived | `.alert` `.alert-title` `.alert-body` `.alert-success` `.alert-danger` `.alert-warning` |
| Toast | derived | `.toast` `.toast-body` `.toast-dismiss` `.toast-success` `.toast-danger` |
| Modal | derived | `.modal` `.modal-head` `.modal-title` `.modal-body` `.modal-foot` `.modal-close` |
| Drawer | derived | `.drawer` — on a `<dialog class="modal drawer">`: the modal anchored to the end side, with the modal's parts |
| Date picker · Empty state | derived (compositions) | no class of their own: `<input class="input" type="date">` in a `.field`; `.section.is-centered` + `.h3` + `.text` + one button |
| Tooltip | derived | `.tooltip-wrap` `.tooltip` |
| Popover | derived | `.popover` `.popover-title` `.popover-body` |
| Switch | derived · authored (the owner asked) | `.switch` — a pill edged in ink, filled with the accent when on; `role="switch"` on the input |
| Slider | derived · authored (the owner asked) | `.slider` `.slider-head` `.slider-value` `.slider-input` `.slider-scale` · fill via `--slider-fill`, set by the page from the value |
| Swatch | derived | `.swatch` `.swatch-tile` `.swatch-tile-fill` `.swatch-tile-meta` `.swatch-tile-name` `.swatch-tile-hex` · fill via `--sw` |
| Tabs | derived | `.tabs` `.tab` `.tab-panel` |
| Table | derived | `.table` `.is-num` |
| Avatar | evidenced (round); sizes, ink initials derived | `.avatar` `.avatar-sm` `.avatar-lg` `.avatar-img` |
| Skeleton | canonical (shape, pulse) · authored (fill, L10) | `.skeleton-line` `.skeleton-line.is-short` `.skeleton-circle` `.skeleton-block` |
| Loader | derived · authored (the owner asked) | `.loader` `.loader-mark` `.loader-label` `.loader-lg` `.loader-xl` · the motion is the file `assets/loader.svg` in a `<picture>` that swaps `assets/mark.svg` under reduced motion · `--s-12` is the floor |
| Divider | derived | `.divider` `.divider-vertical` `.divider-label` |
| Pagination | derived | `.pagination` `.pagination-list` `.pagination-link` `.pagination-gap` |
| Breadcrumb | evidenced | `.breadcrumb` `.breadcrumb-sep` |
| Rotator | evidenced; a11y warning (reduced motion, no pause) | `.rotator` `.rotator-list` `.is-2` … `.is-8` |
| Round button | canonical | `.btn-round` `.btn-round.is-float` `.btn-round.is-filled` (the cookie button, with `.notice-reopen`) |
| Icon button | derived | `.btn-icon` |

## One example per component

### Button

```html
<a class="btn btn-primary" href="/work">See the work</a>
<button class="btn btn-filled" type="submit">Send</button>
<button class="btn btn-primary btn-lg" type="button">Get in touch</button>
<button class="btn btn-ghost" type="button">Read more</button>
<a class="btn btn-ghost" href="/notes">All notes</a>
<button class="btn btn-primary btn-sm" type="button">Tag</button>
<button class="btn btn-primary" type="button" disabled>Unavailable</button>
```

### Type roles

```html
<p class="eyebrow">Before the title</p>
<h1 class="h1">Title</h1>
<p class="kicker">After the title</p>
<p class="lead">The lede, the first claim of a block.</p>
<p class="lead is-accent">The lede in the accent.</p>
<p class="text">Running text in Open Sans 300.</p>
<p class="text-small text-muted">Metadata.</p>
<p class="eyebrow-mono">Case study 04</p>
<blockquote class="quote">A centred serif quotation.</blockquote>
<p class="pull-quote">A pull quote in the case-study size.</p>
<p class="serif">The serif paragraph of a list card.</p>
```

### Card

```html
<div class="card-gallery-grid">
  <a class="card-gallery" href="/case-study/one" aria-labelledby="one-lead one-tags one-title">
    <img class="card-gallery-media" src="cover.jpg" alt="What the image shows" width="400" height="300">
    <div class="card-gallery-text">
      <p class="card-gallery-lead"><span id="one-lead">The lead line</span><br><strong id="one-tags">TAG · TAG · TAG</strong></p>
      <p class="card-gallery-title" id="one-title">Title</p>
    </div>
  </a>
</div>
<div class="card-grid">
  <article class="card">
    <p class="card-eyebrow eyebrow">2024 · Research</p>
    <h3 class="card-title h3">Title</h3>
    <p class="card-kicker kicker">Client</p>
    <img class="card-media" src="cover.jpg" alt="What the image shows">
    <p class="card-caption caption">Caption</p>
    <p class="card-body text-small">Body.</p>
    <div class="card-actions"><a class="btn btn-primary" href="/work/one">Open</a><a class="btn btn-ghost btn-lg" href="/work/one#details">Details</a></div>
  </article>
</div>
<article class="card card-stacked"><h3 class="h3">Stacked</h3><p class="text-small">A 2px edge, accent from 700px.</p></article>
<article class="card card-article"><h3 class="h3">Article</h3><p class="text-small">The hard ink offset.</p></article>
```

### Accordion

```html
<details class="card card-accordion">
  <summary>Question <span class="card-accordion-icon">+</span></summary>
  <p class="text">Answer.</p>
</details>
<details class="card card-accordion">
  <summary>Another question <span class="card-accordion-icon">+</span></summary>
  <p class="text">Another answer.</p>
</details>
```

### Timeline

```html
<article class="card card-timeline">
  <span class="card-timeline-num">01</span>
  <h3 class="h3">Step</h3>
  <p class="text-small">What happens.</p>
</article>
<article class="card card-timeline">
  <span class="card-timeline-num">02</span>
  <h3 class="h3">Next step</h3>
  <p class="text-small">What happens next.</p>
</article>
```

### Form controls

```html
<label class="search-field"><svg class="search-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.75"/><path d="M13.5 13.5l-3.1-3.1"/></svg><input class="search-input" type="search" placeholder="Search" aria-label="Search"></label>
<!-- native: the same closed box, where a script cannot run -->
<div class="field">
  <label class="select-label" for="topic">Topic</label>
  <p class="select-help">I can be useful in</p>
  <select class="select" id="topic"><option>Design</option><option>Code</option></select>
</div>
<!-- the select: the listbox (authored, visual coherence) -->
<div class="field">
  <span class="select-label" id="t-l">Topic</span>
  <div class="select-wrap">
    <button class="select select-trigger" type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="t-l t-v" aria-controls="t-m"><span class="select-value" id="t-v">Design</span></button>
    <ul class="select-menu" role="listbox" id="t-m" aria-labelledby="t-l" hidden>
      <li class="select-option" role="option" aria-selected="true"><span>Design</span><svg class="select-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12.5l3 3 7-7.5"/></svg></li>
      <li class="select-option" role="option" aria-selected="false"><span>Code</span><svg class="select-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12.5l3 3 7-7.5"/></svg></li>
    </ul>
  </div>
</div>
<div class="field">
  <label class="label" for="email">Email</label>
  <p class="help" id="email-help">Where the answer goes.</p>
  <input class="input" id="email" type="email" aria-describedby="email-help">
</div>
<div class="field">
  <label class="label label-sm" for="msg">Message</label>
  <textarea class="textarea" id="msg" rows="4"></textarea>
</div>
<!-- with a limit: the count is visible and not live; the status is the live region, written only at the limit -->
<div class="field">
  <label class="label label-sm" for="bio">Bio</label>
  <span class="textarea-wrap">
    <textarea class="textarea" id="bio" maxlength="280" aria-describedby="bio-count"></textarea>
    <span class="textarea-count" id="bio-count">0 / 280</span>
    <span class="textarea-status" aria-live="polite"></span>
  </span>
</div>
<div class="field">
  <label class="select-label" for="topic">Topic</label>
  <select class="select" id="topic"><option>Design</option><option>Code</option></select>
</div>
<div class="field">
  <label class="label" for="bad">Name</label>
  <input class="input" id="bad" aria-invalid="true" aria-describedby="bad-help">
  <p class="help is-error" id="bad-help">A name is required.</p>
</div>
<!-- the textarea and the select take the same error: aria-invalid on the control, the fault in .help.is-error -->
<div class="field">
  <label class="label label-sm" for="msg-bad">Message</label>
  <textarea class="textarea" id="msg-bad" rows="4" aria-invalid="true" aria-describedby="msg-bad-help"></textarea>
  <p class="help is-error" id="msg-bad-help">A message is required.</p>
</div>
<div class="field">
  <label class="select-label" for="topic-bad">Topic</label>
  <select class="select" id="topic-bad" aria-invalid="true" aria-describedby="topic-bad-help"><option>Design</option><option>Code</option></select>
  <p class="help is-error" id="topic-bad-help">A topic is required.</p>
</div>
<!-- the help line of a group sits under its legend and describes the fieldset -->
<fieldset class="check" aria-describedby="ch-help"><legend class="label">Channels</legend>
  <p class="check-help" id="ch-help">Where the news arrives.</p>
  <label class="check-option"><input type="checkbox" name="ch" value="mail"> Mail</label>
  <label class="check-option"><input type="checkbox" name="ch" value="rss"> RSS</label>
</fieldset>
<fieldset class="radio" aria-describedby="sz-help"><legend class="label">Size</legend>
  <p class="radio-help" id="sz-help">One only.</p>
  <label class="radio-option"><input type="radio" name="sz" value="s" checked> Small</label>
  <label class="radio-option"><input type="radio" name="sz" value="l"> Large</label>
</fieldset>
```

### Header / Nav

```html
<!-- The top bar, at every width: the brand, the language, the menu icon -->
<header class="navbar-mobile-top">
  <div class="nav-end">
    <div class="nav-lang-group"><button class="nav-lang" type="button" aria-expanded="false" aria-controls="lang-list" aria-label="IT, language">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2m6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56M12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96M4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56m2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8M12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96M14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2m.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56M16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2z"/></svg>IT<svg class="nav-lang-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"/></svg>
    </button><ul class="nav-lang-menu" id="lang-list" aria-label="Language"><li><a class="nav-lang-item" href="/en" lang="en" hreflang="en">EN</a></li><li><a class="nav-lang-item" href="/it" lang="it" hreflang="it" aria-current="true">IT</a></li></ul></div>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menu"><span></span><span></span></button>
  </div>
  <a class="nav-brand" href="/"><img src="assets/mark-ink.svg" alt="">Carlo Frinolli</a>
</header>
<!-- The menu, over the page; the toggle sets aria-expanded="true" (the bars turn into an X) and shows it -->
<nav class="navbar" id="menu" aria-label="Main" hidden>
  <a class="nav-link" href="/">Home</a>
  <a class="nav-link" href="/about-me">About me</a>
  <a class="nav-link" href="/contact">Contact</a>
</nav>
```

### Footer

```html
<footer class="footer">
  <div class="footer-top">
    <nav class="footer-nav" aria-label="Footer"><a class="footer-link" href="/">Home page</a><a class="footer-link" href="/contact">Contact me</a></nav>
    <div class="footer-start">
      <a class="footer-brand" href="/"><span class="footer-brand-lead">So, this was</span><span class="footer-brand-name">Carlo<br>Frinolli</span><span class="footer-brand-tag">Design visionary</span></a>
      <p class="footer-find">Find me on the interwebs</p>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="footer-social"><a class="footer-social-link" href="mailto:hello@example.com" aria-label="Mail"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3z"/></svg></a></div>
    <p class="footer-legal">© 2002 - 2026 - CarloFrinolli - <a href="/privacy">Privacy Policy</a></p>
  </div>
</footer>
```

### Notice banner

```html
<div class="notice-layer">
  <div class="notice-scrim"></div>
  <section class="notice" aria-labelledby="notice-title">
    <div class="notice-text">
      <h2 class="notice-title" id="notice-title">We use cookies</h2>
      <p class="notice-body">This site uses technical cookies and, with your consent, profiling cookies.</p>
    </div>
    <div class="notice-actions">
      <button class="btn btn-primary on-accent" type="button">Accept all</button>
      <button class="btn btn-ghost on-accent" type="button">Reject all</button>
      <button class="btn btn-ghost on-accent" type="button">Customise</button>
    </div>
  </section>
</div>
```

### Progress

```html
<div class="progress" role="progressbar" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" aria-label="Draft">
  <span class="progress-label">Draft</span><div class="progress-track"><div class="progress-fill" style="width:64%"></div></div><span class="progress-value">64 %</span>
</div>
```

Under its own section title, the `.progress-block` rule wraps it:

```html
<section class="progress-block"><h3 class="progress-title">Progress</h3>
  <div class="progress" role="progressbar" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" aria-label="Draft">
    <span class="progress-label">Draft</span><div class="progress-track"><div class="progress-fill" style="width:64%"></div></div><span class="progress-value">64 %</span>
  </div>
</section>
```

### Crawler

```html
<div class="crawler">
  <div class="crawler-track">
    <p class="crawler-text">`#^ The line that moves</p>
    <p class="crawler-text" aria-hidden="true">`#^ The line that moves</p>
  </div>
  <div class="crawler-hover">
    <p class="crawler-links"><a class="crawler-link h3" href="/process">See the process</a> <span class="h3">or</span> <a class="crawler-link h3" href="/contact">write me a line</a></p>
    <div class="crawler-social"><a class="crawler-social-link" href="mailto:hello@example.com" aria-label="Mail"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3z"/></svg></a></div>
  </div>
</div>
```

### KPI and statistics (a container rule holding type roles)

```html
<section class="kpi"><h3 class="kpi-title">Reach</h3><div class="kpi-grid"><div><p class="kpi-value">12 400</p><p class="kpi-trend">+8 % this month</p></div></div></section>
```

### Section shell

```html
<section class="section section-ground"><h2 class="h2">A section</h2></section>
<section class="section is-centered"><h2 class="h2">A centred section</h2><p class="lead">The text of the section and of its direct children is centred.</p></section>
<div class="media-well"><img src="figure.png" alt="The figure"></div>
```

### Badge · Chip

```html
<span class="badge">Live</span> <span class="badge badge-filled">Featured</span> <span class="badge badge-accent">Shipped</span> <span class="badge badge-muted">Archive</span>
<button class="chip" type="button" aria-pressed="true">Design systems</button>
<span class="chip">Tooling <button class="chip-dismiss" type="button" aria-label="Remove Tooling">×</button></span>
```

### Alert · Toast

```html
<div class="alert alert-success" role="status"><p class="alert-title">Sent</p><p class="alert-body">The message is on its way.</p></div>
<div class="toast-region" aria-live="polite">
  <div class="toast" role="status"><div class="toast-body"><p class="alert-title">Saved</p><p>Your note is kept.</p></div><button class="toast-dismiss" type="button" aria-label="Dismiss">×</button></div>
</div>
```

### Modal

```html
<dialog class="modal" id="dlg" aria-labelledby="dlg-title">
  <div class="modal-head"><h2 class="modal-title" id="dlg-title">Delete this note?</h2><button class="modal-close" type="button" aria-label="Close" onclick="dlg.close()">×</button></div>
  <div class="modal-body">The note and its drafts are removed.</div>
  <div class="modal-foot"><button class="btn btn-ghost" type="button" onclick="dlg.close()">Cancel</button><button class="btn btn-primary" type="button">Proceed</button></div>
</dialog>
```

### Drawer

```html
<button class="btn btn-primary" type="button" onclick="drw.showModal()">Open filters</button>
<dialog class="modal drawer" id="drw" aria-labelledby="drw-title">
  <div class="modal-head"><h2 class="modal-title" id="drw-title">Filters</h2><button class="modal-close" type="button" aria-label="Close" onclick="drw.close()">×</button></div>
  <div class="modal-body">
    <div class="field">
      <label class="select-label" for="drw-topic">Topic</label>
      <select class="select" id="drw-topic"><option>Design</option><option>Code</option></select>
    </div>
  </div>
  <div class="modal-foot"><button class="btn btn-ghost" type="button" onclick="drw.close()">Cancel</button><button class="btn btn-primary" type="button" onclick="drw.close()">Proceed</button></div>
</dialog>
```

The Modal, anchored to the end side: same parts, same `showModal()`; Escape, the focus trap and the return of focus are the browser's. For a menu or filters that enter from the side; a choice that blocks the page is a Modal.

### Empty state

```html
<section class="section is-centered">
  <h3 class="h3">No results</h3>
  <p class="text">Try another search.</p>
  <button class="btn btn-primary" type="button">Clear search</button>
</section>
```

A composition, no class of its own: what is empty, what to do, one button.

### Date picker

```html
<div class="field">
  <label class="label" for="when">Date</label>
  <input class="input" id="when" type="date">
</div>
```

The browser's own date field in the input's box; no calendar of the system's. Help, error and disabled are the input's.

### Popover

Not modal: the `popover` attribute and a `popovertarget` button; the browser closes it on a click outside and on Escape. For what the reader reads or compares, never for a blocking choice (Modal) or a glyph's name (Tooltip).

```html
<button class="btn btn-ghost btn-sm" type="button" popovertarget="pop-1">Details</button>
<div class="popover" id="pop-1" popover>
  <p class="popover-title">Arbitrated</p>
  <p class="popover-body">Two readings of the site disagree; the system follows the rendered page.</p>
</div>
```

### Tooltip · Tabs

```html
<span class="tooltip-wrap"><button class="btn btn-ghost btn-sm" type="button" aria-describedby="tip-1">?</button><span class="tooltip" role="tooltip" id="tip-1">Opens in a new tab</span></span>
<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true" aria-controls="p1" id="t1">Anatomy</button><button class="tab" role="tab" aria-selected="false" aria-controls="p2" id="t2" tabindex="-1">Code</button></div>
<div class="tab-panel" role="tabpanel" id="p1" aria-labelledby="t1">Anatomy</div>
<div class="tab-panel" role="tabpanel" id="p2" aria-labelledby="t2" hidden>Code</div>
```

### Table · Avatar · Skeleton · Divider

```html
<div class="table-scroll"><table class="table"><thead><tr><th>Project</th><th>Year</th><th class="is-num">Weeks</th></tr></thead><tbody><tr><td>Potion</td><td>2024</td><td class="is-num">12</td></tr></tbody></table></div>
<span class="avatar" role="img" aria-label="Dana Vale">DV</span>
<div class="avatar-group"><span class="avatar" role="img" aria-label="Dana Vale">DV</span><span class="avatar" role="img" aria-label="Ivo Mar">IM</span></div>
<div class="skeleton-stack" role="status" aria-busy="true" aria-label="Loading"><div class="skeleton-line"></div><div class="skeleton-line is-short"></div><div class="skeleton-block"></div></div>
<hr class="divider">
<div class="divider-label">Earlier</div>
```

### Link

```html
<p class="text">Read <a class="link" href="/source">the source</a> before the summary.</p>
<p class="text">Read <a class="link" href="/source" aria-disabled="true">the source</a> before the summary.</p> <!-- disabled: the page stops the click -->
```

### Pagination · Breadcrumb

```html
<nav class="pagination" aria-label="Pages"><ul class="pagination-list"><li><a class="pagination-link" href="?p=1" aria-current="page">1</a></li><li><a class="pagination-link" href="?p=2">2</a></li><li><a class="pagination-link" href="?p=3">3</a></li><li><a class="pagination-link" href="?p=4">4</a></li><li><a class="pagination-link" href="?p=5">5</a></li><li><a class="pagination-link" href="?p=2" rel="next" aria-label="Next page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></a></li></ul></nav>
<nav aria-label="Breadcrumb"><ol class="breadcrumb"><li><a href="/">Home</a></li><li class="breadcrumb-sep" aria-hidden="true">/</li><li><a href="/work">Work</a></li><li class="breadcrumb-sep" aria-hidden="true">/</li><li aria-current="page">Potion</li></ol></nav>
```

### Round button · Icon button

```html
<div class="btn-round-row"><a class="btn-round" href="https://www.linkedin.com/sharing/share-offsite/?url=…" aria-label="Share on LinkedIn"><svg aria-hidden="true">…</svg></a><button class="btn-round" type="button" aria-label="Copy link"><svg aria-hidden="true">…</svg></button></div>
<button class="btn-round is-float" type="button" aria-label="Scroll to top"><svg aria-hidden="true">…</svg></button>
<button class="btn-icon" type="button" aria-label="Copy link"><svg aria-hidden="true">…</svg></button>
```

The round one is the site's; `.btn-icon` is the square, derived sibling. Every icon button has `aria-label`. Disabled, as the button: `disabled` on a `<button>`; a round button that is a link, and `.link`, take `aria-disabled="true"` and the page stops the click.

### Rotator

```html
<h1 class="h1">Carlo <span class="rotator"><span class="rotator-list is-5"><span>builds</span><span>hacks</span><span>ships</span><span>mentors</span><span>foresees</span><span aria-hidden="true">builds</span></span></span></h1>
```

The words are always uppercase (rule L9: the one-em window cuts a lowercase descender; `.rotator` sets it). The class `is-N` is the number of words (2 to 8); the list repeats the first word last, `aria-hidden`. It keeps playing under reduced motion and runs forever: both are flagged warnings, so the page adds a pause control.
