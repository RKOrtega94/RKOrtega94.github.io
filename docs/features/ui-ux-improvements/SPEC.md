# SPEC: UI, UX, legibility and CTA improvements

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

IDs here have no prefix (`RF-01`, `CA-01`, `Q1`). Other features are cited with their feature name (`work-cards WC-RF-79`, `plain-language RF-23`).

## What we are building and for whom

A synthetic-user review on 2026-12-24 (5 personas: technical recruiter, peer architect, SME manager, technology manager, developer; hypotheses, not evidence; desktop 1920 px, Spanish only) rated the site 6.8/10. Already done on 2026-12-24 outside this spec (uncommitted): Stack marquee at uniform speed, Experience section (5 jobs), one metric per work card, Factuware screenshots. This spec covers the remaining improvements to UI, UX, legibility and calls to action. The hero photo is excluded (the owner has no photo yet).

Goals:

- A visitor finds how to make contact from any point of the page.
- Secondary text is comfortable to read.
- Work cards make clear that they open a detail.
- Sections look consistent.

## Current situation

- The sticky header has 4 nav links and the language link, no contact button (`src/components/Header.astro:39` lists the 4 section ids).
- Hero has two `.btn` (`src/components/Hero.astro:30-31`); Engage cards have their own `.btn` with a different style (`src/components/Engage.astro:25,58`); Contact uses `.cta` (`src/components/Contact.astro:40,44`). There is no single primary-button style.
- Work and AI cards show only a decorative `↗` (`src/components/Solutions.astro:34,87,120`); the whole card is clickable through the title button. Detail dialogs end with the bullets, with no contact action (`src/components/DetailDialog.astro`).
- The floating WhatsApp link has only an icon and an `aria-label` (`src/layouts/Base.astro:80`).
- Dialog titles are `h2` (`src/components/DetailDialog.astro:12`) while their cards use `h3` (`src/components/Solutions.astro:33`) and `h4` (`:86`).
- Status lines and metrics use the mono font at `.8125rem` (`src/components/Solutions.astro:37,126-127`); Experience period at `.85rem` (`src/components/Experience.astro:28`).
- Open source list is plain text in `.oss` (`src/components/Solutions.astro:99,155-157`).
- Section spacing: `.section { padding-block: 4.5rem }` (`src/styles/global.css:46`); Hero desktop min-height is `calc(100svh - ...)` (`sticky-header RF-17`).
- External links today: the Open source list links have no `target` (`src/components/Solutions.astro:102`); LinkedIn and GitHub in Hero (`src/components/Hero.astro:34-35`) and Contact (`src/components/Contact.astro:47-48`) have only `rel="me"`, no `target="_blank"`; only the WhatsApp button opens a new tab (`src/layouts/Base.astro:80`: `target="_blank" rel="noopener"`, with the label in `aria-label`).
- The "Empleo" Engage card has one CTA, "Ver LinkedIn": data `src/data/profile.ts:165-169`, link built in `src/components/Engage.astro:12` (`kind === 'job'` -> `profile.links.linkedin`) and rendered at `:25` with `rel="me"`. A CV link is noted as a TODO in `src/components/Engage.astro:8`; no CV file is served today (`plain-language RF-08`: "no dead CV link").
- Contact data already public: WhatsApp number in `https://wa.me/...` at `src/layouts/Base.astro:18` (button at `:80`); email shown as text and `mailto:` at `src/components/Contact.astro:45` and in `src/layouts/Base.astro:28`.
- There is no "Cómo empezamos" block today.
- Kept as is: 4 nav links, Hero CTAs "Hablemos" (`#contacto`) and "Ver trabajo" (`#trabajo`), Engage CTA texts, whole-card click, `--muted` status colour, ES/EN parity.

## In scope

### CTA

- **RF-01 Header CTA:** the sticky header shows a "Hablemos" / "Let's talk" button linking to `#contacto`, visually distinct from the 4 nav links, and visible in the header bar at every width, outside the collapsible menu (owner decision 2026-12-24; replaces "present in the mobile menu too"). The nav keeps exactly 4 section links (`plain-language RF-23` stays valid). _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **RF-02 Detail CTA:** every work and AI detail dialog ends with one line plus a button: "¿Necesitas algo así?" / "Need something like this?". The button closes the dialog and goes to `#contacto`.
- **RF-03 WhatsApp label:** the floating WhatsApp button shows a visible text label ("WhatsApp") on hover and on keyboard focus. Its accessible name is `whatsappLabel` plus the new-tab notice of RF-18 (the button already has `target="_blank"`).
- **RF-04 Contact form:** no work here. Blocked on the Web3Forms access key (`docs/features/contact-form/TASKS.md` T-10, T-11). Listed as a dependency only.
- **RF-05 One primary action:** the page has a single primary button style, used only for contact actions. The "Ver LinkedIn" CTA of the Empleo card counts as a contact action and uses the primary style; "Descargar CV" (RF-20) uses the secondary style (owner decision 2026-12-24). "Ver trabajo" uses the secondary style; other external links (open source, LinkedIn/GitHub in Hero and Contact) are plain links or secondary. Existing CTA texts of the Engage cards stay.

### UX

- **RF-06 Card affordance:** each work and AI card shows the visible text "Ver detalle" / "View details" next to (or instead of) the `↗` glyph. The whole card stays clickable. The glyph alone must not be the only cue. The visible "Ver detalle" / "View details" text is part of the card button's accessible name (label in name).
- **RF-07 Current job marker:** in Experience, items whose period ends in "actualidad" / "present" carry a small cyan dot and the text alternative "Actual" / "Current". Other items carry none.
- **RF-18 External links in new tab:** the "Ver código" / "View code" link of each Open source card (the project name is plain text, not a link), the LinkedIn and GitHub links in Hero and Contact, and the floating WhatsApp button opens in a new tab: `target="_blank"` with `rel="noopener noreferrer"` (LinkedIn and GitHub keep `rel="me"`: `rel="me noopener noreferrer"`). It tells assistive tech and sighted users that it leaves the page: visually hidden text "(se abre en una pestaña nueva)" / "(opens in a new tab)" plus the existing `↗` cue or an equivalent icon; on the WhatsApp button the notice is added to its accessible name; the accessible name of each "Ver código" / "View code" link includes the project name and the notice. Internal anchors and `mailto:` links are unaffected.
- **RF-08 Heading order:** no heading level is skipped or inverted in the DOM (today dialog titles are `h2` after their card's `h3`).

### Content

- **RF-19 "Cómo empezamos" block:** under the "Formas de trabajar" section, after the Engage cards and before the next section, a block titled "Cómo empezamos" / "How we start" drawn as a flow diagram of exactly 3 nodes joined by arrows, with no visible numbering. Each node = icon + short title + one detail line (ES / EN): _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
  1. "Me escribes" — "Por WhatsApp o correo, y me cuentas el problema." / "You write to me" — "On WhatsApp or by email, and tell me the problem."
  2. "Hablamos 30 minutos" — "Sin costo, para entender el alcance." / "We talk for 30 minutes" — "Free of charge, to understand the scope."
  3. "Recibes una propuesta" — "Por escrito: qué se hace, en cuánto tiempo y cuánto cuesta." / "You get a proposal" — "In writing: what gets done, how long it takes and what it costs."

  Layout: horizontal at wide widths, vertical (arrows pointing down) at narrow widths. Built in HTML/CSS (no image). Still an ordered list semantically (`<ol>` with 3 `<li>`) so the order is announced; arrows and icons are decorative (`aria-hidden`). Same surface tokens as the cards, no nav entry. No price, timeframe figure or response-time promise appears. Where the texts live (`ui.ts` or profile data) is decided in PLAN.
- **RF-20 CV download:** the "Empleo" Engage card, and only it, gets a secondary link "Descargar CV" / "Download CV" to a PDF served by the site, with the `download` attribute and file name `cv-robinson-ortega.pdf`. The link text states format and size ("PDF, 62 KB" or the real size at build time). The existing "Ver LinkedIn" CTA stays the primary one (a contact action, RF-05). The CV is Spanish only: the EN page links the same file and its text adds "(in Spanish)". The source file is outside the repo (`/home/robinson/Documentos/cv/out/cv-robinson-ortega.pdf`, generated 2026-12-24) and is copied in at implementation, not now. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_

### UI

- **RF-09 Equal media box:** the media box of the three work cards has the same aspect ratio; the image or diagram is fitted with `contain`, with no cropping of diagram text.
- **RF-10 "Qué puedo hacer" block (`src/components/Engage.astro:31`):** its six items use the same card surface and border tokens as the cards above them, or a clearly lighter list style with an icon. No unframed grey paragraphs. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **RF-11 Open source list:** each project is a card with name (plain text), description, tags and one link "Ver código" / "View code", using the same surface tokens as other cards. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **RF-12 Vertical rhythm:** section spacing uses one token. The gap between Hero and the first section, and between sections, is reduced so that at 1920x900 the first section title is visible without scrolling more than one viewport. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_

### Legibility

- **RF-13 Secondary text:** all body-level secondary text (status lines including the Hero status line, card descriptions, Engage "who/get", open source descriptions, Experience descriptions) is at least 0.9375rem and has contrast >= 4.5:1 on its background, checked against `docs/design/palette.md`.
- **RF-14 Status font:** status sentences longer than ~40 characters use the sans font. Mono stays for short labels, periods and metrics.
- **RF-15 Measure:** paragraphs in Hero and Experience are limited to about 70ch.
- **RF-16 Key figure:** in Experience descriptions a figure can be emphasized with `<strong>` (today: "de 2 minutos a 180 ms"). Data shape change to be defined in PLAN (no HTML strings in data).
- **RF-17 Long lists in dialogs:** when a solution's `built` list has more than 5 items it is shown in labelled groups (for `facturacion`: Sistema con servidor / Factuware / Firma electrónica; "Cliente del SRI propio" belongs to the Factuware group, owner decision 2026-12-24). Wording of items unchanged. Grouping data to be defined in PLAN.

## Out of scope

- Hero photo.
- Detail as separate pages or routes.
- Linking Experience items to work cards.
- Analytics or click measurement.
- New claims or metrics.
- Changing Stack (marquee kept by owner decision 2026-12-24). _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- Response-time promise anywhere on the site (no "Respondo en 24 h").
- Prices or delivery timeframes in any text.

## User flow

1. A visitor opens `/` or `/en/` and sees the header with 4 nav links and "Hablemos" / "Let's talk" in the bar from the first screen, at any width.
2. The visitor scans the work cards; each shows "Ver detalle" / "View details" and opens its dialog, which ends with "¿Necesitas algo así?" and a button that goes to `#contacto`.
3. At any point the visitor can use the header button, the Hero and Engage CTAs, or the WhatsApp button (label on hover and focus) to reach contact.
4. Under the Engage cards the visitor reads "Cómo empezamos" / "How we start": three steps from first message to written proposal.
5. In the "Empleo" card the visitor can download the CV as PDF (size shown; the EN page says it is in Spanish) or open LinkedIn.

## Data and business rules

- Every new text exists in both `src/data/profile.ts` / `src/data/profile.en.ts` and `src/i18n/ui.ts` (ES and EN in parallel).
- "Current" is derived from the period text ("actualidad" / "present"); the rule for how the data marks it is to be defined in PLAN.
- Data shape for the key figure (RF-16) and the dialog groups (RF-17): to be defined in PLAN.
- "Sin costo" / "free of charge" (RF-19, step 2) is a commitment declared by the owner, not a track-record claim: it needs a row in `docs/evidence.md` (source: owner, 2026-12-24). The 30-minute duration goes in the same row.
- The CV PDF (RF-20) contains the owner's phone and email, both already public (WhatsApp `src/layouts/Base.astro:18`; email `src/components/Contact.astro:45`). Every claim in the CV must already have a row in `docs/evidence.md`. Education (Instituto Tecnológico Superior Cordillera, 2016-2020) and courses come from LinkedIn (self-declared) and need evidence rows when RF-20 is implemented.
- No new claim without a row in `docs/evidence.md`. Texts added here (CTA labels, "Ver detalle", "Actual") are interface text, not claims.

## Behavior and alternative cases

| Situation | Expected behavior |
| --- | --- |
| Loading or action in progress | n/a (static site) |
| No data | An Experience item without "actualidad"/"present" shows no marker; a `built` list of 5 items or fewer stays ungrouped |
| Invalid input | n/a (no new inputs) |
| Error or excessive wait | n/a |
| No connection or interrupted connection | n/a (static site) |
| Unauthenticated or without permissions | n/a |
| Duplicate request or retry (idempotency) | n/a |
| Concurrency or data conflict | n/a |
| External dependency down or slow | Contact form depends on the Web3Forms key (RF-04); until then the mailto action stays as is |
| JavaScript off | Header CTA and Hero/Engage CTAs are plain links and keep working; the dialog CTA to be defined in PLAN |
| Reduced motion / reduced transparency / forced colors | Existing handling is kept; new elements add no motion |
| Keyboard only | Every CTA is reachable with visible focus; the WhatsApp label shows on focus |
| Narrow screen (390 px) | Header CTA stays visible in the bar, outside the collapsible menu; no horizontal scroll or overlap |

**Guidelines that do not apply and why:** loading, offline, authentication, idempotency and concurrency: the site is static, with no accounts and no new data entry.

## Request constraints

- Astro 7; plain CSS tokens in `src/styles/global.css`; no new dependency.
- One UI accent (cyan); amber only for the `//` signature (`docs/design/palette.md`).
- Text in both `profile.ts` / `profile.en.ts` and `ui.ts`.
- No new claim without a row in `docs/evidence.md`.
- Both languages (`/` and `/en/`) are always checked.

## Supersedes

These requirements are changed by this spec; amend their markers in the other SPECs when this one is approved.

- `work-cards WC-RF-79` ("whole card clickable, no visible 'Ver detalles' button"; decorative `↗`): amended by RF-06, which adds a visible "Ver detalle" text.
- `work-cards WC-RF-01` and `WC-RF-64` (card contents and one grid, `align-self: center` visual): amended by RF-06 (visible cue), RF-09 (equal media box).
- `work-cards WC-RF-65` (diagram `max-height: 16rem; object-fit: contain`): amended by RF-09 (shared aspect ratio).
- `work-cards WC-RF-80` (dialog contents: title `h2`, status, visual, bullets, close): amended by RF-02 (closing CTA), RF-08 (heading order), RF-17 (grouped bullets).
- `work-cards WC-CA-51` is unaffected (still 7 `<dialog>`, 0 `<details>`).
- `sticky-header RF-17` (Hero desktop `min-height: calc(100svh - var(--header-h) - var(--bar-top))`): amended by RF-12.
- `contact-form RF-18` and `RF-19` (WhatsApp "sober" style, icon only): amended by RF-03 (visible label on hover and focus; `aria-label` becomes `whatsappLabel` plus the new-tab notice, RF-18).
- `plain-language RF-08` (Engage: "three cards, each with who/get/one CTA"; Empleo: "no link, no placeholder href rendered" for the CV) and `plain-language CA-10` ("No dead CV link"): amended by RF-20 (a real CV link in the Empleo card once the file exists; the LinkedIn CTA stays the only CTA, the CV is a secondary link). The "CV PDF: needs data" notes (`plain-language` lines on Needs data) are closed by RF-20.
- `plain-language RF-44` (method line "Cómo trabajo" removed; Engage ends with the offer list) and `CA-36`: amended by RF-19 (Engage section now ends with "Cómo empezamos"; "Cómo trabajo" / "How I work" stays absent).
- `plain-language RF-24` ("Ver trabajo" links to `#trabajo`; "Hablemos" stays `#contacto`): kept; RF-05 only sets their button styles.
- Not superseded, kept: `plain-language RF-23` and `CA-22` (nav = 4); `plain-language CA-19` (headings do not skip levels, which RF-08 makes true in dialogs); `plain-language RF-30` (status colour `--muted`).

## Acceptance criteria

Every criterion is checked on the built `/` and `/en/`.

- **CA-01 · RF-01:** Given the header, when inspected, then the menu has exactly 4 nav links and the bar has 1 CTA whose `href` is `#contacto`, with text "Hablemos" / "Let's talk", styled differently from the nav links; the CTA is visible at 1920 px and at 390 px without horizontal scroll or overlap. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **CA-02 · RF-02:** Given each of the 7 detail dialogs (3 work, 4 AI), when opened, then it ends with the line "¿Necesitas algo así?" / "Need something like this?" and a button that, when activated, closes the dialog and moves the page to `#contacto`.
- **CA-03 · RF-03:** Given the floating WhatsApp button, when it is hovered or focused with the keyboard, then the text "WhatsApp" is visible; its accessible name equals `whatsappLabel` in `ui.ts` plus the new-tab notice of RF-18.
- **CA-04 · RF-04:** Given this spec, then no contact-form code changes; the dependency on `contact-form/TASKS.md` T-10 and T-11 is recorded.
- **CA-05 · RF-05:** Given all buttons and links on the page, when their computed styles are compared, then exactly one primary style exists and it is used only by contact actions (header CTA, Hero "Hablemos", Engage CTAs including "Ver LinkedIn", Contact, dialog CTA); "Ver trabajo", "Descargar CV" and the other external links use the secondary style or are plain links; Engage CTA texts are unchanged.
- **CA-06 · RF-06:** Given each work and AI card, then it shows the text "Ver detalle" / "View details"; clicking anywhere on the card opens its dialog; the `↗` glyph, if kept, is not the only cue; the card button's accessible name contains the visible text "Ver detalle" / "View details".
- **CA-07 · RF-07:** Given Experience, then items whose period ends in "actualidad" / "present" (2 today: Netby IT Consulting, Profesional independiente) carry a cyan dot with the text alternative "Actual" / "Current", and the other 3 carry none.
- **CA-08 · RF-08:** Given the heading outline of `dist/index.html` and `dist/en/index.html`, then no heading appears before its parent level and no level is skipped (`h3` never precedes its `h2`, dialog titles are one level below their card title's section).
- **CA-09 · RF-09:** Given the three work cards at 1920 px and at 390 px, then their media boxes have identical aspect ratio, `object-fit: contain` is applied, and no diagram text is cut.
- **CA-10 · RF-10:** Given the Engage "Qué puedo hacer" block, then its six items use the same surface and border tokens as the cards above, or a list style with an icon; no item is an unframed grey paragraph. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **CA-11 · RF-11:** Given the open source list, then each project is a card with name (plain text, not a link), description, tags and exactly one link "Ver código" / "View code"; the surface tokens equal those of the work cards. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **CA-12 · RF-12:** Given a 1920x900 viewport at scroll 0, then the first section title after Hero is visible within one viewport of scrolling; section spacing resolves from one token. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **CA-13 · RF-13:** Given status lines, card descriptions, Engage "who/get", open source descriptions and Experience descriptions, then computed `font-size` >= 15px and contrast >= 4.5:1 against their background (values from `docs/design/palette.md`).
- **CA-14 · RF-14:** Given status sentences longer than ~40 characters, then their computed font family is the sans font; periods, short labels and metrics remain mono.
- **CA-15 · RF-15:** Given paragraphs in Hero and Experience, then their computed width is <= ~70ch.
- **CA-16 · RF-16:** Given the Experience item with "de 2 minutos a 180 ms", then the figure renders inside `<strong>`; `profile.ts` and `profile.en.ts` contain no HTML strings.
- **CA-17 · RF-17:** Given the `facturacion` dialog, then its `built` items appear in 3 labelled groups (Sistema con servidor / Factuware / Firma electrónica; EN equivalents) with item wording unchanged; a dialog with 5 items or fewer shows an ungrouped list.
- **CA-18 · RF-18:** Given `/` and `/en/` built, then each open-source "Ver código" / "View code" `<a>` (accessible name includes the project name and the notice), the LinkedIn and GitHub links in Hero and Contact (still with `rel` containing `me`) and the WhatsApp button have `target="_blank"` and `rel` containing `noopener` and `noreferrer`, and an accessible name that includes the new-tab notice (the WhatsApp one also includes `whatsappLabel`); `mailto:` and `#` links have no `target`.
- **CA-19 · general:** Given the project, then `npm run build` passes; keyboard-only navigation reaches every CTA with visible focus; a 390 px viewport shows no horizontal scroll; ES and EN have the same elements.
- **CA-20 · RF-19:** Given `/` and `/en/`, then after the Engage cards and before the next section there is a block titled "Cómo empezamos" / "How we start" with an `<ol>` of exactly 3 `<li>`, each with a title and a detail line equal to the RF-19 texts in that order; no visible numbering; nodes joined by arrows (horizontal at wide widths, vertical at narrow widths); arrows and icons are `aria-hidden`; the block has no nav entry and no price or timeframe figure appears in it. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **CA-21 · RF-20:** Given `/` and `/en/`, then the link "Descargar CV" / "Download CV" exists only in the "Empleo" card; its `href` resolves to a file in `dist/`; it has the `download` attribute with `cv-robinson-ortega.pdf`; its text states "PDF" and the size; the EN text adds "(in Spanish)"; the "Ver LinkedIn" / "View LinkedIn" CTA is still present and primary. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_

## How the behavior is verified

| Criterion | Conditions and steps | Expected result |
| --- | --- | --- |
| CA-01 | Inspect `dist/index.html` and `dist/en/index.html` header; check the bar at 1920 and 390 px | 4 nav links in the menu + 1 CTA `#contacto` in the bar, visible at 1920 and 390 px, in both |
| CA-02 | Open each dialog in a browser; activate the CTA | Dialog closes; URL hash `#contacto` |
| CA-03 | Hover, then Tab to the WhatsApp button; read its accessible name | Label "WhatsApp" visible; name = `whatsappLabel` + new-tab notice |
| CA-04 | Review the diff | No change under contact form code |
| CA-05 | Compare computed styles of all buttons/links | One primary style, contact actions only |
| CA-06 | Look at each card; click its body | "Ver detalle" text visible; dialog opens |
| CA-07 | Inspect Experience in both languages | 2 markers with "Actual"/"Current"; 3 without |
| CA-08 | Extract heading outline from both `dist` files | No inversion, no skipped level |
| CA-09 | Measure media box size at 1920 and 390 px | Same ratio; contain; no cropping |
| CA-10 | Compare Engage items with card tokens | Same tokens or icon list |
| CA-11 | Inspect open source cards | Name, description, tags, link; same tokens |
| CA-12 | Load at 1920x900, scroll 0 | First section title visible within one viewport |
| CA-13 | Computed styles + contrast calculation from palette | >= 15px and >= 4.5:1 |
| CA-14 | Computed font family of status lines | Sans for > ~40 characters |
| CA-15 | Computed width of Hero and Experience paragraphs | <= ~70ch |
| CA-16 | Inspect Experience markup and data files | `<strong>` present; no HTML in data |
| CA-17 | Open `facturacion` dialog | 3 labelled groups; items unchanged |
| CA-18 | Inspect `dist` markup of the Open source list, Hero and Contact social links and the WhatsApp button in both languages; read accessible names | `target="_blank"`, `rel` with `noopener noreferrer` (`me` kept), name includes the notice |
| CA-20 | Inspect `dist/index.html` and `dist/en/index.html` after the Engage cards | `<ol>` with 3 `<li>` (title + detail) equal to RF-19 texts; 2 arrows and 3 icons `aria-hidden`; no numbering; no figures |
| CA-21 | Inspect the Empleo card in both `dist` files; check the `href` target exists in `dist/`; grep for the link elsewhere | One link, in Empleo only; file present; `download` set; EN has "(in Spanish)" |
| CA-19 | `npm run build`; Tab through the page; resize to 390 px | Build passes; focus visible; no horizontal scroll |

Evidence and tooling (browser script, axe or manual) to be defined in PLAN. No criterion is marked as passed during specification.

## Pending decisions

Questions for the owner, each with its outcome:

1. **Q1: RESOLVED (owner, 2026-12-24):** the nav keeps 4 links; no "Experiencia" entry. RF-01 does not depend on it. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
2. **Q2: RESOLVED (owner, 2026-12-24):** "Cómo empezamos" enters scope (RF-19); the 30-minute call is free; no timeframes or prices are stated.
3. **Q3: RESOLVED (owner, 2026-12-24):** no response-time promise anywhere (Out of scope).
4. **Q4: RESOLVED (owner, 2026-12-24):** a general CV exists (generated 2026-12-24, outside the repo); download enters scope (RF-20).
5. **Q5: RESOLVED (owner, 2026-12-24):** wording confirmed as written: RF-01 "Hablemos" / "Let's talk" and RF-02 "¿Necesitas algo así?" / "Need something like this?".
6. **Q6: RESOLVED (owner, 2026-12-24):** RF-18 extends to LinkedIn, GitHub and WhatsApp links.

Also pending, to define in PLAN: where the RF-19 texts live (`ui.ts` or profile data), how the CV file and its size reach `dist/` (RF-20), data shape for RF-16 and RF-17, how "current" is marked in data (RF-07), the single spacing token (RF-12), the dialog CTA without JavaScript.

## Amendments

2026-12-24, after the PLAN review:

1. RF-01 / CA-01: header CTA in the bar at every width, outside the collapsible menu: confirmed by the owner.
2. RF-05 / CA-05 / RF-20 / CA-21: "Ver LinkedIn" is a contact action (primary); "Descargar CV" secondary: confirmed by the owner.
3. RF-17 / CA-17: "Cliente del SRI propio" goes in the Factuware group: confirmed by the owner.
4. RF-06 / CA-06: "Ver detalle" text is part of the card button's accessible name: technical precision, no behaviour change in scope.
5. RF-11 / RF-18 / CA-11 / CA-18: open-source name is plain text, one "Ver código" link per card with name and notice in its accessible name: technical precision, no behaviour change in scope.
6. RF-13: the Hero status line is listed as secondary text: technical precision, no behaviour change in scope.
7. 2026-12-24, owner request after seeing T-05: RF-19 / CA-20 — diagram without numbering instead of a numbered list; texts split into title + detail.

<!-- BEFORE REQUESTING APPROVAL
Check that the scope is agreed, the flows are coherent, the relevant points
of the project guidelines are covered and each requirement has verifiable criteria.
Resolve doubts and pending markers. Keep the technical design in PLAN.md.
-->
