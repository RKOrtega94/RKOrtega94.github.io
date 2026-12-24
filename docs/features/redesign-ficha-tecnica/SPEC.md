# SPEC: Redesign "Ficha técnica" (numbered spec-sheet layout)

**Status:** Approved <!-- Draft | In review | Approved -->

<!-- FOR THE PERSON
Copy this template as SPEC.md into a feature folder.
Ask the agent to complete it with you.
SPEC.md defines what must be met; PLAN.md develops how to implement it;
TASKS.md organizes the execution steps.
-->

<!-- FOR THE AGENT
- Read the project instructions. Inspect the
  repository to verify current behavior. If CLAUDE.md is missing, ask for its location.
- Complete this spec with the person: research what can be verified and ask about
  pending decisions. Ask few questions at a time and update the answers.
- Do not invent requirements or exclusions. Distinguish proposals from confirmed
  decisions and mark as PENDING whatever is not yet resolved.
- Apply the relevant considerations from the project guidelines without automatically widening the scope.
- Do not include class, table, component, file or algorithm design:
  those details belong in PLAN.md. Do record explicit constraints from the request.
- Keep the document short and proportional to the feature. Keep the comments.
- A complete document is not automatically approved. Ask for approval
  before marking it as Approved. Do not implement during this stage.
-->

IDs here have no prefix (`RF-01`, `CA-01`, `Q1`). Other features are cited with their feature name (`ui-ux-improvements RF-01`, `plain-language RF-23`, `sticky-header RF-13`, `work-cards WC-RF-64`).

Visual reference: `/home/robinson/Documentos/portfolio-mockups/c-ficha-tecnica.html` (PNG next to it). The owner chose direction C on 2026-12-24 after seeing three mockups (A, B, C). The mockup is a proposal, not the site: its banner "MAQUETA C" is not part of the design, and its own decorative labels are not adopted (Q8, resolved): only the 5 section numbers are visible numbering.

## What we are building and for whom

The owner's words on 2026-12-24: "la UI sigue siendo muy simple". A review of 10 live portfolios (brittanychiang.com, robinwieruch.de/work-with-me, nelsonlai.dev, tamalsen.dev, olaolu.dev, speedshop.co, paco.me, adhamdannaway.com, blog.ploeh.dk/hire-me, lukeplant.me.uk; opened 2026-12-24) found recurring patterns: one accent colour (7/10), hero = name + role + one value sentence without photo (6/10), small mono/uppercase labels (5/10), few work cards with image + line + tags (4/10), numbers as proof (3/10), stated availability (3/10). Direction C "Ficha técnica" turns the page into a numbered editorial spec sheet using those patterns.

This redesign is visual and structural. Same content, same claims, same languages. Visitors (recruiters, architects, SME and technology managers) should see proof (cases, figures) quickly, and find how to make contact from any point, as `ui-ux-improvements` already achieved.

Goals:

- The first screen shows who, what, availability and one piece of numeric proof.
- Every section is numbered, so the page reads as one document with a clear order.
- Proof (cases) comes before the offer (services).

## Current situation

- Nav: 4 links from `t.nav` (`src/i18n/ui.ts:21`: `trabajar`, `trabajo`, `stack`, `contacto`), a "Hablemos" button and the language link in the bar; popover menu below 64rem (`src/components/Header.astro:8,14-24`); active-section observer on `['trabajar','trabajo','stack','contacto']` (`:40`). Brand is `{handle}.dev` (`:13`).
- Page order: Hero, Engage, Solutions, Experience, Stack, Contact (`src/components/Home.astro:18-23`); footer is one copyright line (`:25`, `src/styles/global.css:65`).
- Hero: status line, name, role, summary, two buttons "Hablemos" / "Ver trabajo", social links; right side is a planet with avatar or initials and orbiting tech "moons" (`src/components/Hero.astro:23-44`, `:68`). No figure appears in the Hero.
- Section titles are `h2.section-title` with an amber `// ` prefix, 1.5rem (`src/styles/global.css:49-52`); sections have uniform padding `--section-gap: 3.5rem` (`:15,48`); no numbering.
- Work: two-column masonry of solution cards plus an AI card with a list and an open-source card list (`src/components/Solutions.astro:22-26,32-37,76-103`); each card opens a dialog (`DetailDialog.astro`).
- Engage: three cards, a "Qué puedo hacer" block, then "Cómo empezamos" as an `<ol>` of 3 nodes (`src/components/Engage.astro:23-53`); CV link inside the Empleo card (`:36`).
- Experience: ordered list with period, `h3`, description, current dot (`src/components/Experience.astro:17-28`); data in `src/data/profile.ts` (`Job` with `current` and `highlight`).
- Stack: moving marquee, rows alternate direction (`src/components/Stack.astro:24-31,71-86`).
- Contact: title, lead, form gated on the Web3Forms key or a mailto button, email, LinkedIn and GitHub (`src/components/Contact.astro:16-48`); floating WhatsApp button at `src/layouts/Base.astro:80`.
- Tokens: palette in `src/styles/global.css:3-10` and `docs/design/palette.md` (cyan `--primary`, amber `--accent` only for the `//` signature); fonts IBM Plex Sans and Mono; `--radius: 10px`, `--max: 68rem` (`:11-12`).
- Already delivered by `ui-ux-improvements` and kept (regression list in RF-22): header CTA, dialog CTA, "Ver detalle", external links in a new tab, WhatsApp label, CV download, current-job marker, 15px secondary text.

## In scope

Requirements are grouped; each has one criterion in "Acceptance criteria". Q1 to Q10 were resolved by the owner on 2026-12-24 ("lo recomendado"); the requirements below already reflect them.

### Navigation

- **RF-01 Numbered top bar:** the bar shows the brand, the page sections as numbered mono items (`01 Casos`, `02 Servicios`, `03 Experiencia`, `04 Cómo empezamos`, `05 Contacto`; ES and EN equivalents), the "Hablemos" / "Let's talk" button to `#contacto`, and the language switch. The sticky/floating behaviour of the header (`sticky-header`) and the mobile menu (popover) are kept; on narrow widths the numbered items live in the menu, while the button and the language switch stay in the bar. The active section is still marked. The brand stays "RKOrtega.dev" (Q7). Replaces the 4-link nav (Q1). ES names: Casos, Servicios, Experiencia, Cómo empezamos, Contacto; EN names: Cases, Services, Experience, How we start, Contact (EN wording: confirm in review).

### Hero

- **RF-02 Hero text block:** in this order: availability pill with the existing status text (`ui.status`, green dot); name as `h1` very large with a cyan full stop after it; role in mono uppercase with the amber `//` (existing `profile.role`); the existing value sentence (`profile.summary`); two buttons: "Hablemos" (primary, `#contacto`) and "Ver casos" / "See cases" (secondary, goes to the cases section). No photo.
- **RF-03 Results panel:** the right side of the Hero is a panel titled "Resultados" / "Results" (Q8) that replaces the monogram/orbit. It shows (a) a before/after block "Latencia de servicios críticos": "Antes · procesos bloqueantes" 2 min vs "Después · eventos" 180 ms, with the source line "Fuente: Abitmedia, Apache Kafka" (amended, see Amendment 1; amended, see Amendment 3); (b) two stat cells: "21 módulos" / "en un solo sistema" and "1 código" / "Android y escritorio". Only figures that already exist in `docs/evidence.md` (rows for 21 modules, 1 código and the 2 min → 180 ms figure) and already appear on the site. No new figure. No terminal-style decoration carries text (window dots without text are allowed, to decide in PLAN); no "Panel de resultados", "Antes / después" or "Escala ilustrativa" labels.
- **RF-04 No false ratio (amended, see Amendment 2):** the before/after visual of RF-03 must not imply a false ratio. Bars proportional to length are allowed only if truly to scale (2 min = 120 s vs 180 ms: the second bar is below one pixel at any width). Otherwise the PLAN chooses a non-quantitative treatment (for example two figures with a direction arrow, or equal-weight markers) in which no length, area or position suggests a ratio. No "Escala ilustrativa" label is used (Q8).

### Sections

- **RF-05 Numbered section headers:** every numbered section starts with a header row: mono number and title on the left, an optional link on the right (only when it has a real target: today the Experiencia header has "Descargar CV", RF-10; no other header has a link), and a full-width hairline below. Sections are separated by full-width hairlines. The title is the `h2` of the section; the number is decorative (not announced as part of the heading) or announced once, to define in PLAN. Order of the page: 01 Casos / Cases, 02 Servicios / Services, 03 Experiencia / Experience, 04 Cómo empezamos / How we start, 05 Contacto / Contact (Q2, Q6). "Casos" replaces "Trabajo"; "Cómo empezamos" keeps its current name. The Stack strip (RF-13) sits between 04 and 05 without a number.
- **RF-06 01 Casos, work cards:** a bento grid: one large featured card (Facturación y firma electrónica) and two medium cards (Salonware, Arquitectura). Each card shows image, title, one line, metric if the solution has one (`metric` in data), status, tech chips and the text "Ver detalle" / "View details". The whole card opens the existing detail dialog (dialogs, their closing CTA "¿Necesitas algo así?" and grouped bullets are kept unchanged). The "Qué hice" bullets of mockup B are not added to the cards: they stay in the dialog (Q4, resolved).
- **RF-07 01 Casos, AI and open source:** the 4 AI items are a 4-up row of cards (title, text, tech chips); they keep opening their detail dialog. Open source is a hairline list, one row per project: name (plain text), description, tags and "Ver código" / "View code" (new tab, as today, `ui-ux-improvements RF-18`).
- **RF-08 02 Servicios, offers:** the 3 engage offers are a spec-table-like row each: label (Proyecto, Refuerzo de equipo y liderazgo técnico, Empleo), "para quién", "qué obtienes" and the CTA with the existing text. Empleo keeps "Ver LinkedIn" (primary, new tab) and "Descargar CV" (secondary). On narrow widths each row becomes a single column and the table header row is hidden or kept readable.
- **RF-09 02 Servicios, "Qué puedo hacer":** the six items are a 3x2 hairline grid (2x3 or one column on narrow widths): title and text, with no "S.NN" label. Texts unchanged.
- **RF-10 03 Experiencia:** timeline with the period at the left (mono), then role · company and description; a hairline between rows; the figure of RF-16 of `ui-ux-improvements` stays in bold; current jobs carry a cyan dot and "Actual" / "Current". The section header row has the link "Descargar CV" / "Download CV" (Q9): same file `cv-robinson-ortega.pdf`, `download` attribute and the same rules as the Empleo link (`ui-ux-improvements RF-20`: secondary style, EN adds "(in Spanish)"); its text may be shortened to "Descargar CV (PDF)" / "Download CV (PDF, in Spanish)" without the size. Under each job, technology tag pills (Q5, resolved), only technologies literally named in that job's description. Derived from text already published, so no new `docs/evidence.md` row is needed. Data shape in PLAN.
- **RF-11 04 Cómo empezamos:** the existing 3-node flow ("Me escribes", "Hablamos 30 minutos", "Recibes una propuesta") with icon + title inline, arrows and no step numbers. Content unchanged (`ui.startSteps`); it is now its own numbered section instead of the end of Engage. Section title keeps "Cómo empezamos" / "How we start" (Q6).
- **RF-12 05 Contacto:** one big statement line (the existing lead), the primary button, the email, WhatsApp, LinkedIn and GitHub as a row of labelled items. The contact form stays as today: shown only when the Web3Forms key exists (dependency, no work here).
- **RF-13 Stack strip and footer:** the Stack marquee is kept as today (same rows, same speed, 18 px/s, `src/components/Stack.astro:15`) as an un-numbered strip between 04 and 05, with no numbered header (Q3, resolved). The footer shows only the signature line (copyright and name); there is no stack line in the footer, to avoid duplicating the strip.

### Visual system

- **RF-14 Type scale:** hero name 88 to 112 px on desktop, fluid down to a legible size on mobile; section titles, card titles, body and metadata sizes follow one scale defined in PLAN. Secondary body text stays at 15px or more (`ui-ux-improvements RF-13`).
- **RF-15 Metadata, hairlines and texture:** small mono uppercase labels for metadata; 1px hairlines in `--line` for structure; a dot-grid texture behind the Hero only.
- **RF-16 One accent:** cyan is the only UI accent; amber is used only for the `//` signature; existing dark palette and fonts. No new colour unless it has a row in `docs/design/palette.md` first.
- **RF-17 Card hover:** cards lift on hover (small translate, border and shadow change); no lift or transition under `prefers-reduced-motion: reduce`.

### Cross-cutting

- **RF-18 ES and EN in parallel:** every new or renamed string exists in `/` and `/en/` (`src/i18n/ui.ts`, `src/data/profile.ts`, `src/data/profile.en.ts`) with the same elements.
- **RF-19 Narrow screens:** at 390 px the layout is one column, with no horizontal scroll and no overlapping elements (bento, tables, grids, panel, nav).
- **RF-20 Accessibility:** keyboard focus visible on every interactive element; heading order valid (one `h1`, no skipped or inverted level, dialogs included); `prefers-reduced-motion` respected (smooth scroll, hover lift, marquee); text contrast >= 4.5:1 against its background, including the new mono labels and panel text.
- **RF-21 No new dependency, no new claim:** no package is added; every text on the page already exists in the site data or is interface text; new figures are not allowed.
- **RF-22 No regression:** everything delivered by `ui-ux-improvements` keeps working: header CTA (RF-01), dialog CTA (RF-02), WhatsApp label (RF-03), card affordance "Ver detalle" (RF-06), current-job marker (RF-07), external links in a new tab (RF-18), CV download (RF-20), one primary button style (RF-05) and 15px secondary text (RF-13).

## Out of scope

- Hero photo.
- New routes or pages (detail stays in dialogs).
- Testimonials or client logos.
- Analytics or click measurement.
- Content rewrites (texts move and are shortened to labels only where this spec says so).
- Contact form activation (depends on the Web3Forms key, `contact-form/TASKS.md` T-10, T-11).
- Dark/light switch.

## User flow

1. A visitor opens `/` or `/en/` and sees the bar (brand, numbered sections, "Hablemos", language) and the Hero: availability, name, role, value sentence, two buttons and the results panel with the 2 min → 180 ms comparison and two stat cells.
2. "Ver casos" goes to `01 Casos`: one featured case and two more, then the AI row and the open-source list. Each case opens its dialog, which ends with "¿Necesitas algo así?".
3. `02 Servicios` shows the three ways to work together and what can be done; `03 Experiencia` shows the timeline.
4. `04 Cómo empezamos` shows the three steps from first message to proposal; `05 Contacto` closes with the statement, the primary button and the contact channels.
5. At any point the visitor can use "Hablemos" in the bar, or the WhatsApp button, to reach contact.

## Data and business rules

- No content change: text comes from `src/data/profile.ts` / `profile.en.ts` and `src/i18n/ui.ts`; new interface strings (numbers, labels such as "Ver casos", "Resultados", table headers) are added to both languages.
- The panel figures (RF-03) reuse existing data and evidence rows: "21 módulos" and "1 código" (`docs/evidence.md`, rows of module count and card metrics) and "de 2 minutos a 180 ms" (row of Abitmedia / Kafka, source: LinkedIn, self-declared, no repo evidence). The figure stays "autodeclarado (LinkedIn)" in `docs/evidence.md`. The owner accepted on 2026-12-24 (Q10) placing it in the first screen with the source line naming Abitmedia and Apache Kafka; the evidence row must be updated to note its new prominence (implementation task, not done at specification).
- Section numbers follow page order; a section that is not rendered (e.g. Experience without data) does not leave a gap in numbering (rule to define in PLAN).
- Which card is "featured" is the first work solution (Facturación) and the two medium ones are the next two in data order; the rule and what happens with the remaining solutions (`factuware`, `salonware` entries that exist in data) are defined in PLAN.
- "Disponible..." (status), role and summary are not rewritten.

## Behavior and alternative cases

| Situation | Expected behavior |
| --- | --- |
| Loading or action in progress | n/a (static site) |
| No data | A work card without `metric` shows no metric block; an Experience item without `current` shows no marker; Experience without data hides section 03 and numbering stays continuous |
| Invalid input | n/a (no new inputs) |
| Error or excessive wait | n/a |
| No connection or interrupted connection | n/a (static site) |
| Unauthenticated or without permissions | n/a |
| Duplicate request or retry (idempotency) | n/a |
| Concurrency or data conflict | n/a |
| External dependency down or slow | Contact form depends on the Web3Forms key; until then the mailto action stays as is |
| JavaScript off | Numbered nav, "Hablemos", Hero buttons and anchors are plain links and work; the mobile menu popover opens without JS as today; dialog behaviour as in `ui-ux-improvements` |
| Reduced motion / reduced transparency / forced colors | Existing handling is kept; hover lift and marquee are off or static under reduced motion; hairlines and text stay visible under forced colors |
| Keyboard only | Every nav item, button, card and dialog is reachable with visible focus; a card opens with Enter/Space |
| Narrow screen (390 px) | Single column; bar keeps brand, "Hablemos", language and the menu button; panel goes under the Hero text; bento, tables and grids collapse; no horizontal scroll |

**Guidelines that do not apply and why:** loading, offline, authentication, idempotency and concurrency: the site is static, with no accounts and no new data entry.

## Request constraints

- Astro 7; plain CSS tokens in `src/styles/global.css`; no new dependency.
- Same content and same claims; no new figure (`docs/evidence.md`).
- One cyan accent; amber only for `//`; existing dark palette and fonts; a new colour needs a palette entry in `docs/design/palette.md` first.
- Text in both `profile.ts` / `profile.en.ts` and `ui.ts`; both languages (`/` and `/en/`) are always checked.
- The mockup is the visual reference; where it conflicts with an approved spec or an owner decision, the decision wins until the owner resolves the question (see Pending decisions).

## Supersedes

These requirements change when this spec is approved; amend their markers in the other SPECs at that time. Items marked (Q) depend on a pending decision.

- `ui-ux-improvements RF-01` / `CA-01` (menu has exactly 4 nav links; no "Experiencia" entry, owner decision 2026-12-24): replaced by RF-01 (5 numbered links; Q1 resolved by the owner, 2026-12-24). The header CTA part of RF-01 / CA-01 is kept.
- `ui-ux-improvements RF-10` / `CA-10` ("Qué puedo hacer" items framed like cards or icon list): replaced by RF-09 (hairline grid).
- `ui-ux-improvements RF-11` / `CA-11` (open source projects are cards with the same tokens as work cards): replaced by RF-07 (hairline list rows).
- `ui-ux-improvements RF-12` / `CA-12` (first section title visible within one viewport at 1920x900; one spacing token): amended by RF-05 and RF-14 (taller Hero with panel; the check moves to the first fold showing the name and both buttons, to define in PLAN).
- `ui-ux-improvements RF-19` / `CA-20` ("Cómo empezamos" under the Engage cards, no visible numbering, titled "Cómo empezamos"): amended by RF-11 (own numbered section "04"; the section number is not a step number; the flow stays without step numbers, Q8, and `ui-ux-improvements` Amendment 7 stands).
- `ui-ux-improvements RF-20` / `CA-21` (CV link only in the Empleo card): amended by RF-10 and Q9: the CV link now exists in the Empleo card and in the Experiencia header row (two links, same file, same attributes). No CV link in the Contacto header.
- `ui-ux-improvements` Out of scope "Changing Stack (marquee kept)": amended by RF-13: marquee kept as an un-numbered strip (Q3 resolved).
- `plain-language RF-17` / `CA-21` (Hero plus exactly 4 sections in the order `trabajar`, `trabajo`, `stack`, `contacto`): replaced by RF-05 and RF-13 (5 numbered sections plus the un-numbered Stack strip before Contacto).
- `plain-language RF-23` / `CA-22` (nav = 4 links to `#trabajar`, `#trabajo`, `#stack`, `#contacto`): replaced by RF-01 (Q1 resolved).
- `plain-language RF-24` ("Ver trabajo" links to `#trabajo`): replaced by RF-02 ("Ver casos" to the cases section); "Hablemos" to `#contacto` is kept. Hero CTA text in `plain-language RF-09` / `CA-11` follows.
- `plain-language RF-25` (ids `#servicios`, `#proyectos`, ... must not be link targets): `#servicios` becomes a real target if the section keeps that id; anchors are decided in PLAN and the list in RF-25 is updated.
- `plain-language RF-21` (card grids in DOM order; `#trabajo` solutions packed in columns) and `work-cards WC-RF-64` (one grid, cards): amended by RF-06 (bento).
- `work-cards WC-RF-79` / `WC-RF-80` and `ui-ux-improvements RF-06`: unaffected in behaviour (dialogs and "Ver detalle" kept), only the card layout changes.
- `sticky-header RF-13` (observer on `#trabajar #trabajo #stack #contacto`): amended by RF-01 (new ids). `RF-23` (active-link glass capsule): the style is re-specified in PLAN for the numbered items.
- `sticky-header RF-09` (no section dividers): replaced by RF-05 (hairlines between sections and under headers).
- `sticky-header RF-26` to `RF-29` and `CA-28` to `CA-32` (moons on the Hero orbit: glass moons, bot, PHP and Laravel moons): replaced by RF-03 (the planet and orbit are removed; the tech icons remain in cards and Stack).
- `sticky-header RF-17` (Hero desktop min-height): already amended by `ui-ux-improvements RF-12`; re-amended by RF-02.
- `plain-language` Experience note (2026-12-24, nav unchanged, 4 entries): replaced by RF-01 (Q1 resolved).
- Section name "Trabajo" (`ui.nav.trabajo`, `ui.solutions`, `src/i18n/ui.ts:21,33`): replaced by "Casos" / "Cases" (Q6 resolved).
- Section title `//` prefix (`src/styles/global.css:52`, amber): replaced by the mono section number (RF-05); amber stays on the role `//`.
- `ui-ux-improvements` Pending decisions Q1 ("nav keeps 4 links; no Experiencia entry", owner, 2026-12-24 morning): replaced by Q1 of this spec (5 links, owner, same day).
- Not superseded, kept: `plain-language CA-19` (headings do not skip levels), `RF-30` (status colour `--muted`), `contact-form` requirements, all `work-cards` dialog requirements.

## Acceptance criteria

Every criterion is checked on the built `/` and `/en/`, at 1920x900 and at 390 px width, unless it says otherwise.

- **CA-01 · RF-01:** Given the bar, when inspected, then it contains the brand "RKOrtega.dev", 5 numbered items in page order (`01` to `05`, mono; names as in RF-01) linking to their sections, the "Hablemos" / "Let's talk" button to `#contacto` and the language switch; at 1920 px all are visible; at 390 px the numbered items are in the menu (opens by button, with or without JS) while the button and the language switch stay visible in the bar; the bar still floats after ~8px of scroll and the current section is marked.
- **CA-02 · RF-02:** Given the Hero, then in DOM order it has the availability pill (text equal to `ui.status`), one `h1` with the name followed by a cyan full stop, the role in mono with the amber `//`, the summary text unchanged, and 2 buttons: "Hablemos" (primary, `#contacto`) and "Ver casos" / "See cases" (secondary, to the cases section); there is no photo and no monogram.
- **CA-03 · RF-03:** Given the Hero panel, then it is titled "Resultados" / "Results", shows the title "Latencia de servicios críticos", the rows "Antes · procesos bloqueantes: 2 min" and "Después · eventos: 180 ms", the line "Fuente: Abitmedia, Apache Kafka", and two cells "21 módulos / en un solo sistema" and "1 código / Android y escritorio"; each figure matches a `docs/evidence.md` row, no other figure appears and no text decoration (terminal-style) exists.
- **CA-04 · RF-04 (amended, see Amendment 2):** Given the before/after visual, when measured, then either its lengths are the true ratio (the 180 ms mark is not drawn longer than its real proportion allows, beyond a stated minimum visible size) or no length, area or position encodes a ratio (non-quantitative treatment chosen in PLAN); the text "Escala ilustrativa" does not appear.
- **CA-05 · RF-05:** Given the page, then there are 5 numbered sections in order Casos / Cases, Servicios / Services, Experiencia / Experience, Cómo empezamos / How we start, Contacto / Contact (no section named "Trabajo"), each with a header row (mono number `01`-`05` and `h2` title on the left, optional link on the right) and a full-width hairline under it; sections are separated by hairlines; numbers are continuous; the `//` prefix is no longer on section titles.
- **CA-06 · RF-06:** Given section 01, then the first card is larger than the other two (spans the full grid width at 1920 px), the other two sit side by side; each card has image (with alt), title, one line, status, tech chips, "Ver detalle" / "View details" and, only where the data has `metric`, the metric; activating a card opens its existing dialog, which still ends with "¿Necesitas algo así?" and a button to `#contacto`; no "Qué hice" bullets appear on the cards; at 390 px the cards are one column.
- **CA-07 · RF-07:** Given section 01 after the cases, then there are 4 AI cards in one row at 1920 px (one column at 390 px), each opening its dialog, and 4 open-source rows each with plain-text name, description, tags and exactly one "Ver código" / "View code" link with `target="_blank"` and `rel` containing `noopener noreferrer`, whose accessible name includes the project name and the new-tab notice.
- **CA-08 · RF-08:** Given section 02, then there are 3 offer rows with label, "para quién", "qué obtienes" and CTA text equal to the data (`Cuéntame tu proyecto`, `Hablemos del equipo`, `Ver LinkedIn`); "Ver LinkedIn" is primary and opens in a new tab; "Descargar CV" exists in the Empleo row (with `download` and the size text, secondary); at 390 px each row is one column with its labels readable.
- **CA-09 · RF-09:** Given "Qué puedo hacer", then it has 6 cells (titles Migración, Web, Móvil, Arquitectura, Análisis, Agentes de IA; EN equivalents; no "S.NN" labels) in a 3x2 grid at 1920 px separated by hairlines, with texts equal to the data; one column or 2 columns at 390 px.
- **CA-10 · RF-10:** Given section 03, then it has 5 rows (period mono at the left, `role · company`, description), a hairline between rows, "de 2 minutos a 180 ms" inside `<strong>`, and a cyan dot with "Actual" / "Current" on the 2 current jobs only; tag pills appear under a job only for technologies literally present in that job's description (none when it names none); the header row has one "Descargar CV" link with `download` of `cv-robinson-ortega.pdf` and, in `/en/`, "(in Spanish)" in its text.
- **CA-11 · RF-11:** Given section 04, then it has exactly 3 nodes (icon, title inline, arrows between them, horizontal at 1920 px and vertical at 390 px) with the texts of `startSteps`; arrows and icons are `aria-hidden`; no step numbering, no price, no timeframe figure.
- **CA-12 · RF-12:** Given section 05, then it has the statement line, the primary button, and links for email (`mailto:`), WhatsApp, LinkedIn and GitHub; LinkedIn, GitHub and WhatsApp open in a new tab with `noopener noreferrer` (`me` kept for LinkedIn and GitHub); the form appears only when the key is configured.
- **CA-13 · RF-13:** Given the page, then the Stack marquee is present between sections 04 and 05 with no number, same rows and speed as today (18 px/s), and the footer contains only the signature line, with no stack names.
- **CA-14 · RF-14:** Given the `h1` at 1920 px, then its computed `font-size` is between 88 and 112 px; at 390 px it is smaller and the name does not overflow or break mid-word; body secondary text computes to >= 15px.
- **CA-15 · RF-15:** Given the page, then metadata labels (section numbers, status meta, table headers) are mono; hairlines are 1px with `--line`; the dot-grid texture exists in the Hero and nowhere else.
- **CA-16 · RF-16:** Given the built CSS, then it contains no colour outside `docs/design/palette.md`; computed accent colours are only cyan (UI) and amber (the `//` signature).
- **CA-17 · RF-17:** Given a card hovered at 1920 px, then it moves up and its border changes; with `prefers-reduced-motion: reduce` it does not move and no transition runs.
- **CA-18 · RF-18:** Given `/` and `/en/`, then both have the same elements (same counts of nav items, cards, rows, cells, steps); no Spanish string appears in `/en/` except proper names and the CV note.
- **CA-19 · RF-19:** Given a 390 px viewport, then `document.documentElement.scrollWidth` equals the viewport width and no element overlaps another in the bar, Hero, panel, bento, tables and grids.
- **CA-20 · RF-20:** Given keyboard-only navigation (Tab, Enter, Esc), then every nav item, button, card and link shows a visible focus ring; the heading outline of `dist/index.html` and `dist/en/index.html` has one `h1` and no skipped or inverted level (dialog titles included); with `prefers-reduced-motion: reduce` no smooth scroll, hover lift or marquee motion runs; computed text/background pairs are >= 4.5:1.
- **CA-21 · RF-21:** Given the diff, then `package.json` has no new dependency and every figure on the page appears in `docs/evidence.md`.
- **CA-22 · RF-22:** Given the regression list, then (a) "Hablemos" is in the bar at both widths with `href="#contacto"`; (b) the 7 dialogs end with the CTA; (c) the WhatsApp label shows on hover and focus, name = `whatsappLabel` + notice; (d) every case and AI card shows "Ver detalle" inside its button name; (e) external links have `target="_blank"` + `noopener noreferrer`; (f) the CV link exists only in Empleo and in the Experiencia header, both with `download`; (g) 2 current-job markers; (h) exactly one primary button style, used by contact actions only; (i) secondary text >= 15px.
- **CA-24 · RF-05, RF-11, RF-03:** Given `/` and `/en/`, then the only visible numbering is the section numbers `01`-`05`, plus figures that are data (21 módulos, 1 código, 2 min, 180 ms, dates, counts in texts); no "Paso NN", "Caso NN", "S.NN", "IA · NN" or equivalent appears.
- **CA-23 · general:** Given the project, then `npm run build` passes and `/` and `/en/` are generated.

## How the behavior is verified

| Criterion | Conditions and steps | Expected result |
| --- | --- | --- |
| CA-01 | Inspect the bar in `dist/index.html` and `dist/en/index.html`; check at 1920 and 390 px; scroll 8px; Tab through it; JS off | 5 numbered items + button + language; menu at 390 px; floating bar; active marker |
| CA-02 | Inspect the Hero DOM and screenshot at both widths | Order and texts as stated; no photo or monogram |
| CA-03 | Read the panel; compare each figure with `docs/evidence.md` | Texts and figures as stated; every figure has an evidence row |
| CA-04 | Measure the before/after visual in the browser | True ratio, or no ratio encoded; no "Escala ilustrativa" |
| CA-05 | List `section` ids, header rows, hairlines | 5 sections in order, numbers `01`-`05`, no `//` prefix |
| CA-06 | Look at section 01; click each card; Tab + Enter | Featured + 2 medium; dialogs open; closing CTA present; one column at 390 px |
| CA-07 | Inspect the AI row and the open-source rows; read accessible names | 4 cards, 4 rows, one link each with notice |
| CA-08 | Inspect the 3 offer rows and the Empleo links; 390 px | Texts equal to data; CV link in Empleo; primary/secondary styles |
| CA-09 | Inspect the 6 cells at both widths | 3x2 at 1920 px; texts equal to data |
| CA-10 | Inspect the 5 rows; markers; compare tags with descriptions | `<strong>` present; 2 markers; tags only from the description |
| CA-11 | Inspect the 3 nodes; check `aria-hidden`; resize | 3 nodes, arrows hidden from AT, no numbers |
| CA-12 | Inspect section 05 links | Links and attributes as stated |
| CA-13 | Inspect the strip between 04 and 05 and the footer | Strip present, un-numbered, 18 px/s; footer without stack names |
| CA-14 | Computed `font-size` of `h1` and secondary text | 88-112 px at 1920; smaller at 390; >= 15px |
| CA-15 | Computed styles of labels, hairlines, background images | Mono labels; 1px `--line`; texture only in Hero |
| CA-16 | Grep built CSS for colours; compare with palette | Only palette colours; accents as stated |
| CA-17 | Hover a card; emulate reduced motion | Lift with motion; none without |
| CA-18 | Compare element counts and texts of both languages | Same elements; no stray Spanish in EN |
| CA-19 | Load at 390 px; read `scrollWidth`; check overlaps | No horizontal scroll or overlap |
| CA-20 | Tab/Enter/Esc run; heading outline of both `dist` files; reduced motion; contrast calculation from the palette | Visible focus; valid outline; no motion; >= 4.5:1 |
| CA-21 | Review the diff and `docs/evidence.md` | No dependency; every figure sourced |
| CA-22 | Re-run the checks of the 9 listed items from `ui-ux-improvements` | All still true |
| CA-24 | Read the visible text of both pages; grep `dist` for "Paso 0", "Caso 0", "S.0", "IA · 0" | Only `01`-`05` and data figures |
| CA-23 | `npm run build` | Build passes |

Evidence and tooling (browser script, axe or manual) to be defined in PLAN. No criterion is marked as passed during specification.

## Pending decisions

Questions for the owner, each with its outcome:

1. **Q1 Nav links: RESOLVED (owner, 2026-12-24):** 5 numbered links (Casos, Servicios, Experiencia, Cómo empezamos, Contacto) + "Hablemos" + language. Supersedes `plain-language RF-23` / `CA-22` and the `ui-ux-improvements` Q1 decision (4 links).
2. **Q2 Section order: RESOLVED (owner, 2026-12-24):** Casos before Servicios, as in the mockup.
3. **Q3 Stack: RESOLVED (owner, 2026-12-24):** the marquee is kept (18 px/s, as today) as an un-numbered strip before Contacto; the footer has no stack line.
4. **Q4 "Qué hice" bullets: RESOLVED (owner, 2026-12-24):** not added to the case cards; they stay in the dialog.
5. **Q5 Tech tags under jobs: RESOLVED (owner, 2026-12-24):** yes, only technologies literally named in that job's description; no new evidence row (derived from published text); data shape in PLAN.
6. **Q6 Section names: RESOLVED (owner, 2026-12-24):** "Casos" replaces "Trabajo"; "Cómo empezamos" is kept (section 04); "Servicios" as in the mockup. EN wording chosen by the author: Cases, Services, Experience, How we start, Contact (confirm in review).
7. **Q7 Brand: RESOLVED (owner, 2026-12-24):** stays "RKOrtega.dev".
8. **Q8 Mockup labels: RESOLVED (owner, 2026-12-24):** only the 5 sections are numbered. Not adopted: "Paso 01-03" (the flow stays un-numbered, `ui-ux-improvements` Amendment 7), "Caso 01-03", "S.01-06", "IA · 01-04", "Escala ilustrativa", "Panel de resultados", "Antes / después" and text in terminal-style decorations. The Hero panel is titled "Resultados" / "Results". Adopted as interface text in ES and EN: "Ver casos", "Escribir un correo", table headers "Modalidad / Para quién / Qué obtienes".
9. **Q9 Header-row links: RESOLVED (owner, 2026-12-24):** "Descargar CV" also in the Experiencia header row (same file and rules as the Empleo link; text may be "Descargar CV (PDF)"; EN adds "(in Spanish)"); "Ver todos" and any header link without a real target are removed. Amends `ui-ux-improvements CA-21`.
10. **Q10 Self-declared figure in the Hero: RESOLVED (owner, 2026-12-24):** "2 min → 180 ms" goes in the Hero panel with the source line naming Abitmedia and Apache Kafka; it stays "autodeclarado (LinkedIn)" and its evidence row is updated at implementation (amended, see Amendment 1). The visual must not imply a false ratio (RF-04).

No functional question remains. To define in PLAN: non-quantitative or to-scale treatment for RF-04, numbering rule when a section is absent, ids and anchors of the sections (RF-25 of `plain-language`), how the featured and medium cards are chosen from data, where the new strings live, the type scale values, evidence tooling.

<!-- BEFORE REQUESTING APPROVAL
Check that the scope is agreed, the flows are coherent, the relevant points
of the project guidelines are covered and each requirement has verifiable criteria.
Resolve doubts and pending markers. Keep the technical design in PLAN.md.
-->

## Amendments

1. Amendment 1 (owner, 2026-12-24): the Hero results panel shows no source line (changes RF-03 and Q10, CA-03 source check); the figure keeps its attribution to Abitmedia in the Experience section and stays "autodeclarado (LinkedIn)" in `docs/evidence.md`.
2. Amendment 2 (owner, 2026-12-24): the panel shows the two bars as in mockup C (before: full striped bar; after: short cyan bar, 3.5% with a 14px minimum). The bars are illustrative, not to scale (true proportion 0.15%): this changes RF-04 and CA-04 by owner instruction; the drawn after-bar is longer than the real proportion, so the visual understates the improvement. No 'Escala ilustrativa' label and no source line.
3. Amendment 3 (owner, 2026-12-24): the panel's before value reads '+2 min' instead of '2 min' (changes RF-03); self-declared by the owner; the Experience text is unchanged.
4. Amendment 4 (owner, 2026-12-24): the Experience text reads 'de más de 2 minutos a 180 ms' to match the panel (supersedes the 'Experience text unchanged' part of Amendment 3).
5. Amendment 5 (owner, 2026-12-24): CA-16 accepts the translucent white/black of the header glass and the black of mask gradients as documented exceptions in docs/design/palette.md.
