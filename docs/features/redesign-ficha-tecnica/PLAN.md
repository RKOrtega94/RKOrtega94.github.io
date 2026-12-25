# PLAN: Redesign "Ficha técnica" (numbered spec-sheet layout)

**Reference SPEC:** `docs/features/redesign-ficha-tecnica/SPEC.md`
**Reviewed spec version:** Approved, 2026-12-24 (Q1-Q10 resolved)
**Status:** Approved <!-- Draft | In review | Approved -->

<!-- FOR THE PERSON
Copy this template as PLAN.md next to the approved SPEC.md.
This document defines the technical solution. Once reviewed, the agent can
derive TASKS.md with tasks, dependencies and checks.
-->

<!-- FOR THE AGENT
- Read the approved SPEC.md, and the project instructions (CLAUDE.md).
  If a needed document is missing or the spec is not approved, say so before proceeding.
- Inspect the repository. Reference verified paths and distinguish new proposals.
- Propose a solution proportional to the scope and consistent with the project.
  Reuse what exists and justify new dependencies or architecture changes.
- Distinguish facts, confirmed decisions and proposals. Ask about unresolved
  decisions; ask few questions at a time and update the plan with the answers.
- Reference requirements and criteria by their ID, without copying the whole spec.
- If a decision changes behavior or scope, go back to the spec and ask for
  confirmation. Do not resolve a product doubt with a technical assumption.
- Keep these comments. Do not implement during planning.
- Ask for approval before marking the plan as Approved. Authorization
  to implement must be explicit; it is not inferred from the status of the documents.
-->

## Verified technical context

| File | Verified facts |
| --- | --- |
| `src/components/Home.astro` | Order Hero, Engage, Solutions, Experience, Stack, Contact (:18-23); footer is one line `© year name` (:25), so RF-13 footer already holds. |
| `src/components/Header.astro` | `nav` built from `Object.entries(t.nav)` (:8); popover `ul#site-menu` inline from 64rem; `ids` of the spy hardcoded `['trabajar','trabajo','stack','contacto']` (:40); spy skips a missing id (`if (el)`); CTA `.btn.cta` outside the popover; mobile bar = brand + CTA + lang + menu button (unchanged by this plan). |
| `src/components/Hero.astro` | root is `<section class="wrap hero">` (:23), so a full-bleed dot-grid needs an outer element. Secondary button `href="#trabajo"` (:31); LinkedIn/GitHub `rel="me"` list (:33-36); `Image` import (:2-3), `avatar` glob (:10-13; no `src/assets/avatar.*` exists, so initials render), `icons` glob + `moons` (:15-20), `.planet` markup (:38-54), planet/moons CSS (:66-97). |
| `src/components/Engage.astro` | `#trabajar` (:23); 3 cards `ul > li > article.card` (:25-42); `dl.offer` cards (:44-51); "Cómo empezamos" `h3` + `ol.start` (:52-64), CSS (:85-94); CV size by `statSync('public/cv-robinson-ortega.pdf')` (:17). |
| `src/components/Solutions.astro` | `#trabajo` (:22), `intro` paragraph (:25), `ul.cols` of 3 solutions (:26-75) with title button + `.go` cue (:33), `.visual` ratio 1024/500 (:135); AI = one outer `article#sol-ai` with `ul.ai` of `li.item` (:76-94); open source `li.card` (:97-106); local hover lift `.item` (:115-117, :125). Diagram scroll box with `min-width: 37.5rem` only below 64rem (:138-143). |
| `src/components/Experience.astro` | `#experiencia` (:17) already exists; `ol` with left border (:40), period `.85rem` mono (:41), `.dot` + sr-only "Actual" (:24-25), `parts()` highlight split (:8-13); guard `experience.length > 0`. |
| `src/components/Stack.astro`, `Contact.astro` | Stack `#stack` with `h2.section-title` (:24-26); Contact `#contacto` (:16), lead (:19), form gated by `showForm` (:11), mailto `.btn` (:44), email link (:45), LinkedIn/GitHub list (:46-49). WhatsApp link exists only in `Base.astro:80` (`waHref` :18). |
| `src/styles/global.css` | `--section-gap: 3.5rem` (:15), `--text-secondary` (:16), `--moon-*` tokens (:21-24, fallbacks :123,:126,:129); `.section-title` rules incl. amber `//` (:49-52), `.intro` (:51); global `.btn`, `.btn-ghost`, `.card`, `.sr-only` (:54-59); hero entrance targets `.hero .text > *` and `.hero .planet` (:135-141); scroll reveal on direct children of `.section .wrap` (:145-147); `--ease` (:68). |
| `src/i18n/ui.ts` | `nav` has 4 keys (:21, :73); `solutions`, `solutionsIntro`, `engageTitle`, `startTitle`, `experience`, `contact`, `moons`, `moonBot` (ES :26-27,:33-34,:39,:42,:44,:51); `ctaSecondary` "Ver trabajo" (:25); `downloadCv(kb)` (:50); `form.email` "Correo" (:55); `viewCode`, `newTab` exist. |
| `src/data/profile.ts`, `profile.en.ts` | `Solution.metric` only on `facturacion` ("1 código", :80) and `arquitectura` ("21 módulos", :118); `solutions` has exactly 3 items (:75-129; `factuware`/`salonware` are `apps`, not solutions); `Job` has `current`, `highlight` (:205-212), no `tags`; EN `experience` = ES spread + `experienceText` (en :174), so a new ES field reaches EN; EN `solutionText` carries `metric`. |
| Assets and docs | `src/assets/icons/bot.svg` is read only by Hero's glob; `TechIcons` (used by Solutions :5,:50,:87) stays. `docs/evidence.md` rows: 21 modules (:8), "de 2 minutos a 180 ms" (:40), card metrics (:44). `docs/design/palette.md` has 8 tokens; `--line` contrast 1.44 (decorative only). `git status`: the files above are already modified and uncommitted (`ui-ux-improvements` work); T-01 starts from that working tree. |
| Mockup `c-ficha-tecnica.html` | Values taken: hero grid `1.2fr .9fr` gap 56px, h1 104px/.95 tracking -.045em, dot-grid 24px at alpha .16, section header 44px, offer row `200px 1fr 1.2fr 190px` gap 28px, oss row `230px 1fr 250px 130px` gap 24px, timeline `230px 1fr` gap 30px, 6 cells with 1px borders. Not adopted: 11.5-14px text (below RF-13 15px), colours outside the palette (`#fff`, `#0e1424`, `#151e34`), window dots, mockup labels rejected by Q8, footer stack line, CV link in Contacto, nav at 12.5px. |

**Conventions:** plain CSS tokens in `:root`, scoped component styles, shared look in `global.css`; text in `ui.ts` and the two profile files in parallel; Astro 7, no new dependency (as in `ui-ux-improvements`).

## Proposed solution

Same component files, restyled and re-laid-out; no new route or dependency. New files only where reuse is real: `SectionHeader.astro` (5 call sites) and `Start.astro` (own numbered section, needed because Engage would otherwise render two sections). `ResultsPanel.astro` is created only if `Hero.astro` passes ~150 lines (estimate ~130, so inline).

**Sections, numbering and anchors (RF-01, RF-05).**
- `Home.astro` order: Hero, Solutions (`casos`), Engage (`servicios`), Experience (`experiencia`), Start (`empezamos`), Stack (un-numbered), Contact (`contacto`).
- `ui.ts` gets `sections(lang)`: ids `casos, servicios, experiencia?, empezamos, contacto` (`experiencia` only if `content[lang].experience.length > 0`), returning `{ n, id, label }` with `n` = index + 1 (no gap, SPEC "Data and rules"). `label` comes from `t.nav`, so nav item and `h2` share one string. Header and each section read it.
- `SectionHeader.astro` props `{ n, title, id, link?: { href, label, download? } }`: `<div class="sh">` with `<span class="meta" aria-hidden="true">01</span>` (decorative, outside the `h2` so its text is only the title), `<h2 id="{id}-title">`, optional right link; `border-bottom: 1px solid var(--line)`; `flex-wrap: wrap` so the CV link drops below the title at 390 px. Sections use `aria-labelledby="{id}-title"`. Only Experiencia passes `link`.
- Hairlines: `.section { border-top: 1px solid var(--line) }`, `.hero + .section { border-top: 0 }`, last section `border-bottom`.
- Old anchors: an empty `<span id="trabajo" aria-hidden="true">` as first child of `section#casos` (Solutions) and `<span id="trabajar" ...>` in `section#servicios` (Engage), outside `.wrap` so the reveal rule ignores them; the empty element works as a fragment target and `scroll-padding-top` applies. Internal links move to the new ids (Hero button `#casos`).
- Stack: keeps `#stack` and its marquee; the `h2` gets `.sr-only`; no number, no nav item (so the spy marks nothing while in the strip).

**Header (RF-01).** `nav` from `sections(lang)`; each item `<a><span class="num mono" aria-hidden="true">01</span> Casos</a>`, number cyan; link font mono `.8125rem`, padding `.5rem .625rem`; popover and active capsule styles unchanged. The spy script derives `ids` from the menu hrefs (no second list). Estimated width at 1024 px: brand 110 + 5 links ~560 + CTA 95 + lang 44 + gaps ~48 = ~860 px for ~956 px available: fits, verify in browser. 390 px bar is unchanged (brand, CTA, lang, menu button).

**Hero (RF-02, RF-03, RF-04, RF-14, RF-15).**
- Markup: `<section class="hero">` (full width, border-bottom, dot-grid) > `.wrap.hero-grid` with `.text` | `aside.results`. Grid `minmax(0,1.2fr) minmax(0,.9fr)`, gap `3.5rem` from 64rem; one column below, panel after the text. The `min-height` rule is dropped (content defines height); check is "name and both buttons inside 900 px" (amends `ui-ux-improvements CA-12`).
- Text order: pill (`ui.status`, `--text-secondary`, green dot by `::before`, replaces `<span>●`), `h1` = `{name}` + `<span class="stop" aria-hidden="true">.</span>` (cyan), role + `<span aria-hidden="true">//</span>` in `--accent`, summary, two buttons (`.btn` "Hablemos" `#contacto`; `.btn.btn-ghost` `ctaSecondary` -> "Ver casos"/"See cases" `#casos`). LinkedIn/GitHub list stays under the buttons (SPEC RF-02 is silent; `rel="me"` kept).
- Dot-grid: `background-image: radial-gradient(rgb(148 160 184 / .16) 1px, transparent 1.2px); background-size: 24px 24px` on `.hero` only (the `--muted` channels), plus a `::after` vignette `radial-gradient(70% 90% at 25% 40%, transparent, var(--bg) 100%)` with `pointer-events: none`.
- **Deleted from Hero:** `Image`/`ImageMetadata` imports, `avatar`/`found`/`initials`, `icons` glob and `moons`, the `.planet` block (avatar, `ul.moons`), CSS `@property --a`, `.planet`, `.avatar`, `.moons*`, `@keyframes orbit`, `.initials`; in `global.css` the `.hero .planet` rules (:135, :141, replaced by `.hero .results`) and the `--moon-*` tokens and their 3 fallback lines; in `ui.ts` `moons`, `moonBot`. `bot.svg` is deleted only if a grep finds no other use. `TechIcons` stays.
- Results panel (RF-03/04): `aside` named by its `meta` title "Resultados"/"Results" (a `p`, not a heading, so the outline stays h1 > h2 sections). Body: `p` title "Latencia de servicios críticos"; `dl.ba` with two rows `<div><dt class="meta">Antes · procesos bloqueantes</dt><dd>2 min</dd></div>` and "Después · eventos" / "180 ms"; a small `↓` `aria-hidden` between rows; each row ends with the same `1px dashed var(--line)` rule (decorative, identical, no bar). Emphasis is type only: before value `1.375rem` `--text`, after value `2.5rem` 600 `--primary`. No bars, no scale label (CA-04 by the "no ratio encoded" branch). Then `p.meta` "Fuente: Abitmedia, Apache Kafka"; then 2 cells (`border-top` hairline, 2 columns, `border-left` between): value `1.75rem` 600 cyan, label `--text-secondary` muted. Surface `var(--surface)` (no mockup gradient), `border: 1px solid var(--line)`, radius `var(--radius)`, shadow `0 30px 60px rgb(0 0 0 / .45)`. No window dots (decided here: no function).
- Data: `results` exported from `profile.ts`/`profile.en.ts`: `{ title, before: {label, value}, after: {label, value}, source, cells: [{value,label},{value,label}] }`; `cells` are their own short strings, as in CA-03 (shortenings of the published metric labels, no new claim; values equal the metrics `profile.ts:80,118`): ES `{ '21 módulos', 'en un solo sistema' }`, `{ '1 código', 'Android y escritorio' }`; EN `{ '21 modules', 'in one system' }`, `{ '1 codebase', 'Android and desktop' }` (values match `profile.en.ts:66,100`). ES `before.label 'procesos bloqueantes'`, `after.label 'eventos'`, values `'2 min'`, `'180 ms'`; EN `'blocking processes'`, `'events'`; `title` EN "Latency of critical services"; `source` "Abitmedia, Apache Kafka" (both).

**Visual system, `global.css` (RF-14 to RF-17).** Tokens in `:root`: `--fs-hero: clamp(3.25rem, 2rem + 5.5vw, 7rem)` (53 px at 390, 88 at 1024, 112 from 1454 px; the name wraps in two lines: "Robinson" ~0.56em x 8 = ~500 px < ~567 px column); `--fs-h2: clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem)` (28 -> 44 px); `--fs-h3: clamp(1.25rem, 1.1rem + .6vw, 1.625rem)` (featured title; medium cards `1.375rem`); `--fs-body: 1rem`; `--fs-meta: .75rem`; `--tracking-tight: -.03em` (h2/h3; hero uses `calc(var(--tracking-tight) * 1.5)` = -.045em); `--section-gap: clamp(3rem, 2rem + 3.5vw, 5.25rem)` (replaces 3.5rem; Hero no longer uses it). Secondary text stays `--text-secondary` (.9375rem). Classes: `.meta` = mono, `var(--fs-meta)/1.4`, `letter-spacing: .08em`, uppercase, `--muted` (>= 6.52:1 on `--surface`); `.hairline` (container: `border-top` plus `> * { border-bottom }`, 1px `--line`), used by offer rows, oss list, timeline; `.chip`/`.chips` (moved from Solutions `.tags`, same values: mono `.75rem`, 6px radius, `.125rem .5rem`), used by oss tags and Experience tags; `.lift` (moved from Solutions `.item`): `@media (prefers-reduced-motion: no-preference) { .lift { transition: transform .2s var(--ease), border-color .2s, box-shadow .2s } .lift:hover, .lift:has(.open:focus-visible) { transform: translateY(-4px); border-color: color-mix(in srgb, var(--primary) 50%, transparent); box-shadow: 0 16px 36px rgb(0 0 0 / .4) } }`, so reduced motion has neither transition nor lift. Removed: `.section-title*`, `.intro` (:49-52).

**01 Casos (RF-06, RF-07).**
- Grid `ul.bento` (SPEC CA-06, mockup `.feat`/`.mid`): `gap: 1.25rem`; one column under 48rem; from 48rem two columns, `li:first-child { grid-column: 1 / -1 }` (featured, full width) and the other two side by side below. Featured = `solutions[0]`, medium = the rest in data order (a 4th solution would add a row). Featured card: from 64rem its inner layout is text | image (today's `.sol` rule :144-148 kept for it, ~`1fr 1.3fr`); below 64rem image under the text. Medium cards: one column, image on top (`.visual { order: -1 }`, visual order only; no focusable inside). DOM order, title button, stretched click, `.go` cue and dialogs untouched. The architecture diagram keeps today's behaviour (`contain` at >= 64rem, existing sideways scroll box below, :138-143). Cards: `article.card.lift` inside the `li` (reveal animates the `li`, so the lift transform is not on the animated element).
- AI: drop the outer `article#sol-ai` card; keep `h3#sol-ai`, its intro (`aiIntro`) and status; `ul.ai` of `li > article.card.lift` with the same `h4` button, text, `TechIcons`, dialog; `grid-template-columns: repeat(auto-fit...)` replaced by 1 column, 2 from 40rem, 4 from 64rem.
- Open source: `h3` stays; `ul.oss.hairline` of `li` rows (no `.card`): `h4.mono` name, description, `ul.chips`, link "Ver código ↗" (existing markup :103). Grid `14rem minmax(0,1fr) 15.5rem 8rem`, gap `1.5rem` from 64rem; one column below. Link keeps `target`, `rel`, sr-only name + notice.
- The `intro` paragraph (`t.solutionsIntro`) is kept as the subtitle line under the `01 Casos` header (`.intro` class stays in `global.css`; only the `.section-title*` rules go).

**02 Servicios (RF-08, RF-09).**
- Offers: `ul.hairline` of `li > article.row[aria-labelledby]`; `h3` label, `dl` with `<div><dt class="meta">Para quién</dt><dd>`, `<div><dt>Qué obtienes</dt><dd>`, then the actions cell (existing buttons: `.btn` + for `job` the `.btn-ghost` CV link, `target`/`rel`/sr-only intact). From 48rem `grid-template-columns: 11rem minmax(0,1fr) minmax(0,1.2fr) 13.5rem; gap: 1.75rem`; a head row (`aria-hidden="true"`, `.meta`: Modalidad / Para quién / Qué obtienes) shows from 48rem and the row `dt`s are visually hidden there (same 1px clip rules as `.sr-only`, so they remain for assistive tech); below 48rem the head row is hidden, `dt`s are visible and cells stack.
- "Qué puedo hacer": `h3` as `.meta`-style label with a trailing rule; `dl.cells` grid `gap: 1px; padding: 1px`, cells `background: var(--bg); box-shadow: 0 0 0 1px var(--line)` (each cell draws its own hairline), hover `var(--surface)`; 1 column, 2 from 40rem, 3 from 64rem (6 cells fill every layout, so no empty cell shows the line colour). `dt` `1.25rem` 600, `dd` `--text-secondary` muted; the `.card` class leaves `.offer div`.

**03 Experiencia (RF-10).** `ol.hairline`; `li` grid `14rem minmax(0,1fr)` gap `2rem` from 48rem, stacked below. Left: period (mono `.8125rem`, muted) with the existing dot + sr-only "Actual". Right: `h3` title · company, description with `<strong>`, then `ul.chips` with `aria-label={t.techs}` when `job.tags?.length`. Header link `{ href: '/cv-robinson-ortega.pdf', label: t.downloadCvShort, download: 'cv-robinson-ortega.pdf' }` rendered as a compact `.btn-ghost`. New `Job.tags?: string[]`, ES only (EN inherits through the spread, and the EN descriptions contain the same names): Netby `['Java','Spring Boot']`; Abitmedia `['Apache Kafka','Jenkins','Flutter']`; SODIG `['Flutter']`; Prolipa none; Profesional independiente `['Android','Angular','Node.js','Nginx']`. Excluded on purpose: "CI/CD", "KYC", "App Store", "Google Play" (practices or stores, not technologies named as such).

**04 Start, 05 Contacto, footer (RF-11, RF-12, RF-13).** `Start.astro`: section `#empezamos`, `SectionHeader`, the existing `ol.start` moved verbatim from Engage (markup :52-64, CSS :85-95 of the current file, `startIcons` array), no `h3`. Contact: statement `p.big` = `contactLead` split at its last sentence (`lastIndexOf('? ')`), last sentence in `--primary`; size `clamp(2rem, 1.2rem + 3vw, 4rem)`, 600, `--tracking-tight`, `max-width: 56rem`; then the form (only if `showForm`) or the `.btn` mailto; then `div.channels` (4 columns from 64rem, 2 from 40rem, hairline `border-top`): Correo (`form.email`) / address, WhatsApp / `+593 98 321 3769` (formatted from `links.whatsapp`), LinkedIn / `in/rkortega`, GitHub / `RKOrtega94` (path of the URL). Each is `<a><span class="meta">…</span><strong class="mono">…</strong></a>`; external ones keep `target="_blank"`, `rel` (`me noopener noreferrer` for LinkedIn/GitHub, `noopener noreferrer` for WhatsApp), sr-only `newTab` and `↗` `aria-hidden`. The WhatsApp URL moves from `Base.astro:18` to `whatsappHref(lang)` in `ui.ts`, used by Base and Contact (two call sites). Footer unchanged.

## Affected modules and components

Not applicable (single Astro app, no modules).

| Component or path | Action | Change and responsibility | Related requirement |
| --- | --- | --- | --- |
| `src/components/SectionHeader.astro` | create | numbered header row | RF-05, 10 |
| `src/components/Start.astro` | create | numbered "Cómo empezamos" | RF-11 |
| `src/components/Home.astro` | modify | new order | RF-05, 13 |
| `src/components/Header.astro` | modify | numbered nav, ids from hrefs | RF-01 |
| `src/components/Hero.astro` | modify | full-bleed hero, panel, deletions above | RF-02-04, 14, 15 |
| `src/components/Solutions.astro` | modify | header, bento, AI row, oss list, aliases, `.lift`/`.chip` to global | RF-05-07, 17 |
| `src/components/Engage.astro` | modify | header, offer rows, cells, `#trabajar` alias; "Cómo empezamos" removed | RF-05, 08, 09 |
| `src/components/Experience.astro` | modify | timeline, tags, CV link | RF-10 |
| `src/components/Contact.astro` | modify | header, statement, channels | RF-12 |
| `src/components/Stack.astro` | modify | `h2` sr-only only | RF-13 |
| `src/layouts/Base.astro` | modify | uses `whatsappHref` | RF-12 |
| `src/styles/global.css` | modify | tokens, `.meta`, `.hairline`, `.chip`, `.lift`, section rules; removals above | RF-14-17 |
| `src/i18n/ui.ts` | modify | keys below, `sections()`, `whatsappHref()` | RF-01, 18 |
| `src/data/profile.ts`, `profile.en.ts` | modify | `results`, `Job.tags` | RF-03, 10 |
| `docs/evidence.md`, 4 SPECs | modify | evidence row, superseded markers | Q10, "Supersedes" |

## Data and contracts

- **Models:** `results` (shape above, plus `title`), `Job.tags?: string[]`. `sections(lang)` returns `{ n: number; id; label }[]`.
- **New i18n keys (ES / EN):** `nav` replaced by `{ casos 'Casos'/'Cases', servicios 'Servicios'/'Services', experiencia 'Experiencia'/'Experience', empezamos 'Cómo empezamos'/'How we start', contacto 'Contacto'/'Contact' }`; `results 'Resultados'/'Results'`; `before 'Antes'/'Before'`; `after 'Después'/'After'`; `source 'Fuente'/'Source'`; `offerHeads { mode 'Modalidad'/'Format', who 'Para quién'/'Who it is for', get 'Qué obtienes'/'What you get' }`; `downloadCvShort 'Descargar CV (PDF)'/'Download CV (PDF, in Spanish)'`. Changed: `ctaSecondary` 'Ver casos'/'See cases'. Removed (no other use, grep at T-01): `solutions`, `engageTitle`, `startTitle`, `experience`, `contact`, `moons`, `moonBot`. `startSteps`, `offerTitle`, `techs`, `current` unchanged.
- **Source of displayed data:** profile files and `ui.ts`, ES and EN in parallel; no new figure: every value in the panel exists in `docs/evidence.md` rows :8, :40, :44.
- **Persistence, API, migrations:** not applicable (static site).

## State, operations and errors

- **Errors:** a `highlight` or `tags` entry absent from the description is a data error caught by the DOM check (CA-10), not at runtime. Missing CV file still fails the build at `statSync`.
- **No JavaScript:** nav, buttons, anchors, bento, rows, panel and the popover are static HTML/CSS; only the spy and the diagram scroll label use JS.
- **Reduced motion / transparency / forced colors:** `.lift` transition and transform only inside `no-preference`; marquee and entrance rules keep their existing guards; hairlines are borders (visible in forced colors).

## Dependencies and configuration

None added. `astro.config.mjs`, `package.json` unchanged.

## Validation strategy

No test framework exists and none is added. Checks: `npm run build`, grep or `node -e` over `dist/index.html` and `dist/en/index.html`, and browser checks run by the orchestrator in Chrome (same-origin iframe for 390 px) at 1920x900 and 390 px.

| Criterion | Method | Expected evidence |
| --- | --- | --- |
| CA-01, 05, 11, 13, 18, 24 | DOM script on both `dist` files: nav items, section ids and numbers, `h2` texts, step count, Stack position, footer text, element counts ES vs EN, grep "Paso 0", "Caso 0", "S.0", "IA · 0", "Trabajo" | counts and strings in TASKS.md |
| CA-02, 03, 04 | DOM + browser: Hero order, one `h1` text = name, panel strings, no bars, no "Escala ilustrativa", figures vs `docs/evidence.md` | list and screenshot |
| CA-06, 07, 08, 09, 10, 12 | DOM + browser: bento placement (full-width featured, two mediums below), cards, dialogs, rows, cells, tags vs descriptions, links `target`/`rel`/`download`, accessible names | attributes and screenshots |
| CA-14, 15, 16, 17, 20 | computed styles: `h1` size at both widths, mono labels, hairline 1px, background-image only on `.hero`, built CSS colours vs palette, hover with `prefers-reduced-motion` emulated, Tab/Enter/Esc run, heading outline of both files, contrast pairs from the palette table | values in TASKS.md |
| CA-19 | `scrollWidth` = viewport width at 390 px and overlap check on bar, Hero, panel, bento, rows, cells | numbers |
| CA-21, 23 | `git diff package.json` empty; `npm run build` | build output |
| CA-22 | the 9 items (a)-(i) plus the `ui-ux-improvements` CA list re-run | all true |
| Visual | side-by-side with `c-ficha-tecnica.png`, section by section, at 1920 px | reviewer notes |

**Regression:** scroll reveal on the new lists, 7 dialogs with CTA, WhatsApp label, header floating after 8 px, spy marks the current section, old links `#trabajo` and `#trabajar` land on 01 and 02. **Commands:** `npm run build`; `npm run dev`. **Limitations:** real-device keyboard, screen reader and JS-off popover are checked in Chrome only.

## Implementation order

1. T-01 tokens, `.meta`/`.hairline`/`.chip`/`.lift`, `SectionHeader`, `sections()`, Home order and ids, aliases, Header nav (sections keep their old inner look). Check: build; nav and anchors work.
2. T-02 Hero and results panel, `results` data, deletions. Check: build; Hero at both widths.
3. T-03 Casos: bento, AI row, oss list. Check: build; dialogs open.
4. T-04 Servicios: offer rows, cells; `Start.astro`. Check: build; CTAs and CV link intact.
5. T-05 Experiencia: timeline, `Job.tags`, header CV link.
6. T-06 Contacto, `whatsappHref`, footer hairline, Stack placement.
7. T-07 docs: evidence row :40 notes the Hero prominence (self-declared, Q10), superseded markers in `ui-ux-improvements`, `plain-language`, `sticky-header`, `work-cards` per the SPEC list (these SPECs have uncommitted edits: merge, do not overwrite).
8. T-08 full validation and regression, ES/EN, 1920 and 390.

Each task leaves the site building and usable; T-02..T-06 depend on T-01 only.

## Risks and pending decisions

- **Content removed:** (1) the Hero monogram/orbit and its strings `moons`, `moonBot` (replaced by the panel, RF-03); (2) strings renamed by the SPEC, not lost: "Trabajo" -> "Casos" (Q6), "Formas de trabajar conmigo" (`engageTitle`) -> "Servicios", nav "Formas de trabajar" -> "Servicios", `ctaSecondary` "Ver trabajo" -> "Ver casos" (RF-02); `startTitle`, `experience` and `contact` keep their words as `nav` labels. No other text is dropped; `solutionsIntro` stays. `results.title` is added to the decided shape ("Latencia de servicios críticos").
- **Other risks:** hero pill text colour changes `--ok` -> `--muted` (green stays on the dot) as in the mockup; Stack strip is no longer a nav item, so the spy shows no active link there; bundle of 8 tasks touches files that are already modified and uncommitted.
- **Tune in browser (starting values):** featured card text | image balance and medium card heights, diagram legibility in the half-width medium card, nav fit at 1024 px and 390 px EN, Hero name size and fold at 1920x900, offer-row column widths, panel proportions, AI card hover over the reveal animation, `p.big` sentence split in EN.
- **Pending decisions:** none; only the browser tuning above.

<!-- BEFORE REQUESTING APPROVAL
Check that the plan covers the requirements, respects the exclusions, reuses
verified components and makes it possible to demonstrate all acceptance criteria.
Resolve doubts and pending markers. If the spec changed, review its impact.
After approving the plan, derive TASKS.md with IDs, dependencies, RF/CA references
and checks. Do not mark a task as done without performing its validation;
if it is blocked, record the reason.
-->
