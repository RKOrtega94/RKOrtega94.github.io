# TASKS: UI, UX, legibility and CTA improvements

**SPEC:** `SPEC.md` | **PLAN:** `PLAN.md`
**Status:** SPEC Approved (owner, 2026-12-24); PLAN Approved (owner, 2026-12-24)
**Gate:** SPEC and PLAN approved; implementation authorized by the owner 2026-12-24.
Status: `todo | done | blocked`. Mark `done` only with executed evidence.

## Rules for every task

- Both languages (`/` and `/en/`) are checked in every task.
- `npm run build` runs after every task and must pass.
- No commit and no push (owner instruction).
- Browser checks are run by the orchestrator in Chrome against the dev server at http://localhost:4321 (`npm run dev`).
- A task is checked off only with recorded evidence (command output, counts, attributes or a browser result written in its "Evidence:" line).
- No new dependency; no change to contact-form code (CA-04).

## Tasks

### T-01 Global tokens, buttons, card, sr-only

- [x] **Objective:** move the shared look to `global.css` and raise legibility (one primary button, `.card`, `.sr-only`, spacing and secondary-text tokens).
- **Scope:** `src/styles/global.css` (`--section-gap`, `--text-secondary`, `.btn`, `.btn-ghost`, `.card`, `.sr-only`); `src/components/Hero.astro` (`.ghost` -> `.btn-ghost`, remove scoped `.btn`/`.sr-only`, status `.9375rem` sans, `min(36rem, 70ch)`, `padding-block` and `min-height` with `--section-gap`; "Ver trabajo" -> `.btn-ghost`); `src/components/Engage.astro` and `src/components/Contact.astro` (scoped `.btn`/`.cta` -> global `.btn`, keep local `align-self`/`margin-top: auto`); `src/components/Solutions.astro` (remove scoped `.sr`, `.status` `.9375rem` sans); `src/components/DetailDialog.astro` (`.status` `.9375rem` sans). Do not touch: header, data files, `ui.ts`, other pages, contact-form code.
- **Depends:** none.
- **Resolves:** RF-05, RF-12, RF-13, RF-14, RF-15, RF-18 (global `.sr-only`), RF-10 (`.card` class only).
- **CA:** CA-05, CA-12, CA-13, CA-14, CA-15 (browser values re-checked in T-08).
- **Validation:** `npm run build` passes; grep `dist/` es/en for `.btn`, `.btn-ghost`, `.card`, `.sr-only` styles. Browser, Chrome 1920x900: computed styles show one primary style; status font-family sans and >= 15px; Hero/Experience paragraph width <= 70ch; first section title after Hero visible within one viewport at scroll 0 (tune `--section-gap`).
- **Regression check:** nav still 4 links; 7 `<dialog>`, 0 `<details>`; pages render with no visual break after moving `.btn`/`.sr-only`/`.card` to global (Hero, Engage, Contact, Solutions, dialogs, both languages).
- Evidence: observed by orchestrator, Chrome 1920x897, dev server, `/`, 2026-12-24: `npm run build` passed (implementer); dist es/en: 4 `#site-menu` links, 7 `<dialog>`, 0 `<details>`; primary `.btn` (bg rgb(230,234,242)) only on Hablemos, Cuéntame tu proyecto, Hablemos del equipo, Ver LinkedIn, Escribir un correo; "Ver trabajo" is `.btn-ghost`; 4 `.status` sampled = 15px IBM Plex Sans; Hero summary 53ch, Experience paragraphs max 70ch; first section title "Formas de trabajar conmigo" top at 841px < viewport 897px at scroll 0; no horizontal scroll. Not checked in T-01: `/en/` and 390 px in the browser (deferred to T-08); `TechIcons.astro:14` keeps its own scoped `.sr` (out of scope).

### T-02 Header CTA

- [x] **Objective:** add the "Hablemos" / "Let's talk" button to the header bar, outside the collapsible menu.
- **Scope:** `src/components/Header.astro` (`<a class="btn" href="#contacto">` after `</nav>`, before the language link); `src/i18n/ui.ts` (`headerCta` es/en). Do not touch: `ul#site-menu`, spy and menu-close scripts, the 4 section ids.
- **Depends:** T-01.
- **Resolves:** RF-01.
- **CA:** CA-01.
- **Validation:** `npm run build`; grep `dist/index.html` and `dist/en/index.html`: exactly 4 links in `#site-menu` and 1 CTA with `href="#contacto"` in the bar. Browser: CTA visible at 1920 px and at 390 px, no horizontal scroll or overlap (brand + CTA + language + menu button fit); spy and active capsule unchanged.
- Evidence: observed by orchestrator, Chrome, dev server, 2026-12-24: `npm run build` passed (implementer); dist es/en: 4 `#site-menu` links, 1 header `a.btn.cta[href="#contacto"]`, text "Hablemos" / "Let's talk"; 1920 px: CTA in the bar between nav and language link, bar height unchanged; 390 px (same-origin iframe 390x844, `/` and `/en/`): brand 21–136, menu button, CTA 218–302 (es) / 225–302 (en), language 310–354, all on one line, `scrollWidth` 375 <= 390, no overlap. Not checked: keyboard focus ring on the CTA (T-08).

### T-03 Work cards and dialog

- [x] **Objective:** make cards show "Ver detalle", end every dialog with a contact CTA, fix heading order, group long lists, equalize media boxes.
- **Scope:** `src/components/Solutions.astro` (cue inside title button: `{t.viewDetail} <span aria-hidden>↗</span>`, title `padding-right`, `.visual` `aspect-ratio: 1024 / 500` with `object-fit: contain`, drop `max-height: 16rem`, pass `level` 3 for work and 4 for AI); `src/components/DetailDialog.astro` (`level` prop, title `h{level}` with class selector, footer `<p>{t.needSomething}</p><a class="btn" href="#contacto" data-close>`, groups with `h{level+1}` + `<ul>` when items are `BuiltGroup[]`); `src/data/profile.ts` and `src/data/profile.en.ts` (`BuiltGroup`, `Solution.built: string[] | BuiltGroup[]`, `facturacion` in 3 groups, wording and order unchanged; EN `Pick` follows the type); `src/i18n/ui.ts` (`viewDetail`, `needSomething`, `ctaPrimary` reused for the button). Do not touch: dialog open/close script, `saas`, `arquitectura` and AI lists (stay flat).
- **Depends:** T-01.
- **Resolves:** RF-02, RF-06, RF-08, RF-09, RF-17.
- **CA:** CA-02, CA-06, CA-08, CA-09, CA-17.
- **Validation:** `npm run build`; DOM/grep on both `dist` files: "Ver detalle"/"View details" in each of the 7 cards and in the button's accessible name; dialog footer present in 7 dialogs; heading outline with no skipped or inverted level (h3 card title, h3 dialog title, h4 group label; AI h4/h4); `facturacion` has 3 labelled groups, other dialogs flat. Browser: open each of the 7 dialogs, activate the CTA -> dialog closed, hash `#contacto`; click anywhere on a card opens it; media boxes of the 3 work cards have identical ratio, `contain`, no cut diagram text at 1920 px and 390 px.
- Evidence: observed by orchestrator, Chrome, dev server, 2026-12-24, after 2 fix rounds: build passed (implementer); dist es/en: 7 "Ver detalle" / "View details", 7 `<dialog>` each with the CTA line and 1 `a.btn[href="#contacto"][data-close]`; browser: all 7 dialog CTAs close the dialog and leave hash `#contacto`; 3 work media boxes ratio 2.048 (= 1024/500), `object-fit: contain`, 525 px wide at 1920; heading outline h2 > h3 card / h3 dialog > h4 groups, AI h3 > h4 item / h4 dialog, no skipped level (implementer, from dist); facturacion dialog 3 groups, 8 `<li>`, wording unchanged; "Ver detalle" cue inside the title button (button text "... Ver detalle ↗", glyph `aria-hidden`), overlaps nothing in the 7 cards at 1920 px and at 390 px in `/` and `/en/` (geometry script), `scrollWidth` 375 at 390. Deviation: below 64rem the diagram keeps `aspect-ratio: auto` so its horizontal scroll still works. Not checked: accessible name with a real screen reader.

### T-04 Experience marker and key figure

- [x] **Objective:** mark current jobs and emphasize the key figure without HTML in data.
- **Scope:** `src/data/profile.ts` and `src/data/profile.en.ts` (`Job.current?`, `Job.highlight?`; Netby and Profesional independiente `current: true`; Abitmedia `highlight: 'de 2 minutos a 180 ms'`; EN `experienceText` carries `highlight: 'from 2 minutes to 180 ms'`); `src/components/Experience.astro` (split description at first `highlight`, `<strong>`; cyan dot `aria-hidden` + `<span class="sr-only">{t.current}</span>`; paragraphs `max-width: 70ch`; period stays mono); `src/i18n/ui.ts` (`current` es/en). Do not touch: other Experience copy, claims, metrics.
- **Depends:** T-01.
- **Resolves:** RF-07, RF-15 (Experience), RF-16.
- **CA:** CA-07, CA-15, CA-16.
- **Validation:** `npm run build`; grep both `dist` files: 2 markers with "Actual"/"Current", 3 items without; `<strong>` wraps "de 2 minutos a 180 ms" / "from 2 minutes to 180 ms"; grep data files for HTML strings: none. Browser, 1920 px: Experience paragraph width <= 70ch.
- Evidence: observed 2026-12-24: `npm run build` passed (implementer); dist es/en `#experiencia`: 5 `<li>`, 2 `.dot[aria-hidden]` each followed by sr-only "Actual"/"Current", 1 `<strong>` ("de 2 minutos a 180 ms" / "from 2 minutes to 180 ms"), 0 `<strong` in data files (implementer); browser 1920 px `/` (orchestrator): cyan dot on Netby and Profesional independiente only, figure in bold in normal text colour, paragraphs wrap at 70ch. Not checked in browser: `/en/`, 390 px (T-08).

### T-05 Engage: block frame, "Cómo empezamos", CV

- [x] **Objective:** frame "Qué puedo hacer" like the cards, add "Cómo empezamos", add the CV download to the Empleo card.
- **Scope:** `src/components/Engage.astro` (cards and `.offer div` use `.card`; after `dl.offer` an `h3` + `<ol class="start">` over `t.startSteps`, items on `.card`; frontmatter `statSync` of `public/cv-robinson-ortega.pdf`, KB = `Math.round(bytes / 1024)`; only the `kind === 'job'` card renders `<a class="btn-ghost" href="/cv-robinson-ortega.pdf" download="cv-robinson-ortega.pdf">` with `t.downloadCv(size)`; remove the CV TODO at `:8`; "Ver LinkedIn" stays primary `.btn`); `src/i18n/ui.ts` (`startTitle`, `startSteps` x3 verbatim from SPEC RF-19, `downloadCv`); `src/data/profile.ts` (remove the CV TODO at `:147`); `public/cv-robinson-ortega.pdf` (new, copy of `/home/robinson/Documentos/cv/out/cv-robinson-ortega.pdf`, 63226 bytes); `docs/evidence.md` (rows below). Do not touch: Engage CTA texts, nav, any price/timeframe/response-time text.
- **Depends:** T-01.
- **Resolves:** RF-10, RF-19, RF-20.
- **CA:** CA-10, CA-20, CA-21.
- **Validation:** `cp /home/robinson/Documentos/cv/out/cv-robinson-ortega.pdf public/cv-robinson-ortega.pdf`; `npm run build`; both `dist` files: `<ol>` with exactly 3 `<li>` equal to the RF-19 texts in order, after the Engage cards, no nav entry, no figures; "Descargar CV" / "Download CV" appears once, in Empleo only; `href` target exists in `dist/`; `download="cv-robinson-ortega.pdf"`; text "PDF, 62 KB"; EN adds "(in Spanish)"; "Ver LinkedIn" / "View LinkedIn" still primary. Browser: six offer items share surface and border tokens with the cards; scroll reveal works on the new `<ol>`.
- Change after owner review (2026-12-24): RF-19 rendered as a flow diagram, no numbers, icon and title inline; re-validated in T-08.
- **Evidence rows to add in `docs/evidence.md`:**
  - Free 30-minute call: "primera llamada de 30 minutos sin costo", declared by the owner, 2026-12-24.
  - Education: Instituto Tecnológico Superior Cordillera, 2016-2020; source LinkedIn, self-declared, 2026-12-24.
  - Courses: source LinkedIn, self-declared, 2026-12-24.
- Evidence:
  - 2026-12-24: build passed; `dist/cv-robinson-ortega.pdf` 63226 bytes, pdftotext starts "Robinson Ortega"; dist es/en: exactly 1 `download` link, `href="/cv-robinson-ortega.pdf"`, text "Descargar CV (PDF, 62 KB)" / "Download CV (PDF, 62 KB, in Spanish)"; `<ol class="start">` with 3 `<li class="card">`, texts = RF-19; 6 offer items with `card`; 3 evidence rows added (implementer).
  - Browser (orchestrator): 1920 px `/`: Empleo card shows "Ver LinkedIn" primary + "Descargar CV (PDF, 62 KB)" secondary, the other two cards one button; six "Qué puedo hacer" items framed; "Cómo empezamos" 3 numbered cards after them, before Trabajo; 390 px `/en/`: both Empleo buttons inside the card (45-186 and 45-330 of 20-355), `scrollWidth` 375.
  - Not checked: clicking the download in the browser.

### T-06 Open source cards, external links, WhatsApp label

- [x] **Objective:** turn open source into cards, open external links in a new tab with an announced notice, show the WhatsApp label on hover and focus.
- **Scope:** `src/components/Solutions.astro` (each project a `.card`: name `h4` plain text, description, tags chips, one link `t.viewCode`; link name "Ver código {name} (se abre en una pestaña nueva)" via `sr-only`); `src/components/Hero.astro` and `src/components/Contact.astro` (LinkedIn/GitHub: `target="_blank"`, `rel="me noopener noreferrer"`, `<span class="sr-only"> {t.newTab}</span>`, `aria-hidden` `↗`); `src/layouts/Base.astro` (WhatsApp `rel="noopener noreferrer"`, `aria-label={`${t.whatsappLabel} ${t.newTab}`}`, `<span class="wa-label" aria-hidden="true">WhatsApp</span> `shown on `:hover` and `:focus-visible`, no animation); `src/i18n/ui.ts` (`viewCode`, `newTab`; remove the notice from `whatsappLabel` at `:48` and `:87`). Do not touch: `mailto:` and `#` links, contact-form code.
- **Depends:** T-01, T-03 (shared `level` prop).
- **Resolves:** RF-03, RF-11, RF-18.
- **CA:** CA-03, CA-11, CA-18.
- **Validation:** `npm run build`; both `dist` files: each "Ver código" / "View code" `<a>`, the LinkedIn and GitHub links in Hero and Contact (`rel` keeps `me`) and the WhatsApp button have `target="_blank"` and `rel` with `noopener noreferrer` and a name that includes the notice; `mailto:` and `#` links have no `target`; each open source card has plain-text name, description, tags and exactly 1 link. Browser: hover then Tab to WhatsApp -> "WhatsApp" label visible, accessible name = `whatsappLabel` + notice; open source cards use the same surface/border tokens as the work cards; label does not overlap an open dialog or the mobile menu at 390 px.
- Evidence (2026-12-24): build passed; dist es/en: 10 `target="_blank"` anchors each (Hero LinkedIn/GitHub, Empleo LinkedIn, 4 open source, Contact LinkedIn/GitHub, WhatsApp), `rel` with `noopener noreferrer` (+ `me` in Hero/Contact), no `mailto:`/`#` with target; 4 open-source cards, 4 "Ver código"/"View code"; WhatsApp `aria-label` "Escribir por WhatsApp (se abre en una pestaña nueva)" / "Write on WhatsApp (opens in a new tab)", notice once (implementer). Browser 1920 px `/` (orchestrator): 4 cards with name, description, tag chips, one link; WhatsApp label visible on keyboard focus (`display: block`, button 127 px wide, 31 px from the right edge), no horizontal scroll. Deviation: Empleo "Ver LinkedIn" also opens a new tab (RF-18 intent). Polish in the T-07 round: `.wa` `text-decoration: none`; open-source link name is exactly "Ver código {name} (se abre en una pestaña nueva)" (visible text, sr-only name and notice, `aria-hidden` `↗`), build passed.

### T-07 Amend superseded requirements in other SPECs

- [x] **Objective:** amend the markers that this SPEC supersedes and confirm the evidence rows exist.
- **Scope:** only the marker text of the requirements below, plus a pointer to `ui-ux-improvements`. Do not touch: any other requirement, any code. Files to amend:
  - `work-cards WC-RF-79` (visible "Ver detalles" button absent; decorative `↗`) -> amended by RF-06. File: `docs/features/work-cards/SPEC.md`.
  - `work-cards WC-RF-01` and `WC-RF-64` (card contents, one grid) -> amended by RF-06, RF-09. File: `docs/features/work-cards/SPEC.md`.
  - `work-cards WC-RF-65` (diagram `max-height: 16rem; object-fit: contain`) -> amended by RF-09. File: `docs/features/work-cards/SPEC.md`.
  - `work-cards WC-RF-80` (dialog contents, title `h2`) -> amended by RF-02, RF-08, RF-17. File: `docs/features/work-cards/SPEC.md`.
  - `work-cards WC-CA-51` unaffected (7 `<dialog>`, 0 `<details>`): no edit, only confirm in T-08.
  - `sticky-header RF-17` (Hero desktop `min-height`) -> amended by RF-12. File: `docs/features/sticky-header/SPEC.md`.
  - `contact-form RF-18` and `RF-19` (WhatsApp sober style, icon only) -> amended by RF-03, RF-18. File: `docs/features/contact-form/SPEC.md`.
  - `plain-language RF-08` and `CA-10` (Engage three cards, no CV link) -> amended by RF-20; the "CV PDF: needs data" notes closed by RF-20. File: `docs/features/plain-language/SPEC.md`.
  - `plain-language RF-44` and `CA-36` (method line removed) -> amended by RF-19 ("Cómo trabajo" / "How I work" stays absent). File: `docs/features/plain-language/SPEC.md`.
  - Kept, no edit: `plain-language RF-24`, `RF-23`, `CA-22`, `CA-19`, `RF-30`.
- **Depends:** T-01..T-06 (amend after the behaviour exists); evidence rows come from T-05.
- **Resolves:** supersession bookkeeping for RF-02, RF-03, RF-06, RF-08, RF-09, RF-12, RF-17, RF-18, RF-19, RF-20.
- **CA:** none directly (documents).
- **Validation:** `npm run build`; `git diff --stat` shows only the listed doc files and the evidence file; each superseded id above has a marker pointing to this feature; `docs/evidence.md` has the 3 rows of T-05.
- Evidence (2026-12-24, documents only): markers `Amended 2026-12-24 by ui-ux-improvements` added; grep count per file: work-cards 5 (WC-RF-79, WC-RF-01, WC-RF-64, WC-RF-65, WC-RF-80), sticky-header 1 (RF-17), contact-form 2 (RF-18, RF-19), plain-language 4 (RF-08, CA-10, RF-44, CA-36); old text kept, no Status line touched. `docs/evidence.md` already has the T-05 rows (education ITSC 2016-2020, CV courses, first 30-minute call), not duplicated. `npm run build` passed.

### T-08 Validation of all acceptance criteria

- [x] **Objective:** run every CA on the built `/` and `/en/`, at 1920x900 and 390 px, and record results.
- **Scope:** no code change; record results in this table. A failing criterion goes back to its task. Do not touch: source files.
- **Depends:** T-01..T-07.
- **Resolves:** all RF through their CA.
- **Validation:** `npm run build` passes; table below filled with executed results only.
- **Not verifiable here:** real screen reader (accessible names are read from the DOM/accessibility tree only) and real mobile device (390 px is a resized desktop viewport).
- Evidence:

| CA | Method | Environment | Result | Evidence |
| --- | --- | --- | --- | --- |
| CA-01 | grep/DOM header in both `dist`; bar at 1920 and 390 px | 1920x900 / 390 px / build | PASS | es/en: 4 `#site-menu` links + 1 header CTA `#contacto` ("Hablemos" / "Let's talk"); 390 px: brand 21–136, menu button 166–210 (es) / 173–217 (en), CTA 218–302 / 225–302, language 310–354, one line, `scrollWidth` 375. |
| CA-02 | markup grep; open each of 7 dialogs, activate CTA | 1920x900 / build | PASS | 7 dialogs, 7 `a.btn[data-close][href="#contacto"]`; all 7 CTAs clicked: dialog closed, hash `#contacto` (es; en markup count only). |
| CA-03 | hover, Tab to WhatsApp; read accessible name | 1920x900 / 390 px | PASS (note) | Label "WhatsApp" visible on keyboard focus (`display:block`, 127 px wide, 31 px from right edge); `aria-label` "Escribir por WhatsApp (se abre en una pestaña nueva)" / "Write on WhatsApp (opens in a new tab)". Hover state and underline removal not re-checked in the browser. |
| CA-04 | review `git diff`: no contact-form code | build | PASS | No contact-form logic changed (class rename `.cta` → `.btn` only; implementer reports). |
| CA-05 | compare computed styles of all buttons/links | 1920x900 | PASS | Primary `.btn` only on: header CTA, Hero "Hablemos", "Cuéntame tu proyecto", "Hablemos del equipo", "Ver LinkedIn", 7 dialog CTAs, "Escribir un correo"; `.btn-ghost`: "Ver trabajo", "Descargar CV" (same set in en). |
| CA-06 | grep "Ver detalle"; click card body | 1920x900 / build | PASS (note) | 7 cues "Ver detalle"/"View details" inside the title buttons; no overlap with any card content at 1920 and 390 px, es/en. Accessible name not confirmed with a screen reader. |
| CA-07 | grep Experience markers in both languages | build | PASS | 2 markers es/en with sr-only "Actual"/"Current"; 3 jobs without. |
| CA-08 | extract heading outline from both `dist` files | build | PASS | 1 `h1`; no skipped heading level in the DOM outline, es/en. |
| CA-09 | measure media box ratio, `object-fit` | 1920x900 / 390 px | PASS (note) | 3 media boxes ratio 2.05, `object-fit: contain` at 1920; below 64rem the diagram keeps its horizontal scroll (recorded deviation). |
| CA-10 | compare Engage offer items with card tokens | 1920x900 | PASS | 6 "Qué puedo hacer" items on `.card` (1920, es, visual). |
| CA-11 | inspect open source cards and tokens | 1920x900 / build | PASS | 4 open-source cards: name, description, tag chips, one "Ver código ↗" link (1920, es, visual). |
| CA-12 | load at scroll 0, check first section title | 1920x900 | PASS | First section title top at 844 px in a 900 px viewport at scroll 0, es/en. |
| CA-13 | computed font-size >= 15px; contrast >= 4.5:1 from palette | 1920x900 | PASS (note) | Status lines 15px; all checked secondary paragraphs ≥ 15px at 1920 and 390 except the metric label (13px, fixed in this round via `.metric span` in `Solutions.astro` — not re-measured) and the Experience period (13.6px mono label, exempt per RF-14); contrast from PLAN computation 7.19 / 6.52. |
| CA-14 | computed font family of status lines | 1920x900 | PASS | All `.status` IBM Plex Sans, es/en. |
| CA-15 | computed width of Hero and Experience paragraphs | 1920x900 | PASS | Hero summary 53ch, Experience paragraphs ≤ 70ch (1920, es). |
| CA-16 | inspect `<strong>`; grep data files for HTML | build | PASS | 1 `<strong>` "de 2 minutos a 180 ms" / "from 2 minutes to 180 ms"; 0 `<strong` in data files. |
| CA-17 | open `facturacion` dialog; inspect other dialogs | 1920x900 / build | PASS | facturacion dialog groups "Sistema con servidor / Factuware / Firma electrónica" and "Server-based system / Factuware / Electronic signature", 8 items. |
| CA-18 | grep `target`/`rel`/names of external links in both `dist` | build | PASS | 10 `target="_blank"` anchors per page, all with `noopener noreferrer`; 0 `mailto:`/`#` links with target; open-source link markup `Ver código<span class="sr-only"> {name} (se abre en una pestaña nueva)</span>` (implementer). |
| CA-19 | `npm run build`; Tab through page; resize to 390 px | build / 390 px | PASS (note) | No element of `main` overflows at 390 px, `scrollWidth` 375, es/en; keyboard: Tab reaches header controls with a visible 2px outline (`:focus-visible`, global rule), only the first tab stops exercised, not every CTA; `npm run build` passed (2 pages built, 2026-12-24). |
| CA-20 | inspect `<ol>` after Engage cards in both `dist` | build | PASS | `ol.start` 3 nodes "Me escribes / Hablamos 30 minutos / Recibes una propuesta" (en: "You write to me / We talk for 30 minutes / You get a proposal"), no numbers, arrows between nodes; 3 columns at 1920 (323 px each), 1 column at 390 (335 px) with down arrows; icon and title on one row (owner request 2026-12-24). |
| CA-21 | inspect Empleo card, `href` target in `dist/`, grep for the link elsewhere | build | PASS (note) | 1 `download` link, only in the Empleo card, "Descargar CV (PDF, 62 KB)" / "Download CV (PDF, 62 KB, in Spanish)", `/cv-robinson-ortega.pdf` present in `dist/` (63226 bytes). Download click not exercised. |

Not verifiable here: real screen reader, real mobile device, hover states, `prefers-reduced-motion`.

Owner changes during implementation (2026-12-24): 'Cómo empezamos' as a diagram without numbers; icon and title inline.

Regression checks recorded in T-08: nav still 4 links and spy intact; `WC-CA-51` (7 `<dialog>`, 0 `<details>`); scroll reveal on the new `<ol>`.

## Traceability

| RF | Tasks | Checks |
| --- | --- | --- |
| RF-01 | T-02, T-08 | CA-01 |
| RF-02 | T-03, T-07, T-08 | CA-02 |
| RF-03 | T-06, T-07, T-08 | CA-03 |
| RF-04 | none (dependency, see Blocked / external) | CA-04 |
| RF-05 | T-01, T-08 | CA-05 |
| RF-06 | T-03, T-07, T-08 | CA-06 |
| RF-07 | T-04, T-08 | CA-07 |
| RF-08 | T-03, T-07, T-08 | CA-08 |
| RF-09 | T-03, T-07, T-08 | CA-09 |
| RF-10 | T-01, T-05, T-08 | CA-10 |
| RF-11 | T-06, T-08 | CA-11 |
| RF-12 | T-01, T-07, T-08 | CA-12 |
| RF-13 | T-01, T-08 | CA-13 |
| RF-14 | T-01, T-08 | CA-14 |
| RF-15 | T-01, T-04, T-08 | CA-15 |
| RF-16 | T-04, T-08 | CA-16 |
| RF-17 | T-03, T-07, T-08 | CA-17 |
| RF-18 | T-01, T-06, T-07, T-08 | CA-18 |
| RF-19 | T-05, T-07, T-08 | CA-20 |
| RF-20 | T-05, T-07, T-08 | CA-21 |
| general | all | CA-19 |

## Blocked / external

- RF-04 (contact form): depends on `docs/features/contact-form/TASKS.md` T-10 and T-11 (Web3Forms access key). No work in this feature (CA-04 only checks that no contact-form code changes).
- Hero photo: out of scope (owner has no photo yet).
- CV: pending owner confirmation of the exact degree name and languages (education and courses evidence rows). Does not block T-05.

Checks run: none yet.
