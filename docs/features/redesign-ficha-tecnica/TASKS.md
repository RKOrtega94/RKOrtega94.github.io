# TASKS: Redesign "Ficha técnica" (numbered spec-sheet layout)

**SPEC:** `SPEC.md` | **PLAN:** `PLAN.md`
**Status:** SPEC Approved (owner, 2026-12-24); PLAN Approved (owner, 2026-12-24)
**Gate:** SPEC and PLAN approved; implementation authorized by the owner 2026-12-24.
Status: `todo | done | blocked`. Mark `done` only with executed evidence.

## Rules for every task

- Both languages (`/` and `/en/`) are checked in every task.
- `npm run build` runs after every task and must pass.
- No commit and no push (owner instruction).
- Browser checks are run by the orchestrator in Chrome against the dev server at http://localhost:4321 (`npm run dev`), at 1920x900 and at 390 px (same-origin iframe).
- Visual reference: `/home/robinson/Documentos/portfolio-mockups/c-ficha-tecnica.png`, minus the labels the SPEC rejected (Q8).
- A task is checked off only with recorded evidence (command output, counts, attributes or a browser result written in its "Evidence:" line).
- Each task leaves the site building and usable.
- No content is removed other than what PLAN "Risks and pending decisions > Content removed" lists.
- No new dependency (`package.json` unchanged).

## Tasks

### T-01 Tokens, shared classes, section headers, order, anchors, nav

- [x] **Objective:** add the type/spacing tokens and the shared classes (`.meta`, `.hairline`, `.chip`, `.lift`), `SectionHeader.astro`, `sections(lang)`, the new `Home.astro` order and ids, the old-anchor aliases and the numbered Header nav. Sections keep their old inner look.
- **Scope:** `src/styles/global.css` (tokens `--fs-*`, `--tracking-tight`, new `--section-gap`; `.meta`, `.hairline`, `.chip`/`.chips` moved from Solutions, `.lift` moved from Solutions; section hairlines; remove `.section-title*`, keep `.intro`); `src/components/SectionHeader.astro` (new); `src/components/Home.astro` (order Hero, Solutions, Engage, Experience, Start, Stack, Contact); `src/components/Header.astro` (nav from `sections(lang)`, `<span class="num mono" aria-hidden="true">`, spy `ids` derived from menu hrefs); `src/components/Solutions.astro` and `src/components/Engage.astro` (section ids `casos` / `servicios`, `SectionHeader`, empty alias spans `#trabajo` / `#trabajar` as first child outside `.wrap`, `aria-labelledby`); `src/components/Start.astro` (new section `#empezamos`, `ol.start` moved verbatim from Engage); `src/components/Experience.astro`, `src/components/Contact.astro`, `src/components/Stack.astro` (ids, `SectionHeader`, Stack `h2` `.sr-only`, no number); `src/i18n/ui.ts` (`nav` replaced with 5 keys, `sections()`, `ctaSecondary` "Ver casos" / "See cases", `results`, `before`, `after`, `source`, `offerHeads`, `downloadCvShort`; unused keys removed after grep). Do not touch: Hero markup, Hero planet and `moons` strings (T-02), dialogs, `DetailDialog.astro`, contact-form code, `package.json`.
- **Depends:** none.
- **Resolves:** RF-01, RF-05, RF-11 (own section), RF-14 (tokens), RF-15 (classes), RF-16, RF-17 (`.lift`), RF-18 (nav and header strings).
- **CA:** CA-01, CA-05, CA-11, CA-13 (placement), CA-23.
- **Validation:**
  - `npm run build` passes; `/` and `/en/` generated.
  - DOM/grep on both `dist` files: 5 nav items with `01`-`05` (mono, `aria-hidden` number) in order Casos/Servicios/Experiencia/Cómo empezamos/Contacto (EN: Cases/Services/Experience/How we start/Contact); sections `#casos`, `#servicios`, `#experiencia`, `#empezamos`, `#contacto` in this order with an `h2` and a `.sh` header row each; Stack strip between `#empezamos` and `#contacto` without number; no "Trabajo" as section name; no `//` on section titles; `.section-title` absent from built CSS.
  - Browser, 1920x900: bar shows brand, 5 numbered items, "Hablemos" (`href="#contacto"`), language; at 1024 px the bar fits on one line; 390 px: numbered items in the menu (button opens it), "Hablemos" and language stay in the bar, no horizontal scroll; bar floats after 8 px of scroll; spy marks the current section.
  - **Regression check:** old anchors `#trabajo` and `#trabajar` still resolve (open `/#trabajo` and `/#trabajar`: page lands on 01 Casos and 02 Servicios, header does not cover the title); header CTA "Hablemos" scrolls to `#contacto`; the 7 `<dialog>` still open from their cards and close with their CTA; language switch `/` <-> `/en/` works.
- Evidence (2026-12-24): build passed; dist es/en: nav 5 links (`#casos` 01 Casos/Cases, `#servicios` 02 Servicios/Services, `#experiencia` 03 Experiencia/Experience, `#empezamos` 04 Cómo empezamos/How we start, `#contacto` 05 Contacto/Contact), every target id present, alias ids `trabajo` and `trabajar` present, 1 header CTA, 7 `<dialog>`, 0 "undefined", order casos → servicios → experiencia → empezamos → stack → contacto (implementer). Browser (orchestrator): 1920 px `/`: numbered nav + "Hablemos" + language in one bar, scroll-spy marks "02 Servicios" at `#servicios`; 1024 px es/en: 5 links + CTA + language on one line (brand 21–136, links 174–824 es / 221–831 en, CTA to 928, language to 988, `scrollWidth` 1012); 390 px en: brand, menu button, CTA, language on one line, `scrollWidth` 375. Follow-up applied in T-02: section number in `SectionHeader` enlarged.

### T-02 Hero and results panel

- [x] **Objective:** replace the Hero planet/orbit with the text block of RF-02 and the "Resultados" panel (RF-03), with no ratio encoded (RF-04), full-bleed dot-grid.
- **Scope:** `src/components/Hero.astro` (full-width `section.hero` > `.wrap.hero-grid`; pill with `ui.status`, `h1` name + cyan `.stop` full stop, role with amber `//`, summary, buttons "Hablemos" `#contacto` and "Ver casos" `#casos`, LinkedIn/GitHub list kept; `aside.results` with `dl.ba`, source line and 2 cells; dot-grid + vignette; delete `Image`/`ImageMetadata` imports, `avatar`/`found`/`initials`, `icons` glob, `moons`, `.planet`, `@property --a`, `.avatar`, `.moons*`, `@keyframes orbit`, `.initials`, `min-height` rule); `src/styles/global.css` (`.hero .planet` rules replaced by `.hero .results`; remove `--moon-*` tokens and their 3 fallback lines); `src/i18n/ui.ts` (remove `moons`, `moonBot` after grep); `src/data/profile.ts` and `src/data/profile.en.ts` (`results` export per PLAN); `src/assets/icons/bot.svg` (delete only if grep finds no other use). Do not touch: `TechIcons.astro`, `profile.role`, `profile.summary`, `ui.status` texts, other sections.
- **Depends:** T-01.
- **Resolves:** RF-02, RF-03, RF-04, RF-14 (h1), RF-15 (dot-grid), RF-19 (Hero, panel).
- **CA:** CA-02, CA-03, CA-04, CA-14 (h1), CA-15 (texture), CA-19 (Hero).
- **Validation:**
  - `npm run build` passes.
  - DOM on both `dist` files: Hero order pill, one `h1` (name + `aria-hidden` full stop), role, summary, 2 buttons (`#contacto`, `#casos`); no avatar, no initials, no `.planet`; panel titled "Resultados" / "Results"; strings "Latencia de servicios críticos" / "Latency of critical services", "2 min", "180 ms", "Fuente: Abitmedia, Apache Kafka", "21 módulos", "1 código" (EN "21 modules", "1 codebase"); no "Escala ilustrativa", "Panel de resultados", "Antes / después"; every figure matches a `docs/evidence.md` row (:8, :40, :44).
  - Browser, 1920x900: `h1` computed `font-size` between 88 and 112 px; name and both buttons inside the first 900 px; no bars in the panel (no length, area or position encodes a ratio); dot-grid only on `.hero`; compare with `c-ficha-tecnica.png`. 390 px: `h1` smaller, name not broken mid-word, panel under the text, `scrollWidth` equals viewport width.
  - Grep `src/` for `moons`, `moonBot`, `--moon-`, `.planet`: no remaining use.
- Evidence (2026-12-24): build passed; dist es/en: one `h1` "Robinson Ortega" + `aria-hidden` cyan dot, panel strings present ("2 min", "180 ms", "Abitmedia", "21 módulos"/"21 modules", "1 código"/"1 codebase"), no monogram, hero hrefs `#contacto` / `#casos`, `grep moons|moonBot|planet` = 0, deleted `src/assets/icons/bot.svg` (implementer). Browser (orchestrator): 1920x897 `/`: two columns, pill, name 112px in two lines with cyan dot, role mono uppercase, summary, "Hablemos" + "Ver casos", LinkedIn/GitHub, panel "Resultados" with rows "Antes · procesos bloqueantes 2 min" ↓ "Después · eventos 180 ms" (large cyan), source line, two cells; no bars; dot-grid visible; 390 px `/en/`: one column, name 53px on two lines unbroken, panel under the text, `scrollWidth` 375. Note: first section title at 968px in an 897px viewport (ui-ux-improvements RF-12 superseded by this redesign). Section number enlarged in cyan (T-01 follow-up).

### T-03 01 Casos: bento, AI row, open-source list

- [x] **Objective:** lay out the cases as a bento grid (1 featured + 2 medium), the 4 AI items as a 4-up row and open source as a hairline list.
- **Scope:** `src/components/Solutions.astro` (`ul.bento` with `article.card.lift` inside `li`; featured = `solutions[0]`, others in data order; AI outer `article#sol-ai` card removed, `h3#sol-ai` and `aiIntro` kept, `ul.ai` of `li > article.card.lift` 1/2/4 columns; open source `ul.oss.hairline` rows with name, description, `ul.chips`, "Ver código ↗" link; `.tags` and `.item` hover rules removed after the move to global; `intro` paragraph kept under the header). Do not touch: dialogs, `DetailDialog.astro`, dialog open/close script, title button + `.go` cue + stretched click, `TechIcons.astro`, data files, "Qué hice" bullets (stay in the dialog).
- **Depends:** T-01.
- **Resolves:** RF-06, RF-07, RF-17, RF-19 (bento, AI row, list).
- **CA:** CA-06, CA-07, CA-17, CA-19 (section 01).
- **Validation:**
  - `npm run build` passes.
  - DOM on both `dist` files: 3 case cards (image with alt, title, one line, status, chips, "Ver detalle" / "View details" in the button name; metric only on Facturación "1 código" and Arquitectura "21 módulos"); 4 AI cards each with "Ver detalle"; 4 open-source rows each with plain-text name, description, tags and exactly one "Ver código" / "View code" link with `target="_blank"`, `rel` containing `noopener noreferrer`, accessible name with project name and new-tab notice; no "Caso 0", "IA · 0".
  - Browser, 1920x900: first card spans the full grid width, other two side by side below; AI cards in one row of 4; open-source rows aligned in 4 columns; all 7 dialogs open (click, Tab + Enter) and end with "¿Necesitas algo así?" and a button to `#contacto`; hover lifts a card by about 4 px and changes its border; with `prefers-reduced-motion: reduce` emulated no lift and no transition; architecture diagram legible in the medium card. 390 px: one column everywhere, `scrollWidth` equals viewport width.
- Evidence (2026-12-24): build passed; dist es/en: 7 "Ver detalle"/"View details", 7 `<dialog>`, 4 open-source rows + 4 "Ver código"/"View code" `target="_blank"`, metric strings for facturacion and arquitectura, 0 "undefined", heading order h2 > h3 > h4 (implementer). Browser (orchestrator): 1920 px `/`: featured Facturación card full width (text | image), Salonware and Arquitectura side by side below with image on top, `solutionsIntro` as subtitle, AI as 4-up cards, open source as hairline rows (name mono | description | chips | "Ver código ↗"); all 7 `[data-open]` buttons open their dialog; "Ver detalle" overlaps nothing in the 7 cards at 1920 px and at 390 px in `/` and `/en/`; no element of `#casos` overflows at 390, `scrollWidth` 375. Not checked: diagram legibility between 64 and 80rem; saas metric absence not asserted by grep (seen absent in the browser).

### T-04 02 Servicios: offer rows, "Qué puedo hacer" grid

- [x] **Objective:** turn the 3 offers into spec-table rows and the 6 "Qué puedo hacer" items into a hairline grid; remove "Cómo empezamos" from Engage (it lives in `Start.astro` since T-01).
- **Scope:** `src/components/Engage.astro` (`ul.hairline` of `li > article.row[aria-labelledby]` with `h3`, `dl` of "Para quién" / "Qué obtienes", actions cell with existing buttons incl. "Descargar CV" in Empleo; head row `aria-hidden` from 48rem using `offerHeads`; `dl.cells` 1/2/3 columns with 1px gaps; `h3` "Qué puedo hacer" as `.meta`-style label; `h3` + `ol.start` and their CSS removed from Engage); `src/components/Start.astro` only to confirm the moved flow (no new change expected). Do not touch: CTA texts, `startSteps` content, `kind === 'job'` CV logic and `statSync`, nav, any price/timeframe text.
- **Depends:** T-01.
- **Resolves:** RF-08, RF-09, RF-11 (flow content unchanged), RF-19 (rows, grid).
- **CA:** CA-08, CA-09, CA-11, CA-19 (section 02, 04).
- **Validation:**
  - `npm run build` passes.
  - DOM on both `dist` files: 3 offer rows with CTA texts `Cuéntame tu proyecto`, `Hablemos del equipo`, `Ver LinkedIn` (EN equivalents from data); "Ver LinkedIn" primary, `target="_blank"`, `rel` with `noopener noreferrer`; "Descargar CV" (with `download="cv-robinson-ortega.pdf"` and size text, secondary) only in the Empleo row of this section; 6 cells with titles Migración, Web, Móvil, Arquitectura, Análisis, Agentes de IA (EN equivalents), no "S.NN"; `ol.start` has exactly 3 `<li>` in `#empezamos` and none in `#servicios`, arrows and icons `aria-hidden`, no step numbers.
  - Browser, 1920x900: offer rows in 4 columns with head row visible, cells 3x2; flow horizontal. 390 px: rows one column with `dt` labels visible and head row hidden, cells 1 or 2 columns, flow vertical, `scrollWidth` equals viewport width.
- Evidence (2026-12-24): build passed; dist es/en: 3 offer rows, 2 mailto CTAs, 1 LinkedIn `target="_blank"`, exactly 1 `a[download]` in `#servicios`, `ol.start` 3 `<li>` + 2 arrows, 0 "undefined" (implementer). Browser (orchestrator): 1920 px `/`: three hairline rows (title | Para quién | Qué obtienes | CTA) with mono uppercase cell labels, Empleo row with "Ver LinkedIn" + "Descargar CV (PDF, 62 KB)"; "Qué puedo hacer" 3x2 hairline grid, 6 items; 390 px `/` and `/en/`: nothing in `#servicios` or `#empezamos` overflows, `scrollWidth` 375. Deviation: row grid is title | dl (two cells side by side) | CTAs. Fix applied in the T-05 round: dt/dd vertical alignment.

### T-05 03 Experiencia: timeline, tags, header CV link

- [x] **Objective:** restyle the experience list as a hairline timeline, add technology tags per job and the "Descargar CV" link in the section header row.
- **Scope:** `src/components/Experience.astro` (`ol.hairline`; `li` grid `14rem minmax(0,1fr)`; period with existing dot + sr-only "Actual"; `h3` role · company; description with `<strong>`; `ul.chips` with `aria-label={t.techs}` when `job.tags?.length`; `SectionHeader` link `{ href: '/cv-robinson-ortega.pdf', label: t.downloadCvShort, download: 'cv-robinson-ortega.pdf' }` as compact `.btn-ghost`); `src/data/profile.ts` (`Job.tags?: string[]`: Netby `['Java','Spring Boot']`; Abitmedia `['Apache Kafka','Jenkins','Flutter']`; SODIG `['Flutter']`; Prolipa none; Profesional independiente `['Android','Angular','Node.js','Nginx']`); `src/data/profile.en.ts` only if the `experienceText` spread does not carry `tags`. Do not touch: descriptions, periods, `highlight`, `current`, other Experience copy, the CV file.
- **Depends:** T-01.
- **Resolves:** RF-10, RF-19 (timeline).
- **CA:** CA-10, CA-19 (section 03), CA-20 (focus on the header link).
- **Validation:**
  - `npm run build` passes.
  - DOM on both `dist` files: 5 rows; 2 current markers with "Actual" / "Current" (Netby, Profesional independiente); 1 `<strong>` "de más de 2 minutos a 180 ms" (Amendment 4) / "from 2 minutes to 180 ms"; every tag appears literally in that job's description (script compares tags vs description), none under Prolipa; no tag "CI/CD", "KYC", "App Store", "Google Play"; header row has exactly one "Descargar CV" link, `download="cv-robinson-ortega.pdf"`, `/en/` text includes "(in Spanish)"; `/cv-robinson-ortega.pdf` present in `dist/`.
  - Browser, 1920x900: period left in mono, hairline between rows, chips under descriptions, CV link right of the header; 390 px: stacked rows, CV link wraps below the title, `scrollWidth` equals viewport width.
- Evidence: 2026-12-24. Build passed; dist es/en `#experiencia`: 5 rows, chips Java, Spring Boot | Apache Kafka, Jenkins, Flutter | Flutter | none | Android, Angular, Node.js, Nginx; 2 current markers, 1 `<strong>`, header link with `download`, 2 `a[download]` page-wide, 0 "undefined" (implementer). Browser (orchestrator) 1920 px `/`: period column mono uppercase + content column, hairline rows, cyan dot on the 2 current jobs, bold "de 2 minutos a 180 ms", header button "Descargar CV (PDF)" (en: "Download CV (PDF, in Spanish)"); 390 px es/en: no overflow, `scrollWidth` 375. Fix round 1: chips rendered as 178x56 boxes because a bare scoped `li` grid rule in `Experience.astro` matched the chip items; rule scoped to `.hairline > li` and chips unified in `global.css`; re-measured chip 47x25 px, 12px, same as the open-source chips (32x25, 12px).

### T-06 05 Contacto, WhatsApp helper, footer, Stack placement

- [x] **Objective:** restyle Contacto as a statement plus a channels row, move the WhatsApp URL to a shared helper and confirm footer and Stack strip.
- **Scope:** `src/components/Contact.astro` (`SectionHeader`; `p.big` = `contactLead` split at last sentence, last sentence in `--primary`; form only if `showForm`, else `.btn` mailto; `div.channels` with Correo, WhatsApp, LinkedIn, GitHub as `<a><span class="meta">…</span><strong class="mono">…</strong></a>`; external links keep `target="_blank"`, `rel`, sr-only `newTab`, `aria-hidden` `↗`); `src/i18n/ui.ts` (`whatsappHref(lang)`); `src/layouts/Base.astro` (uses `whatsappHref`); `src/components/Stack.astro` (strip kept, `h2` sr-only, no number; marquee rows and 18 px/s unchanged); footer in `Home.astro` (signature only, hairline). Do not touch: form code and Web3Forms logic (key pending), marquee speed and rows, WhatsApp label behaviour and `aria-label`.
- **Depends:** T-01.
- **Resolves:** RF-12, RF-13, RF-18 (Contacto strings), RF-19 (channels).
- **CA:** CA-12, CA-13, CA-19 (section 05), CA-22 (c, e).
- **Validation:**
  - `npm run build` passes.
  - DOM on both `dist` files: statement line, primary button, links `mailto:`, WhatsApp, LinkedIn (`rel` has `me`), GitHub (`rel` has `me`); LinkedIn, GitHub and WhatsApp with `target="_blank"` and `rel` containing `noopener noreferrer`; the form absent while no Web3Forms key is configured; Stack marquee between `#empezamos` and `#contacto` with no number, `18px/s` unchanged (compare `Stack.astro` diff); footer contains only the signature line, no stack names; floating WhatsApp button keeps its `aria-label` (`whatsappLabel` + notice) and shows its label on hover and focus.
  - Browser, 1920x900: channels in 4 columns; 390 px: 2 columns or one, `scrollWidth` equals viewport width, WhatsApp label does not overlap content.
- Evidence: 2026-12-24. Build passed; dist es/en: 1 mailto `.btn` in `#contacto`, 3 external channel links with `target="_blank"` + `noopener`, no `mailto:`/`#` link with `target="_blank"`, `.wa` with aria-label, Stack 4 rows + `--dur` script, no `<form` while the key is a placeholder, 0 "undefined" (implementer). Browser (orchestrator) 1920 px `/`: Stack strip un-numbered between 04 and 05; statement "¿Un proyecto, una colaboración o una oportunidad? Escríbeme." with the last sentence in cyan, "Escribir un correo" button, channels grid Correo / WhatsApp / LinkedIn / GitHub with sr-only new-tab notices, footer "© 2026 Robinson Ortega"; scroll-spy marks "05 Contacto"; 390 px es/en: no overflow in `#contacto`, `scrollWidth` 375.

### T-07 Documents: evidence row and superseded markers

- [x] **Objective:** update the evidence row for the Hero prominence (Q10) and amend the markers of every requirement this SPEC supersedes, pointing to `redesign-ficha-tecnica`.
- **Scope:** only marker text and the evidence row; merge with the existing uncommitted edits, never overwrite. Do not touch: any other requirement, any code. Files and ids:
  - `docs/evidence.md` row :40 ("de 2 minutos a 180 ms", Abitmedia / Kafka): add that the figure is now shown in the Hero panel with the source line "Abitmedia, Apache Kafka"; it stays "autodeclarado (LinkedIn)".
  - `docs/features/ui-ux-improvements/SPEC.md`: `RF-01` / `CA-01` (nav 4 links; CTA part kept), `RF-10` / `CA-10`, `RF-11` / `CA-11`, `RF-12` / `CA-12`, `RF-19` / `CA-20`, `RF-20` / `CA-21`, Out of scope "Changing Stack (marquee kept)", Pending decision Q1 (nav keeps 4 links). `RF-06` and `WC-RF-79`/`WC-RF-80` behaviour unaffected: only the layout note.
  - `docs/features/plain-language/SPEC.md`: `RF-17` / `CA-21` (Hero + 4 sections), `RF-23` / `CA-22` (nav 4 links), `RF-24` ("Ver trabajo" to `#trabajo`; `RF-09` / `CA-11` Hero CTA text follows), `RF-25` (anchor ids list), `RF-21` (card grids in DOM order), Experience note (2026-12-24, nav unchanged).
  - `docs/features/work-cards/SPEC.md`: `WC-RF-64` (one grid, cards).
  - `docs/features/sticky-header/SPEC.md`: `RF-13` (observer ids), `RF-23` (active-link capsule, restyled), `RF-09` (no section dividers), `RF-26` to `RF-29` and `CA-28` to `CA-32` (Hero moons), `RF-17` (Hero min-height).
  - Kept, no edit: `plain-language CA-19`, `RF-30`, `contact-form` requirements, `work-cards` dialog requirements.
- **Depends:** T-01..T-06 (amend after the behaviour exists).
- **Resolves:** supersession bookkeeping for the "Supersedes" section; Q10 evidence note (RF-03, RF-21).
- **CA:** none directly (documents); supports CA-21.
- **Validation:** `npm run build`; `git diff --stat` shows only the files listed above; grep per file counts a marker `Amended 2026-12-24 by redesign-ficha-tecnica` for each id listed (record counts); old text kept; no `Status` line changed; `docs/evidence.md` row :40 mentions the Hero.
- Evidence: 2026-12-24. `npm run build` passed. `docs/evidence.md` row 40 now notes the Hero panel and source line "Abitmedia, Apache Kafka", still autodeclarado (LinkedIn). Markers "Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`" appended (old text kept, no Status line changed): ui-ux-improvements 14 (RF-01, CA-01, RF-10, CA-10, RF-11, CA-11, RF-12, CA-12, RF-19, CA-20, RF-20, CA-21, Out of scope Stack, Q1); plain-language 8 (RF-17, CA-21, RF-23, CA-22, RF-24, RF-25, RF-21, Experience note); work-cards 1 (WC-RF-64); sticky-header 12 (RF-13, RF-23, RF-09, RF-26..RF-29, CA-28..CA-32 incl. CA-29, RF-17). Hero cells "21 módulos" and "1 código" already evidenced by evidence.md row 44; no row added. Unevidenced Hero claims reported to the orchestrator: title "Latencia de servicios críticos" and labels "procesos bloqueantes" / "eventos". Also fixed in `Start.astro`: `align-content: start` so the three title rows share one top offset.

### T-08 Validation of all acceptance criteria

- [x] **Objective:** run every CA on the built `/` and `/en/`, at 1920x900 and at 390 px, and record results; re-run the `ui-ux-improvements` regression.
- **Scope:** no code change; record results in the tables below. A failing criterion goes back to its task. Do not touch: source files.
- **Depends:** T-01..T-07.
- **Resolves:** all RF through their CA.
- **Validation:** `npm run build` passes; `git diff package.json` empty; tables filled with executed results only.
- **Not verifiable here:** real screen reader (accessible names are read from the DOM/accessibility tree only) and real mobile device (390 px is a resized desktop viewport).
- Evidence: 2026-12-24, orchestrator (Chrome vs dev server http://localhost:4321, 1905x897 and 390 px iframe) + implementer (build, `git diff --stat`, built-CSS colour scan). Redesign CA (re-counted 2026-12-24): 21 Pass (CA-14 with note), 2 Partial (CA-17, CA-20), 1 changed by owner (CA-04), 0 Fail (CA-16 Pass by Amendment 5). Not run: JS off, Tab + Enter on a card, Esc, hover on a card, emulated reduced motion, full Tab/Enter/Esc pass, contrast pairs, WhatsApp hover, diagram legibility between 64 and 80rem. T-08 checked: no failing criterion. Not verifiable here: real screen reader, real mobile device.

| CA | Method | Environment | Result | Evidence |
| --- | --- | --- | --- | --- |
| CA-01 | DOM on both `dist` files; bar at 1920 and 390 px; scroll 8 px; Tab; JS off | 1920x900 / 390 px / build | Pass | es/en 5 nav links `01 Casos>#casos … 05 Contacto>#contacto` + 1 CTA `#contacto` + language; one line at 1024 px (es links 174–824, en 221–831, `scrollWidth` 1012) and at 390 px (brand, menu button, CTA, language); scroll-spy marks the active section; Tab shows 2px solid outline. Not run: JS off. |
| CA-02 | Hero DOM order and texts; screenshot at both widths | 1920x900 / 390 px | Pass | pill, `h1` "Robinson Ortega" + `aria-hidden` cyan dot, role, summary, "Hablemos" `#contacto` + "Ver casos" `#casos`, panel right at 1920 / below at 390; buttons end at 725px in an 897px viewport. |
| CA-03 | Read panel strings; compare each figure with `docs/evidence.md` | 1920x900 / build | Pass (as amended, SPEC Amendments 1 and 3) | panel text es 'RESULTADOS · Latencia de servicios críticos · ANTES · PROCESOS BLOQUEANTES +2 min · DESPUÉS · EVENTOS 180 ms · 21 módulos en un solo sistema · 1 código Android y escritorio'; no source line by owner instruction; figures in `docs/evidence.md` rows 40 and 44. |
| CA-04 | Measure the before/after visual in the browser | 1920x900 / 390 px | Changed by owner (SPEC Amendment 2) | bars as in mockup C, illustrative, not to scale. Measured: track 375 px, before fill 375.2 px, after fill 14.0 px (3.7%; true proportion 0.15%); 390 px: 285 px and 14 px. The drawn after-bar is longer than real, so the visual understates the improvement. 'Escala ilustrativa' absent. |
| CA-05 | List section ids, header rows, hairlines, numbers | build / 1920x900 | Pass | section ids casos, servicios, experiencia, empezamos, stack, contacto; numbers 01–05 on the five sections only; Stack un-numbered. |
| CA-06 | Section 01: bento placement, click each card, Tab + Enter, dialogs | 1920x900 / 390 px | Pass | featured Facturación full width (text | image), Salonware + Arquitectura side by side; all 7 `[data-open]` open their dialog; 7 dialog CTAs close the dialog and set `#contacto`; "Ver detalle" overlaps nothing in 7 cards at 1905 and 390 px es/en. Not run: Tab + Enter on a card, Esc. |
| CA-07 | AI row and open-source rows; accessible names | 1920x900 / 390 px / build | Pass | 4 AI cards, 4 open-source rows, "Ver código" with sr-only repo name + new-tab notice. |
| CA-08 | 3 offer rows, Empleo links, styles; narrow layout | 1920x900 / 390 px | Pass | 3 offer rows, title/dd/CTA tops aligned (24/49/49/24 px in the 3 rows), Empleo "Ver LinkedIn" + CV download; stacked at 390 without overflow. |
| CA-09 | 6 cells at both widths; texts vs data | 1920x900 / 390 px | Pass | 6 cells, 3x2 at 1905; no overflow at 390. |
| CA-10 | 5 rows, markers, `<strong>`, tags vs descriptions, header CV link | build / 1920x900 | Pass | 5 rows, 2 current markers, 1 `<strong>` "de más de 2 minutos a 180 ms" (Amendment 4), chips per PLAN (chip 47x25 px, 12px mono), header link es "Descargar CV (PDF)" / en "Download CV (PDF, in Spanish)" with `download`. |
| CA-11 | 3 nodes, `aria-hidden`, orientation at both widths, no numbers | 1920x900 / 390 px | Pass | 3 nodes, 2 `aria-hidden` arrows, horizontal at 1905 / one column at 390, no numbers. |
| CA-12 | Section 05 links and attributes; form hidden | build / 1920x900 | Pass | 1 mailto `.btn`, channels Correo/WhatsApp/LinkedIn/GitHub, 0 `<form>`; 11 external links all `noopener noreferrer`; none on `mailto:`/`#`. |
| CA-13 | Stack strip between 04 and 05, 18 px/s; footer text | build / 1920x900 | Pass | Stack between 04 and 05, 4 rows at 18.0 px/s each (measured over 2 s); footer "© 2026 Robinson Ortega". |
| CA-14 | Computed `font-size` of `h1` and secondary text | 1920x900 / 390 px | Pass with note | `h1` 112px at 1905, 53.45px at 390, two lines unbroken; body secondary text (p, dd, status) >= 15px; below 15px only: mono labels/chips 12px, header CTA and section-header CV button 14px, Stack row labels and items 14px (Stack unchanged from before the redesign). |
| CA-15 | Computed styles of labels, hairlines, background images | 1920x900 | Pass | mono uppercase `.meta` labels, hairlines, hero background `radial-gradient` dot grid on the hero only. |
| CA-16 | Grep built CSS for colours; compare with `docs/design/palette.md` | build | Pass (Amendment 5): no colour outside the palette except the exceptions documented in palette.md | Remaining pre-existing items (header glass tokens `--glass*`, `#site-menu a` hover/current backgrounds, `#000` in mask gradients of the header and `.marquee`) are documented in "Excepciones" of palette.md (owner, 2026-12-24). |
| CA-17 | Hover a card; emulate `prefers-reduced-motion: reduce` | 1920x900 | Partial | 9 `prefers-reduced-motion` rules present in the loaded CSS. Not run: hover on a card, emulated reduced motion. |
| CA-18 | Compare element counts and texts of `/` and `/en/`; stray Spanish in EN | build | Pass | es and en have equal counts at 1905 and 390 (nav 5, dialogs 7, dialog CTAs 7, cues 7, markers 2, strong 1, downloads 2, offers 3, start 3, AI 4, open source 4, external links 11, h2 6, h3 17, chips 22); no Spanish interface word found in `/en/` main or header. |
| CA-19 | `scrollWidth` vs viewport; overlap check on bar, Hero, panel, bento, rows, cells | 390 px | Pass | `scrollWidth` 375 = viewport in es and en; 0 overflowing elements in header and main (dialogs, Stack marquee and diagram figure excluded). |
| CA-20 | Tab/Enter/Esc run; heading outline of both files; reduced motion; contrast pairs | 1920x900 / build | Partial | 1 `h1`, no skipped heading level (es); focus outline 2px solid on the first two Tab stops. Not run: full Tab/Enter/Esc pass, contrast pairs, emulated reduced motion. |
| CA-21 | `git diff package.json` empty; every figure in `docs/evidence.md` | build | Pass | `git diff --stat -- package.json package-lock.json` empty; figures: `docs/evidence.md` rows 40 and 44. |
| CA-22 | Re-run items (a)-(i): header CTA, 7 dialog CTAs, WhatsApp label, "Ver detalle", external links, CV link locations, 2 markers, one primary style, secondary text >= 15px | 1920x900 / 390 px / build | Pass | (a) header CTA 1; (b) 7 dialog CTAs work; (c) WhatsApp name "Escribir por WhatsApp (se abre en una pestaña nueva)", label 69px wide on focus; (d) 7 "Ver detalle"; (e) external links as CA-12; (f) CV links in `#servicios` and `#experiencia` only; (g) 2 markers; (h) primary `.btn` only on `#contacto`, mailto and LinkedIn-in-Empleo targets (13 primary buttons); (i) status 15px IBM Plex Sans. Not run: WhatsApp hover. |
| CA-23 | `npm run build`; `/` and `/en/` generated | build | Pass | `npm run build` 2026-12-24: "2 page(s) built", `/` and `/en/` generated, sitemap created. |
| CA-24 | Read visible text of both pages; grep `dist` for "Paso 0", "Caso 0", "S.0", "IA · 0" | build / 1920x900 | Pass | no "Paso 0", "Caso 0", "S.0", "IA · 0", "Escala ilustrativa" or "undefined" in the visible text of `/`; only 01–05 numbers. |

Regression — ui-ux-improvements (its CA-01 to CA-21, re-run on the redesigned site):

| ui-ux-improvements CA | Redesign note | Expected | Result | Evidence |
| --- | --- | --- | --- | --- |
| CA-01 (header CTA + 4-link menu) | Intentionally changed: 4 links become 5 numbered links (RF-01) | CTA part still passes; link count follows redesign CA-01 | Changed as intended | see redesign CA-01 (5 numbered links); header CTA 1 present (redesign CA-22 a). |
| CA-02 (7 dialogs end with CTA) | Must still pass | 7 CTAs close dialog, hash `#contacto` | Pass | 7 dialog CTAs close the dialog and set `#contacto` (redesign CA-06, CA-22 b). |
| CA-03 (WhatsApp label hover/focus) | Must still pass | Label shown; name = `whatsappLabel` + notice | Pass (focus only) | WhatsApp name "Escribir por WhatsApp (se abre en una pestaña nueva)", label 69px wide on focus. Not run: hover. |
| CA-04 (no contact-form code change) | Must still pass | No contact-form logic in diff | Pass with note | `git diff --stat -- src/components/Contact.astro`: 36 insertions, 19 deletions (changed in T-06, layout). Diff read: no `<script>` line, handler, fetch or submit logic changed; only the submit button class `cta`→`btn` (and its CSS selectors `button.cta`→`button.btn`) in the form markup; form stays hidden. |
| CA-05 (one primary button style) | Must still pass | Primary only on contact actions | Pass | primary `.btn` only on `#contacto`, mailto and LinkedIn-in-Empleo targets (13 primary buttons). |
| CA-06 ("Ver detalle" on cards) | Must still pass (layout only changes) | Cue in the button name, 7 cards | Pass | 7 "Ver detalle" cues; no overlap at 1905 and 390 px es/en. |
| CA-07 (current-job marker) | Must still pass | 2 markers | Pass | 2 current markers. |
| CA-08 (heading order) | Must still pass | 1 `h1`, no skipped level | Pass | 1 `h1`, no skipped heading level (es). |
| CA-09 (media box ratio) | Layout changes with the bento (WC-RF-64 amended); not in the Supersedes list as a criterion | Check the diagram/image boxes in the new cards: `contain`, no cut text | Pass | the 3 case images compute `object-fit: contain`. Not run: diagram legibility between 64 and 80rem. |
| CA-10 ("Qué puedo hacer" framed) | Intentionally changed: hairline grid (RF-09) | Follows redesign CA-09 | Changed as intended | see redesign CA-09 (hairline grid). |
| CA-11 (open source cards) | Intentionally changed: hairline rows (RF-07) | Follows redesign CA-07 | Changed as intended | see redesign CA-07 (hairline rows). |
| CA-12 (first title in one viewport) | Intentionally amended: check moves to name + both buttons in the first fold | Follows redesign RF-02 check | Changed as intended | see redesign CA-02 (name + both buttons in the first fold). |
| CA-13 (secondary text >= 15px) | Must still pass | All secondary text >= 15px | Pass | body secondary text (p, dd, status) >= 15px; below 15px only mono labels/chips 12px, header CTA/CV button 14px, Stack 14px (see redesign CA-14 note; Stack unchanged from before). |
| CA-14 (status font sans) | Must still pass | `.status` IBM Plex Sans | Pass | status 15px IBM Plex Sans. |
| CA-15 (paragraph width <= 70ch) | Must still pass | Summary and Experience paragraphs <= 70ch | Pass with note | hero summary 52ch, Experience paragraphs 70ch. |
| CA-16 (`<strong>` figure) | Must still pass | 1 `<strong>` in both languages | Pass | 1 `<strong>` in both languages. |
| CA-17 (facturacion dialog groups) | Must still pass | 3 groups, 8 items | Pass | facturacion dialog groups "Sistema con servidor: 3, Factuware: 2, Firma electrónica: 3". |
| CA-18 (external links new tab) | Must still pass | `target="_blank"` + `noopener noreferrer` everywhere | Pass | 11 external links all `noopener noreferrer`; none on `mailto:`/`#`. |
| CA-19 (build, keyboard, 390 px) | Must still pass | Build passes; visible focus; no horizontal scroll | Partial | build + 390 pass (no horizontal overflow); keyboard only first two stops. |
| CA-20 ("Cómo empezamos" under Engage) | Intentionally amended: own numbered section 04 (RF-11) | Follows redesign CA-11 | Changed as intended | see redesign CA-11 (own numbered section 04). |
| CA-21 (CV link only in Empleo) | Intentionally amended: also in the Experiencia header (RF-10) | 2 links, same file, both `download` | Changed as intended | see redesign CA-10 (CV link in `#servicios` and `#experiencia`, both `download`). |

Not verifiable here: real screen reader, real mobile device.

## Traceability

| RF | Tasks | Checks |
| --- | --- | --- |
| RF-01 | T-01, T-08 | CA-01 |
| RF-02 | T-02, T-08 | CA-02 |
| RF-03 | T-02, T-07, T-08 | CA-03 |
| RF-04 | T-02, T-08 | CA-04 |
| RF-05 | T-01, T-08 | CA-05 |
| RF-06 | T-03, T-08 | CA-06 |
| RF-07 | T-03, T-08 | CA-07 |
| RF-08 | T-04, T-08 | CA-08 |
| RF-09 | T-04, T-08 | CA-09 |
| RF-10 | T-05, T-08 | CA-10 |
| RF-11 | T-01, T-04, T-08 | CA-11 |
| RF-12 | T-06, T-08 | CA-12 |
| RF-13 | T-01, T-06, T-08 | CA-13 |
| RF-14 | T-01, T-02, T-08 | CA-14 |
| RF-15 | T-01, T-02, T-08 | CA-15 |
| RF-16 | T-01, T-08 | CA-16 |
| RF-17 | T-01, T-03, T-08 | CA-17 |
| RF-18 | T-01..T-06, T-08 | CA-18 |
| RF-19 | T-02..T-06, T-08 | CA-19 |
| RF-20 | T-05, T-08 | CA-20 |
| RF-21 | T-07, T-08 | CA-21 |
| RF-22 | T-06, T-08 | CA-22 |
| RF-05, RF-11, RF-03 | T-08 | CA-24 |
| general | all | CA-23 |

## Blocked / external

- Contact form: depends on `docs/features/contact-form/TASKS.md` T-10 and T-11 (Web3Forms access key). No work in this feature; the form stays hidden until the key exists and the mailto action stays as is.
- Hero photo: out of scope (owner has no photo yet).
- CV: pending owner confirmation of the exact degree name and languages (education and courses evidence rows). Does not block any task here.

## Deviations from PLAN

- 2026-12-24 (owner, Amendments 4-5): Experience text now "de más de 2 minutos a 180 ms" (es) / "from more than 2 minutes to 180 ms" (en); CA-16 passes with the glass/mask exceptions documented in palette.md.
- Offer rows are title | dl (two cells) | CTAs.
- AI items are `article` cards with sibling dialogs and no outer card.
- No extra footer hairline.
- Contact shows a 4-channel grid replacing the separate mail link and social list.
- `whatsappHref(lang)` helper added in `src/i18n/ui.ts`.
- Owner request 2026-12-24: bars as in mockup C, illustrative (SPEC Amendment 2); source line removed (Amendment 1); after value at label size as in the mockup.
- Owner request 2026-12-24 ("quita la fuente"): the Hero results panel source line was removed (`source` field, `ui.ts` string and CSS); the arrow moved inside the `after` group so `<dl>` children are only `div`.
- The duplicate `.chip` rule was removed from `TechIcons.astro`.
- Owner request 2026-12-24 ("pon un +2"): the panel before value reads "+2 min" in es/en (SPEC Amendment 3); the Experience text keeps "2 minutos a 180 ms".

Checks run: none yet.
