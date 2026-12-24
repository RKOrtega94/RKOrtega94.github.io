# PLAN: UI, UX, legibility and CTA improvements

**Reference SPEC:** `docs/features/ui-ux-improvements/SPEC.md`
**Reviewed spec version:** Approved, with amendments of 2026-12-24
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
| `src/styles/global.css` | `.section { padding-block: 4.5rem }` (:46); tokens only in `:root` (:2-28). No `.btn`, `.btn-ghost`, `.cta`, `.sr-only` or card class exists globally. |
| `src/components/Hero.astro` | `.btn` and `.ghost` are Astro-scoped (:66-69); `.sr-only` scoped (:99); status `.875rem` (:58); summary `max-width: 36rem` (:61); desktop `min-height: calc(100svh - var(--header-h) - var(--bar-top))` plus `padding-block: 4rem` (:57); LinkedIn/GitHub `rel="me"` (:34-35). |
| `src/components/Engage.astro` | local scoped `.btn` (:58), CTA at :25; `kind === 'job'` -> LinkedIn (:12); CV TODO (:8); cards are an element selector `article` (:46), not a class; offer items `.offer div` have no surface (:55); `dd` already `.9375rem` (:57). |
| `src/components/Contact.astro` | local scoped `.cta` (:58-59, `button.cta` :67), used at :40 and :44; social links `rel="me"` (:47-48). |
| `src/components/Solutions.astro` | work card `h3` (:33), AI card `h3#sol-ai` (:80) with `h4` items (:86); `↗` is `<span class="go" aria-hidden>` (:34, :87) in `.go` (:120); `.status` `.8125rem` mono (:37, :126); open source `<li><a class="mono"><p>` (:99-106, CSS :155-157), no `target`; scoped `.sr` (:143); diagram `max-height: 16rem` (:132), scroll box below 64rem (:134-137). |
| `src/components/DetailDialog.astro` | props `{ id, title, status?, items: string[] }` (:4); title is `h2` (:12), styled by element selector (:49); `.status` `.8125rem` (:52); one delegated click script (:67-73) that already closes the dialog for any `[data-close]` descendant and never calls `preventDefault`. |
| `src/components/Header.astro` | the mobile menu IS the `ul#site-menu` popover (:19), inline from 64rem; spy and menu-close scripts select `#site-menu a` (:38, :55); `ids` of the spy are the 4 sections (:39); bar is a flex `.wrap` (:60). |
| `src/components/Experience.astro` | `<p class="mono period">` `.85rem` (:16, :28); description `<p>` has no `max-width` (:18). |
| `src/layouts/Base.astro` | WhatsApp `<a class="wa" target="_blank" rel="noopener" aria-label={t.whatsappLabel}>` (:80), 48 px fixed square (:28). |
| `src/i18n/ui.ts` | `ui` is `as const`; `whatsappLabel` already ends with "(se abre en una pestaña nueva)" / "(opens in a new tab)" (:48, :87). |
| `src/data/profile.ts` / `profile.en.ts` | `Solution.built: string[]` (:72); `Job` has company/title/period/description (:199-204); EN `experience` = ES spread + `experienceText[company]` (en:161-168), so any ES field reaches EN unless overridden; EN `solutionText` is `Pick<es.Solution, ... 'built' ...>` (en:62); projects have `name, description, tags, url` (:172-197), EN overrides only `description` (en:156-159); `engage[2]` is `kind: 'job'` (:164). |
| Assets | work-card media: Factuware and Salonware `feature.png` 1024x500; diagram `arquitectura.{es,en}.png` 1988x807 / 1982x807. CV source `/home/robinson/Documentos/cv/out/cv-robinson-ortega.pdf`, 63226 bytes (= 62 KB). `public/` holds favicon, og.png, robots.txt only. |
| Tests | `package.json` scripts: dev, build, preview, astro, diagrams. No test framework. |

**Contrast of `--muted` (computed with the WCAG formula, matches `docs/design/palette.md`):** `#94A0B8` on `--bg` 7.19:1, on `--surface` 6.52:1; `--ok` 9.85 / 8.93. All >= 4.5:1: no palette change needed for RF-13. Dialog and cards sit on `--surface` (worst case 6.52).

**Conventions:** plain CSS tokens in `:root`; component styles scoped, shared ones global; text in `ui.ts` and the two profile files in parallel; Astro 7, no new dependency.

## Proposed solution

Static site, no new route, component or dependency. Shared look moves to `global.css`; behaviour reuses what exists.

**Global (T-01).**
- RF-05: global `.btn` (today's Hero/Contact look: `--text` fill, `--bg` text, cyan on hover) = the only primary; global `.btn-ghost` = secondary (today's Hero `.ghost`). Hero `.ghost` -> `.btn-ghost`; Engage `.btn` (outlined) and Contact `.cta` migrate: Engage mailto and "Ver LinkedIn" -> `.btn`, Contact -> `.btn`. Engage keeps `align-self`/`margin-top: auto` locally. External links stay plain links; "Ver trabajo" -> `.btn-ghost`.
- RF-12: `--section-gap` in `:root`, used by `.section` and by Hero `padding-block`. Proposal: `3.5rem` (today 4.5rem) and Hero desktop `min-height: calc(100svh - var(--header-h) - var(--bar-top) - 2 * var(--section-gap))` so the next section title enters the first viewport at 1920x900. Starting values, tuned in the browser against CA-12.
- RF-13: `--text-secondary: .9375rem` applied to `.status` in Solutions (:126), DetailDialog (:52) and Hero (:58); card descriptions, Engage who/get, open source descriptions and Experience descriptions already inherit 1rem (verified, no change). Hero status is a status line, so it is included (SPEC RF-13, amendment 2026-12-24). `.period` stays a mono label; metrics unchanged.
- RF-14: `.status` in Solutions/DetailDialog/Hero use the sans family (`font-family: inherit`, no `.mono` class on them); `.mono` stays on periods, short labels, `.metric strong`. No length logic in CSS: every status string is sans so ES and EN stay equal (EN "In development. Demo with test data." is 36 chars, ES 48).
- RF-15: `max-width: 70ch` on `.summary` (Hero) and Experience `p`. Hero's `36rem` is tighter, so it is kept as `min(36rem, 70ch)`: no visual change.
- RF-18: global `.sr-only` (the Hero copy and Solutions `.sr` are identical and are removed).
- RF-10: no card class exists, so add a global `.card` (`--surface`, `1px --line`, `--radius`); Engage `article`, Solutions `article` and the new open source cards use it; `.offer div` gets it plus padding.

**Header (T-02, RF-01).** `<a class="btn" href="#contacto">{t.headerCta}</a>` placed after `</nav>`, before the language link; outside `ul#site-menu`, so the spy (`#site-menu a`), the active capsule and the menu-close handler ignore it with no script change. It is visible at every width (also at 390 px, next to the menu button). Strings `headerCta`: "Hablemos" / "Let's talk".

**Work cards and dialog (T-03).**
- RF-06: the cue span moves inside the card's title button (button content = title + cue): `<span class="go">{t.viewDetail} <span aria-hidden="true">↗</span></span>` ("Ver detalle" / "View details"). The cue keeps its absolute position in the card corner and is not `aria-hidden`; only the `↗` glyph is. Accessible name becomes "<title> Ver detalle" (label in name). Stretched click unchanged. Title `padding-right` adapted so text does not overlap.
- RF-02: `DetailDialog` footer: `<p>{t.needSomething}</p><a class="btn" href="#contacto" data-close>{t.contactCta...}</a>` ("¿Necesitas algo así?" / "Need something like this?"; button text reuses `ctaPrimary`). The existing delegated handler (`closest('[data-close]')` -> `dialog.close()`) closes it and the default navigation proceeds: no new script. No-JS: dialogs cannot open without JS (opener is `showModal()`), so no fallback is needed; this resolves the SPEC's pending item.
- RF-08: new prop `level: 3 | 4`. Work dialogs pass 3 (card title `h3`), AI dialogs pass 4 (items `h4`); the title element is `h{level}` with a class selector instead of `h2`. Group labels use `level + 1` (work -> `h4`; AI never groups). Outline: h1 > h2 section > h3 card title, h3 dialog title, h4 group label; AI: h3 `sol-ai` > h4 item title, h4 dialog title. Engage "Cómo empezamos" is `h3` beside "Qué puedo hacer" `h3`. No level skipped.
- RF-17: `type BuiltGroup = { label: string; items: string[] }`; `Solution.built: string[] | BuiltGroup[]` (one field). `DetailDialog.items` takes the same union; it renders `<h{level+1}>` + `<ul>` per group when `typeof items[0] === 'object'`, else the current `<ul>`. EN `Pick<..., 'built'>` follows the type. `facturacion` bullet -> group (existing order and wording kept):
  - Sistema con servidor / Server-based system: bullets 1 (modular monolith), 2 (tax module, licensing), 3 (Angular panel).
  - Factuware: bullet 4 (the app), bullet 6 (own SRI client; it is what the app uses to send; owner decision 2026-12-24).
  - Firma electrónica / Electronic signature: bullets 5 (own signing library), 7 (Firmaware), 8 (signature validation).
  `saas` (2), `arquitectura` (3) and the AI lists (<= 3) stay flat.
- RF-09: the media box (`.visual`, three work cards) gets `aspect-ratio: 1024 / 500` (Factuware/Salonware feature images), children `width:100%; height:100%; object-fit: contain`. The arquitectura diagram (2.46:1) letterboxes slightly. `max-height: 16rem` is dropped.

**Experience (T-04).** `Job.current?: boolean` and `Job.highlight?: string`. ES: Netby and Profesional independiente `current: true`; Abitmedia `highlight: 'de 2 minutos a 180 ms'`. EN `experienceText` entries carry their own `highlight: 'from 2 minutes to 180 ms'` (the spread would otherwise give it the ES text, which is not in the EN description) and `current` is inherited by the spread. The component splits `description` at the first occurrence of `highlight` and wraps it in `<strong>`; if not found, plain text. Marker (RF-07): cyan dot (`--primary`, `aria-hidden`) + `<span class="sr-only">{t.current}</span>` in the period line ("Actual" / "Current"). Data has no HTML.

**Engage (T-05).**
- RF-19: after `dl.offer`, end of the section (per the SPEC's "Supersedes" for `plain-language RF-44`, and still after the cards for CA-20): `<h3>{t.startTitle}</h3><ol class="start">` over `t.startSteps` (`{ title, detail }[]`, 3 items, `ui.ts`, es/en), drawn as a flow diagram without numbers: each `<li>` is a node on the `.card` surface with an inline SVG icon (`currentColor`, `aria-hidden`), `<strong>` title and detail line; a CSS arrow (`aria-hidden`) between nodes, horizontal at >= 48rem, vertical below. Texts verbatim from RF-19. Evidence row added by the implementation task: "primera llamada de 30 minutos sin costo", declared by the author, 2026-12-24.
- RF-20: copy the PDF to `public/cv-robinson-ortega.pdf`. In the frontmatter `statSync(join(process.cwd(), 'public', 'cv-robinson-ortega.pdf')).size`, formatted `Math.round(bytes / 1024)` KB. Only the `kind === 'job'` card (the `Empleo` entry, `profile.ts:164`) renders `<a class="btn-ghost" href="/cv-robinson-ortega.pdf" download="cv-robinson-ortega.pdf">` with `t.downloadCv(size)` = "Descargar CV (PDF, 62 KB)" / "Download CV (PDF, 62 KB, in Spanish)". Remove the TODOs at `Engage.astro:8` and `profile.ts:147`. Evidence rows for education (Instituto Tecnológico Superior Cordillera, 2016-2020) and courses: LinkedIn, self-declared, 2026-12-24.

**Open source, external links, WhatsApp (T-06).**
- RF-11: each `projects` item is a `.card` with name (`h4` under the `h3` "Open source"), description, tags chips (field `tags: string[]` exists in `profile.ts:176-194`; EN inherits it by spread) and one link `t.viewCode` ("Ver código" / "View code"). The name is plain text so there is no duplicate link to the same URL; the link's accessible name is "Ver código {name} (se abre en una pestaña nueva)" via `sr-only` spans.
- RF-18: strings `newTab` ("(se abre en una pestaña nueva)" / "(opens in a new tab)"). Open source, LinkedIn/GitHub in Hero and Contact get `target="_blank"`, `rel="me noopener noreferrer"` (open source: `noopener noreferrer`), `<span class="sr-only"> {t.newTab}</span>` and an `aria-hidden` `↗`. WhatsApp: `rel="noopener noreferrer"`, `aria-label={`${t.whatsappLabel} ${t.newTab}`}`. The notice is removed from `whatsappLabel` (ui.ts:48, :87) so it is not announced twice.
- RF-03: `<span class="wa-label" aria-hidden="true">WhatsApp</span>` inside `.wa`; hidden by default, shown on `.wa:hover` and `.wa:focus-visible` (the button grows to fit; no animation added). `aria-hidden` because the `aria-label` names the link.

**Documents (T-07).** Amend the superseded markers listed in the SPEC "Supersedes" in `work-cards`, `sticky-header`, `contact-form`, `plain-language`; add the evidence rows named above.

## Affected modules and components

Not applicable (single Astro app, no modules). Impact is on shared data types (`Solution`, `Job`) and `DetailDialog` props.

| Component or path | Action | Change and responsibility | Related requirement |
| --- | --- | --- | --- |
| `src/styles/global.css` | modify | `--section-gap`, `--text-secondary`, `.btn`, `.btn-ghost`, `.card`, `.sr-only` | RF-05, 10, 12, 13, 14, 15, 18 |
| `src/components/Header.astro` | modify | CTA link, its style hook | RF-01 |
| `src/components/Hero.astro` | modify | classes, status size/font, 70ch, section gap, social links | RF-05, 12-15, 18 |
| `src/components/Solutions.astro` | modify | "Ver detalle", media box, status font, open source cards, `level` | RF-02, 06, 08, 09, 11, 14, 18 |
| `src/components/DetailDialog.astro` | modify | `level`, groups, footer CTA | RF-02, 08, 17 |
| `src/components/Experience.astro` | modify | marker, `<strong>` figure, 70ch | RF-07, 15, 16 |
| `src/components/Engage.astro` | modify | global buttons, `.card`, "Cómo empezamos", CV link | RF-05, 10, 19, 20 |
| `src/components/Contact.astro` | modify | `.cta` -> `.btn`, social links | RF-05, 18 |
| `src/layouts/Base.astro` | modify | WhatsApp label, `rel`, `aria-label` | RF-03, 18 |
| `src/i18n/ui.ts` | modify | `headerCta`, `viewDetail`, `needSomething`, `viewCode`, `newTab`, `current`, `startTitle`, `startSteps`, `downloadCv`; `whatsappLabel` without the notice | RF-01-03, 06, 07, 11, 18-20 |
| `src/data/profile.ts`, `profile.en.ts` | modify | `Solution.built` union + `facturacion` groups; `Job.current`/`highlight`; remove CV TODO | RF-07, 16, 17, 20 |
| `public/cv-robinson-ortega.pdf` | create | copy of the source PDF | RF-20 |
| `docs/evidence.md`, other SPECs | modify | evidence rows, superseded markers | RF-19, 20 |

## Data and contracts

- **Models:** `BuiltGroup`, `Solution.built: string[] | BuiltGroup[]`, `Job.current?`, `Job.highlight?` (above). No HTML in data (CA-16).
- **Identifiers and constraints:** `highlight` must be a substring of `description`; not found -> plain text, no error. `current` is set by hand next to a period that ends in "actualidad"/"present"; CA-07 checks they agree.
- **Source of displayed data:** profile files and `ui.ts`, ES and EN in parallel. CV size read from the file at build time.
- **Persistence, API, migrations, compatibility:** not applicable (static site, no stored data).

## State, operations and errors

- **Transactions, concurrency, retries:** not applicable.
- **Errors:** missing CV file would fail the build at `statSync` (wanted: no dead link, `plain-language CA-10`).
- **No JavaScript:** header, Hero, Engage CTAs, CV link and "Cómo empezamos" are static HTML; the dialog CTA exists only inside dialogs, which need JS to open. WhatsApp label works with `:hover`/`:focus-visible`.
- **Reduced motion/transparency, forced colors:** no motion added; new surfaces use existing tokens.

## Dependencies and configuration

None added. `node:fs`/`node:path` in the Engage frontmatter run at build time. `astro.config.mjs` unchanged; `public/` files are copied to `dist/` as-is.

## Validation strategy

No test framework exists and none is added (checks are build + DOM + browser).

| Criterion | Method | Environment | Expected evidence |
| --- | --- | --- | --- |
| CA-01, 02 (markup), 06, 07, 08, 16, 17, 18, 20, 21 | grep/DOM script on `dist/index.html` and `dist/en/index.html` (header links, dialog footer, "Ver detalle", markers, heading outline, groups, `target`/`rel`, `<ol>`, CV link and file in `dist/`) | `npm run build` | counts and attributes pasted in TASKS.md |
| CA-02 (behaviour) | open each of the 7 dialogs, activate CTA | Chrome, dev server | dialog closed, hash `#contacto` |
| CA-03 | hover and Tab to WhatsApp; read accessible name | Chrome | label visible; name = label + notice |
| CA-05 | computed styles of every button/link | Chrome, 1920x900 | one primary, contact only |
| CA-09, 12, 13, 14, 15 | computed ratio/size/family/width; scroll-0 screenshot | Chrome, 1920x900 and 390 px | equal ratio, `contain`, >= 15px, sans, <= 70ch |
| CA-10, 11 | compare tokens of items with cards | Chrome | same surface/border |
| CA-04 | review diff | git | no contact form code touched |
| CA-19 | `npm run build`; Tab through the page; 390 px | Chrome | passes, focus visible, no horizontal scroll, ES/EN same elements |

Contrast: computed by hand from the palette (see context): 7.19 / 6.52. **Regression checks:** nav still 4 links and spy intact; `WC-CA-51` (7 `<dialog>`, 0 `<details>`); scroll reveal on the new `<ol>`. **Commands:** `npm run build`; `npm run dev`. **Limitations:** browser checks (CA-03, 05, 09-15, 19) are run by the orchestrator in Chrome; real-device keyboard and screen reader are not available here.

## Implementation order

1. T-01 global tokens and buttons (RF-05, 12, 13, 14, 15; `.card`, `.sr-only`). Check: build.
2. T-02 header CTA (RF-01).
3. T-03 work cards and dialog (RF-06, 02, 08, 09, 17).
4. T-04 Experience marker and figure (RF-07, 16).
5. T-05 Engage: block frame, "Cómo empezamos", CV (RF-10, 19, 20).
6. T-06 open source cards, external links, WhatsApp label (RF-11, 18, 03).
7. T-07 amend superseded markers in the other SPECs, add evidence rows.
8. T-08 validation of all CA in both languages and at 390 px.

T-02..T-06 depend only on T-01 (and T-03 before T-06 for the shared `level` prop). RF-04 has no task (dependency on `contact-form/TASKS.md` T-10, T-11).

## Risks and pending decisions

- **Resolved (owner, 2026-12-24):**
  - Header CTA: visible in the bar at every width, outside the `ul#site-menu` popover (SPEC RF-01 / CA-01 amended).
  - "Ver LinkedIn" is a contact action and stays primary; "Descargar CV" is secondary (RF-05, CA-05, RF-20, CA-21 amended).
  - `facturacion` bullet 6 (own SRI client, "Cliente del SRI propio") belongs to the Factuware group (RF-17).
  - RF-06: the cue is inside the title button, so "Ver detalle" is part of the accessible name.
  - RF-13: the Hero status line is secondary text (14 px raised to `.9375rem`).
  - RF-18 / RF-11: project name is plain text; one "Ver código" link per card with name and notice in its accessible name.
- **Technical facts found (plan decision kept):**
  - `whatsappLabel` already contains the new-tab notice (`ui.ts:48,87`); appending `newTab` would duplicate it. Plan strips it from the label.
  - Hero `summary` is already `max-width: 36rem` (`Hero.astro:61`), tighter than 70ch.
  - No card class exists to reuse (`Engage.astro:46`, `Solutions.astro:113` are element selectors); plan adds global `.card`.
  - `.btn`, `.ghost`, `.cta`, `.sr-only`, `.sr` exist but scoped, not global.
- **Open, browser tuning only:**
- **Header width at 390 px:** brand + CTA + language + menu button must fit without scroll or overlap (CA-01).
- **RF-09:** below 64rem the diagram scrolls sideways (`min-width: 37.5rem`, `Solutions.astro:134-137`); a fixed ratio box with `contain` may shrink the image. Tune in the browser at 390 px.
- **RF-12 values** (`3.5rem`, hero min-height) are proposals, tuned against CA-12.
- **Pending decisions:** none.

<!-- BEFORE REQUESTING APPROVAL
Check that the plan covers the requirements, respects the exclusions, reuses
verified components and makes it possible to demonstrate all acceptance criteria.
Resolve doubts and pending markers. If the spec changed, review its impact.
After approving the plan, derive TASKS.md with IDs, dependencies, RF/CA references
and checks. Do not mark a task as done without performing its validation;
if it is blocked, record the reason.
-->
