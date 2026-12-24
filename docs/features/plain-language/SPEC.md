# SPEC: Plain language + ways to work with me (ES/EN)

**Status:** Approved (Amendment 1, 2026-12-14) <!-- Draft | In review | Approved -->

Open items left (CV PDF, WhatsApp/agenda, dated experience, see "Needs data") are non-blocking: nothing is rendered for them.

## Amendment 1 (2026-12-14): 4 sections

User-approved. The page is Hero + 4 sections. Prior IDs are kept; where Amendment 1 overrides one, the old text is marked SUPERSEDED (inline) and the new ID rules. Everything not listed here (copy tables T-01..T-63, evidence rules, a11y) still applies unless an item below says otherwise.

### New page structure

| # | Section | h2 / nav label (ES / EN) | id | Absorbs |
| --- | --- | --- | --- | --- |
| 0 | Hero | n/a (no nav entry) | n/a | n/a |
| 1 | Ways to work with me | Formas de trabajar conmigo / Ways to work with me | `#trabajar` | Engage + Services (offer list) + HowIWork (one summary line) |
| 2 | Work | Trabajo / Work | `#trabajo` | Solutions + AI card + Apps screenshots + open source row + Experience (only if data exists) |
| 3 | Stack | Stack / Stack | `#stack` | unchanged (evidenced + "También he usado") |
| 4 | Contact | Contacto / Contact | `#contacto` | unchanged |

### New requirements

- **RF-17 Four sections:** `Home.astro` renders Hero, then exactly 4 `<section>`s in the order of the table above, each with one `h2` and `aria-labelledby`. Nothing else renders between them. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **RF-18 Section 1 content:** three cards (Proyecto, Refuerzo de equipo, Empleo) as RF-08, plus: (a) the offer list (former Services items T-02..T-07) rendered inside the Proyecto card as a list of what Robinson builds; (b) one line under the cards summarizing the 4 steps of HowIWork (T-60, short form, not an `<ol>`) (SUPERSEDED by RF-44, Amendment: method line removed). Card titles and offer-list titles must not overlap in meaning or wording (today T-62 "Tu sistema creció..." vs "Quieres que el sistema crezca..." duplicate); each offer item has a distinct title. Offer list (Q1, resolved): noun-phrase titles Migración, Web, Móvil, Arquitectura, Análisis, Agentes de IA (EN: Migration, Web, Mobile, Architecture, Analysis, AI agents), each followed by its short plain description (T-02..T-07 bodies, ES/EN). Cards are read in sequential order 01, 02, 03 (RF-21).
- **RF-19 Section 2 content:** in this order: (a) solution cards `facturacion`, `firma` (SUPERSEDED by WC-RF-68: merged into `facturacion`), `saas`, `arquitectura` with per-card `status`; (b) an AI card built from the current Ai section content (T-08..T-24: method/kits, agents with sources, AI inside the app, MCP), NOT from the deleted `ia` solution; (c) Salonware card (`saas`) includes the Apps screenshots; (d) open source projects (T-39..T-42) as a closing row of links: name + link + one short description, no tags (Q3); (e) Experience, rendered only when data exists (today: nothing); no anchor, no nav entry (Q2). Every card keeps a status line.
- **RF-20 AI card status (from evidence):** status line states MCP server in development (rama `dev`, L34) and MCP client off by default (L35). ES: "Conexión con otras herramientas (MCP): en desarrollo." EN: "Connection to other tools (MCP): in development." Plain words; evidence L34/L35 unchanged. No production wording.
- **RF-21 Card order (amended by Amendment 3: column-major masonry in section 1):** card grids in sections 1 and 2 read sequentially (01, 02, 03...) in DOM order. Card grids use CSS grid without `order` reordering; the solutions list in section 2 (`#trabajo`) is the exception: it is packed in CSS columns (column-major), **amended by RF-41**. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **RF-22 Facturacion SRI wording once:** the SRI test environment is stated only in the card `status` (T-52). It is removed from the bullet (T-29 shortens, see below).
- **RF-23 Nav = 4:** Header nav has exactly 4 entries, in page order: Formas de trabajar (`#trabajar`), Trabajo (`#trabajo`), Stack (`#stack`), Contacto (`#contacto`). No other entries. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **RF-24 Hero CTA:** "Ver trabajo" links to `#trabajo`. "Hablemos" stays `#contacto`. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **RF-25 No dangling anchors:** the ids `#soluciones`, `#ia`, `#servicios`, `#metodo`, `#proyectos`, `#apps` (and `#experiencia` if Experience is not rendered) must not exist as link targets: no `href` to them anywhere (components, `ui.ts`, `profile*.ts`, docs examples). In-page links resolve only to `#trabajar`, `#trabajo`, `#stack`, `#contacto`. Inner sub-anchors inside section 2 are allowed only if they have a link to them and a target. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **RF-26 Components removed from Home:** `Services.astro`, `HowIWork.astro`, `Ai.astro`, `Apps.astro`, `Projects.astro` are no longer imported or rendered by `Home.astro` (PLAN says delete vs reuse).
- **RF-27 Hero summary last sentence (USER, review fix):** the last sentence of T-01 is T-68. First sentences unchanged (RF-16 still applies).
- **RF-28 No duplicated qualifiers:** the status line is the only place for test/local qualifiers. Remove the duplicated sentence from `built[]` of `facturacion` and `arquitectura` (T-69). CA-03 reads: SRI in the problem and in the status, title without SRI.
- **RF-29 Evidence row RFC 3161 (`docs/evidence.md:46`):** drop "confirmar redacción"; cite `/mnt/datos/proyectos/kmp-signer/README.md:4-5,25,28` for the capability; the gloss ("sello de tiempo") stays generic.
- **RF-30 Status line colour:** `var(--muted)` instead of `--ok` (`Solutions.astro:47`).
- **RF-31 Hero entrance:** `.hero .text > :nth-child(6)` gets `animation-delay: .3s` in `src/styles/global.css:55-59`.
- **RF-32 Typing:** `engage` kind is an `as const` union; the subjects map is typed by that union (no `Record<string,string>` cast).
- **RF-33 CSS:** merge the split `.mail` rule in `Contact.astro`; no new global abstraction.
- **RF-34 Nits:** CV TODO comment moves next to `engage` (`profile.ts:193`); remove double blank lines (`profile.ts:27`, `profile.en.ts:20`); `howIWork.title` lives in the profile files (see PLAN C2).
- **RF-35 Scope exclusion:** `CLAUDE.md` and `.claude/agents/sdd-orchestrator.md` are NOT part of this feature (separate commit).

### Superseded by Amendment 1

| Old ID | Status | Replaced by |
| --- | --- | --- |
| RF-08 (position: "right after Hero", cards only) | PARTIALLY SUPERSEDED: Engage stays, id `#trabajar`, now also holds offer list + method line | RF-17, RF-18 |
| RF-09 (CTA "Ver trabajo" -> solutions anchor) | PARTIALLY SUPERSEDED: target is `#trabajo` | RF-24 |
| RF-10 (Services as its own section with problem titles) | SUPERSEDED: Services is not a section; titles must not overlap (T-62 to be reworded, open question 1) | RF-18 |
| RF-11 (status per solution) | KEPT; extended with AI card status | RF-19, RF-20 |
| RF-12 (HowIWork section, `<ol>`) | SUPERSEDED: one summary line inside section 1 | RF-18 |
| RF-15 (order of 11 sections, nav entry for Engage only) | SUPERSEDED | RF-17, RF-23 |
| RF-05 clause "the Ai section stays and is the only place" | SUPERSEDED: Ai content becomes the AI card in section 2; solution `ia` stays deleted | RF-19 |
| T-29 last sentence ("Por ahora, la emisión es contra el ambiente de pruebas del SRI.") | SUPERSEDED: removed from the bullet; the status (T-52) carries it | RF-22 |
| T-58 "Ver trabajo" (solutions anchor) | SUPERSEDED: `#trabajo` | RF-24 |
| T-62 six service titles | SUPERSEDED as a set: now noun phrases Migración, Web, Móvil, Arquitectura, Análisis, Agentes de IA + short plain description (RF-18, Q1) | RF-18 |
| CA-12, CA-14, CA-17 | SUPERSEDED (see new CA below) | CA-21..CA-27 |
| CA-05 (Ai section "still renders with its cards") | AMENDED: AI card renders in section 2 with its content; no `ia` solution | CA-23 |
| CA-03 ("once in the Factuware line") | AMENDED: SRI appears in the problem example, in the Factuware line, and in the status; the test-environment wording appears only in the status | CA-26 |
| CA-11 ("Ver trabajo" to the solutions section id) | AMENDED: `#trabajo` | CA-21 |

### New T-IDs (copy changes)

| ID | Where | ES | EN | Evidence |
| --- | --- | --- | --- | --- |
| T-64 | `solutions.facturacion.built[3]` (T-29 shortened) | Panel de administración en Angular y Factuware, una app (Kotlin Multiplatform) que firma los comprobantes con certificado digital (XAdES-BES) y los envía al SRI desde el propio dispositivo, sin servidor. | Angular admin panel and Factuware, an app (Kotlin Multiplatform) that signs documents with a digital certificate (XAdES-BES) and sends them to the SRI from the device itself, with no server. | L12, L10 |
| T-65 | AI card status | Conexión con otras herramientas (MCP): en desarrollo. | Connection to other tools (MCP): in development. | L34, L35 |
| T-66 | Section 1 method line (summary of T-60) | Cómo trabajo: tú apruebas la especificación y el plan antes del código, otra persona revisa, y cada requisito tiene su prueba. | How I work: you approve the spec and plan before any code, someone else reviews, and each requirement has its test. | L27, L31 (method on own projects; client engagements: needs data) |
| T-67 | `ui.ts` nav (4) and section titles | Formas de trabajar / Trabajo / Stack / Contacto; h2 "Trabajo" | Ways to work / Work / Stack / Contact; h2 "Work" | n/a |
| T-68 | T-01 last sentence (hero `summary`; USER wording, first sentences unchanged) | Integro IA en tu empresa de forma segura y transparente. | I integrate AI into your company securely and transparently. | Secure: L33 (permisos del usuario, nunca borra, confirmación, auditoría con hash), L34 (JWT Keycloak). Transparent: L17 (fuentes, NO VERIFICADO), L32 (RAG, NO VERIFICADO) |
| T-69 | `solutions.facturacion.built[]` and `solutions.arquitectura.built[]` (ES and EN) | Remove any sentence that repeats the status: facturacion "ambiente de pruebas del SRI" wording; arquitectura "Verificado en entorno local" wording. The status line is the only place. | Same facts removed from `solutionText.facturacion` / `solutionText.arquitectura` | L33 (test environment), T-52/T-54 status |

### New acceptance criteria

- **CA-21 · RF-17, RF-24:** Given `/` and `/en/` built, then `<main>` has Hero plus exactly 4 sections with ids `trabajar`, `trabajo`, `stack`, `contacto`, in that order; hero "Ver trabajo" has `href="#trabajo"`, "Hablemos" has `href="#contacto"`. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **CA-22 · RF-23:** Given the nav (desktop and mobile menu), then it has exactly 4 links with hrefs `#trabajar`, `#trabajo`, `#stack`, `#contacto`, in page order, in ES and EN. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **CA-23 · RF-18, RF-19, RF-26 ("one method line" SUPERSEDED by RF-44/CA-36; "4 solution cards" and `firma` SUPERSEDED by WC-RF-68):** Given section 1, then it has the 3 cards, the offer list inside the Proyecto card with distinct titles (no two titles share their first three words or the same intent) and one method line, no `<ol>`. Given section 2, then it has the 4 solution cards, the AI card (content from T-08..T-24, no `ia` solution), Salonware screenshots inside the Salonware card, a closing row of 4 open source links (name, link, one short description, no tags), and no Experience markup when data is empty. `Home.astro` imports none of Services, HowIWork, Ai, Apps, Projects.
- **CA-24 · RF-25:** Given `dist/index.html`, `dist/en/index.html` and `src`, then `grep -rnE '#(soluciones|ia|servicios|metodo|proyectos|apps)\b' src dist` has no hit as an `href`/link target, and every `href="#..."` in the built HTML matches an existing `id`.
- **CA-25 · RF-21 (amended by Amendment 3):** Given section 1 and 2 card grids at desktop and mobile width, then reading order (DOM and visual) is sequential 01, 02, 03; no zigzag columns.
- **CA-26 · RF-22:** Given the Facturacion card, then "ambiente de pruebas"/"test environment" appears exactly once (the status line), not in the bullets.
- **CA-27 · RF-20, ES/EN parity, evidence, build:** (a) Given the AI card, then its status equals T-65 (plain wording) and rows L34 and L35 support it; no production wording. (b) Given `profile.ts`/`profile.en.ts`/`ui.ts`, then ES and EN have the same keys and order for every key added or removed by this amendment (CA-18 still applies). (c) `docs/evidence.md` keeps every row for Ai, Apps, Projects (rows are not deleted because components are removed from Home). (d) `npm run build` exits 0 and generates `/` and `/en/`.
- **CA-28 · RF-27, RF-28 (amends CA-03):** Given `profile*.ts`, then (a) `summary` ends with T-68 (ES and EN) and first sentences equal T-01; (b) `facturacion.built` and `arquitectura.built` (ES and EN) contain no "ambiente de pruebas"/"test environment" nor "entorno local"/"local environment"; (c) SRI appears in the problem and the status, not in the title (SUPERSEDED by WC-RF-77: SRI also appears in `summary` as an example and in `diagramAlt` with "en pruebas"; the title still has no SRI); (d) T-68 is supported by evidence rows L33, L34, L17, L32.
- **CA-29 · RF-29:** Given `docs/evidence.md` row RFC 3161, then it has no "confirmar redacción" and cites `kmp-signer/README.md:4-5,25,28`.
- **CA-30 · RF-30, RF-31:** Given the build, then `.status` colour in `Solutions.astro` is `var(--muted)`, and `global.css` has an `animation-delay` for `.hero .text > :nth-child(6)` of `.3s`.
- **CA-31 · RF-32, RF-33, RF-34:** Given source, then the engage kind is an `as const` union with no `Record<string,string>` cast; `Contact.astro` has one `.mail` rule; CV TODO sits beside `engage`; no double blank lines at the cited places; `npm run build` exits 0.
- **CA-32 · RF-35:** Given `git status` for this feature's commit, then `CLAUDE.md` and `.claude/agents/sdd-orchestrator.md` are not staged.

### Verification of amendment

| Criterion | Steps | Expected |
| --- | --- | --- |
| CA-21, CA-22 | `npm run build`; inspect `dist/index.html`, `dist/en/index.html` (section ids, nav links) | 4 sections, 4 nav links, same order |
| CA-23 | Read `Home.astro` imports; inspect built HTML | Removed components not imported; contents as listed |
| CA-24 | grep of old anchors in `src` and `dist`; list `href="#` vs `id=` | No dangling |
| CA-25 | Visual check at desktop and 375px | Sequential DOM order; section 2 column-major (RF-41) |
| CA-26 | `grep -c` in built HTML of the Facturacion card | 1 |
| CA-33 | Browser check desktop and 375px, ES and EN | Column-major, no gaps |
| CA-27 | `git diff docs/evidence.md`; key diff ES/EN; build | Rows kept; parity; exit 0 |
| CA-28 | `grep -nE "pruebas del SRI\|entorno local\|test environment\|local environment" src/data/profile*.ts`; read `summary` | Hits only in `status`; summary ends with T-68 |
| CA-29 | `sed -n 46p docs/evidence.md` | New wording and citation |
| CA-30..CA-31 | grep `--muted`, `nth-child(6)`, `as const`, `.mail`; `npm run build` | As listed; exit 0 |
| CA-32 | `git diff --cached --name-only` | Two files absent |

### Open questions (Amendment 1)

All RESOLVED (2026-12-14):

1. Q1: offer-list titles are noun phrases (Migración, Web, Móvil, Arquitectura, Análisis, Agentes de IA; EN Migration, Web, Mobile, Architecture, Analysis, AI agents), each followed by its short plain description.
2. Q2: Experience has no anchor and no nav entry (renders only when data exists).
3. Q3: open-source row = name + link + one short description, no tags.
4. Q4: section 2 h2 "Trabajo" / "Work".
5. Q5 (former pending 3-5): keep restrictive qualifiers; T-44 knowsAbout[0] = "Facturación electrónica (SRI, Ecuador)"; T-30b "SaaS" -> "Aplicación web para negocios de servicios".
6. USER: hero status (T-57) drops the location; T-65 AI status in plain words.

## What we are building and for whom

Two goals. (1) Rewrite the user-facing text of the portfolio so a non-specialist (recruiter, client, hiring manager) understands each card on first read: benefit or problem first, technical term second. Spanish (Ecuador, neutral) and English are written naturally, not translated word by word. Meaning and evidence stay identical. (2) Tell each visitor how to work with Robinson (project, team reinforcement, employment) with one clear action each, and show each solution as a case with its real status. Reference patterns: thoughtbot, adamj.eu, 10pines, brittanychiang (structure only, no copied text).

## Current situation

- Cards open with jargon: "monolito modular", "esquema PostgreSQL por módulo", XAdES-BES, PKCS#12, RFC 3161, RAG, MCP, "Streamable HTTP".
- The billing solution is framed around the SRI (Ecuador tax authority); SRI should be one example, not the focus.
- Solution `ia` (`profile.ts:102-110`) repeats the AI section cards (`profile.ts:39-47`) almost verbatim. Decision: delete it (RF-05).
- Order on the page (`src/components/Home.astro`): Hero, Services, Ai, Solutions, Apps, Stack, Projects, Experience, Contact. Target order: RF-15.
- Hero status (`ui.ts:20/47`) is a single employment-style line; CTAs are "Ver soluciones"/"Contactar"; `solutionsIntro` says "para tu negocio". Services titles are service names, not client problems. Solutions have no `status` field. Stack mixes evidenced and self-declared names. Contact has no subject-prefilled mail link.
- Tag "Go" on `spring-sdd-kit` (`profile.ts:169`) and in `ai[0].stack` (`profile.ts:37`): VERIFIED correct. `/mnt/datos/proyectos/spring-sdd-kit/` has `go.mod` and `cmd/sdd/*.go`. No change to the tag; add an evidence row (RF-06). GitHub language API not checked (`gh` not installed).

## In scope

- **RF-01:** Rewrite the strings in the tables below (ES) so the first sentence of each card states a benefit or problem in everyday words.
- **RF-02:** Provide natural EN for every changed ES string (same meaning, own phrasing).
- **RF-03:** Billing solution becomes generic "electronic invoicing systems"; SRI appears only as an example.
- **RF-04:** No new claims. Each rewritten claim keeps its `docs/evidence.md` row. Qualifiers that only restrict a claim (test environment, dev branch, local) are allowed and required where evidence demands.
- **RF-05:** Delete solution `ia` entirely (`profile.ts` and `profile.en.ts` `solutions`/`solutionText` entries). The Ai section stays and is the only place for this content, so no dedupe is needed; calculations by code stay in the Ai section (T-16). Remove every dangling reference to the `ia` solution id (plan Task G). Solutions list: `facturacion`, `firma`, `saas`, `arquitectura`. (The `firma` solution mentioned here is SUPERSEDED by WC-RF-68: merged into `facturacion`.)
- **RF-06:** Keep the "Go" tag; add evidence row for it.
- **RF-07:** Jargon that must stay (tech names in tags/stack, standards) goes after the plain explanation, or is explained in a few words.

- **RF-08 Engage section (PARTIALLY SUPERSEDED by Amendment 1):** new section "Formas de trabajar conmigo" / "Ways to work with me" right after Hero, new component `src/components/Engage.astro`, copy in `profile.ts` and `profile.en.ts` (same export, same order), labels in `ui.ts`. Three cards, each with: who it is for (plain), what you get, one CTA. _(Amended 2026-12-24 by `ui-ux-improvements` RF-20: real CV link in Empleo card; "CV PDF: needs data" notes closed)_
  - Proyecto: build an MVP, backend, invoicing systems, AI integration. CTA: `mailto:` with prefilled `?subject=`.
  - Refuerzo de equipo / liderazgo técnico: a senior architect joins your team for a period. CTA: `mailto:` with `?subject=`.
  - Empleo: backend architecture / tech lead role. CTA: LinkedIn (`profile.links.linkedin`). CV PDF: needs data; no link, no placeholder href rendered (TODO only in a code comment).
- **RF-09 Hero (CTA target amended: RF-24):** `status` becomes neutral and covers the three paths; the status line drops the location (Amendment 1; other "Quito" mentions stay). CTAs: "Hablemos" (`#contacto`) and "Ver trabajo" (solutions anchor). Add LinkedIn and GitHub links in the hero (URLs `profile.ts:11-12`). `solutionsIntro` drops the "tu negocio" sales tone: "Sistemas que diseñé y construí" style.
- **RF-10 Services as client problems (SUPERSEDED by Amendment 1, RF-18):** each service title is phrased as the client's problem; the body says what Robinson does (bodies = T-02..T-07).
- **RF-11 Solutions as cases:** new field `status` per solution (ES and EN), shown in the card, only from evidence (T-52..T-56).
- **RF-12 How I work (SUPERSEDED by Amendment 1, RF-18):** new short section "Cómo trabajo" / "How I work", component e.g. `src/components/HowIWork.astro`, 4 steps (ordered list): spec approved by you; plan approved by you; implementation with separate review; tests traceable to requirements. Evidence rows 27, 31. Placed after Solutions.
- **RF-13 Stack split (SUPERSEDED by RF-40):** two lists: evidenced, and "También he usado" / "Also used" (self-declared; evidence row 7). Data change in both profile files plus label in `Stack.astro` and `ui.ts`.
- **RF-14 Contact:** primary action is `mailto:` with `?subject=`. WhatsApp and scheduling: needs data, not rendered.
- **RF-15 Order in `Home.astro` (SUPERSEDED by Amendment 1, RF-17, RF-23):** Hero, Engage, Services, Solutions, HowIWork, Ai, Apps, Experience, Projects, Stack, Contact. Header nav: one entry for Engage ("Formas de trabajar" / "Ways to work"), none for HowIWork; other existing entries unchanged (decided).
- **RF-16 Hero summary (T-01):** RESOLVED. "Kafka" and "CQRS" are removed from the summary (ES and EN); rest kept. Kafka stays only in the "También he usado" stack group (RF-13).

## Out of scope

- Hero `role` (`profile.ts:7`): unchanged. (Status, CTAs, `solutionsIntro` are now IN scope: RF-09.)
- Prices, rates, availability dates, scheduling tool, WhatsApp, CV PDF, testimonials, client names: no data (see "Needs data from Robinson").
- Styles redesign, layout, i18n routing, brand data, `apps` strings (already plain), experience (no data).

## User flow

1. Visitor reads Hero summary, then each section top to bottom.
2. Each card gives the point in its first sentence; jargon, if any, follows with a short gloss.
3. Visitor switches ES/EN and gets equivalent, natural text.

## Data and business rules

- Evidence rule from `CLAUDE.md`: no source, no claim. Never imply production: SRI emission = test environment; Salonware = demo data; MCP server = `dev` branch only; blue/green = local environment.
- Glosses are generic definitions of a term (e.g. what RAG is), not claims about the work.
- Technical names stay in `stack`/`tags` untouched.

## Behavior and alternative cases

| Situation | Expected behavior |
| --- | --- |
| Fact not in evidence | Not written; listed under "Needs data from Robinson". |
| Term hard to gloss in a few words | Keep the term, put it after the plain sentence. |
| ES/EN length differs | Allowed; meaning must match. |
| Other cases (loading, errors, auth, offline...) | Not applicable: static text change. |

**Guidelines that do not apply and why:** API, persistence, concurrency, security: static copy only.

## Request constraints

- Static build must pass (`npm run build`).
- ES and EN edited together (`CLAUDE.md`). `profile.en.ts` keeps same exports and order; solution ids unchanged except `ia`, which is removed from both files.
- Hero `role` untouched. New components allowed only as listed in RF-08, RF-12 (and label change in Stack.astro, RF-13).
- No new claims: every new string cites an evidence row or is generic (offer wording, not track record).

## String changes (before / after)

Line refs: ES `src/data/profile.ts`, EN `src/data/profile.en.ts`, UI `src/i18n/ui.ts`. Evidence = row in `docs/evidence.md` (by line number there).

### Hero

| ID | Where (ES / EN) | Current ES | Proposed ES | Proposed EN | Evidence |
| --- | --- | --- | --- | --- | --- |
| T-01 | `profile.ts:9` / `en:8` summary | Más de 5 años llevando sistemas distribuidos con Java y Spring Boot de «funciona» a «se puede mantener»: microservicios, eventos con Kafka, DDD, CQRS y despliegues automatizados. Hoy también construyo con IA, pero con método: primero la especificación, después el código. | Más de 5 años llevando sistemas formados por varios servicios de «funciona» a «se puede mantener». Trabajo con Java, Spring Boot, microservicios, DDD y despliegues automáticos. Integro IA en tu empresa de forma segura y transparente. (SUPERSEDED last sentence: T-68) | 5+ years taking systems made of many services from "it works" to "it can be maintained". I work with Java, Spring Boot, microservices, DDD and automated deployments. I integrate AI into your company securely and transparently. (SUPERSEDED last sentence: T-68) | L36 (autodeclarado); Kafka/CQRS removed (RF-16) |

### Services (`Services.astro`)

| ID | Where | Current ES | Proposed ES | Proposed EN | Evidence |
| --- | --- | --- | --- | --- | --- |
| T-02 | `:19` / `en:12` Migración de servicios | De microservicios a monolito modular o al revés, por módulo y sin reescribir el negocio. | Paso un sistema de muchos servicios pequeños a uno solo ordenado por módulos, o al revés, por partes y sin reescribir las reglas del negocio. | I move a system from many small services to a single one organized in modules, or the other way around, step by step and without rewriting the business rules. | L23 |
| T-03 | `:20` / `en:13` Desarrollo web | Aplicaciones y sitios con Angular, React y Astro, accesibles y probadas de punta a punta. | Sitios y aplicaciones web con Angular, React y Astro, accesibles y probados de punta a punta. | Websites and web apps with Angular, React and Astro, accessible and tested from start to finish. | L24 |
| T-04 | `:21` / `en:14` Desarrollo móvil | Apps nativas con Kotlin Multiplatform y Compose, como Factuware y Firmaware, para Android y escritorio (iOS en preparación). También multiplataforma con Flutter. | Apps nativas para Android y escritorio con Kotlin Multiplatform y Compose, como Factuware y Firmaware (iOS en preparación). También apps para varias plataformas con Flutter. | Native apps for Android and desktop with Kotlin Multiplatform and Compose, such as Factuware and Firmaware (iOS in progress). Also apps for several platforms with Flutter. | L25, L12, L14 |
| T-05 | `:22` / `en:15` Arquitectura | Monolitos modulares, Clean/DDD, contratos gRPC, seguridad centralizada y despliegue blue/green. | Cómo organizar un sistema para que crezca sin volverse un problema: módulos claros (Clean, DDD), servicios que se comunican con contratos (gRPC), seguridad en un solo lugar y despliegue blue/green (dos copias, una activa y otra de relevo). | How to organize a system so it can grow without turning into a problem: clear modules (Clean, DDD), services that talk through contracts (gRPC), security in one place and blue/green deployment (two copies, one live and one standby). | L26, L19, L20 |
| T-06 | `:23` / `en:16` Análisis | Requisitos, especificación y plan antes del código (Spec-Driven Development), con trazabilidad hasta las pruebas. | Primero se escribe qué hay que hacer y cómo, después el código: requisitos, especificación y plan, con cada requisito enlazado a su prueba (Spec-Driven Development). | First write down what to build and how, then the code: requirements, spec and plan, with each requirement linked to its test (Spec-Driven Development). | L27 |
| T-07 | `:24` / `en:17` Agentes de IA | Agentes con RAG y respuestas verificables, y flujos multiagente para equipos de desarrollo. | Agentes de IA que responden con sus fuentes (RAG: buscan en una base de conocimiento antes de responder) y equipos de agentes que ayudan a desarrollar software. | AI agents that answer with their sources (RAG: they look things up in a knowledge base before answering) and teams of agents that help build software. | L28 |

### AI section (`Ai.astro`; stack arrays unchanged)

| ID | Where | Current ES | Proposed ES | Proposed EN | Evidence |
| --- | --- | --- | --- | --- | --- |
| T-08 | `:30` / `en:22` title | Marcos de trabajo para desarrollar con IA | Un método para desarrollar software con IA | A method for building software with AI | L31 |
| T-09 | `:31` / `en:23` text | Kits multiagente de Spec-Driven Development para Claude Code: SPEC, PLAN, TASKS, implementación y validación, con roles separados. | Kits para Claude Code donde varios agentes de IA trabajan por pasos: especificación (SPEC), plan (PLAN), tareas (TASKS), código y validación, cada uno con su rol. | Kits for Claude Code where several AI agents work in steps: spec (SPEC), plan (PLAN), tasks (TASKS), code and validation, each with its own role. | L31 |
| T-10 | `:33` / `en:25` | Orquestador, implementador, explorador de solo lectura, revisor que nunca edita y QA bajo demanda. | Cinco roles: orquestador (coordina), implementador (escribe), explorador (solo lee), revisor (revisa y nunca edita) y QA (cuando se pide). | Five roles: orchestrator (coordinates), implementer (writes), explorer (read-only), reviewer (reviews, never edits) and QA (on demand). | L31 |
| T-11 | `:34` / `en:26` | Dos compuertas antes de escribir código: aprobar SPEC y PLAN, y autorizar la implementación. | No se escribe código hasta que una persona aprueba la especificación y el plan, y autoriza la implementación. | No code is written until a person approves the spec and plan and authorizes the implementation. | L31 |
| T-12 | `:35` / `en:27` | Variantes para Java/Spring Boot, Rust y Python. | Versiones para Java/Spring Boot, Rust y Python. | Versions for Java/Spring Boot, Rust and Python. | L31 |
| T-13 | `:40` / `en:32` title | Generación de agentes | Agentes que citan sus fuentes | Agents that cite their sources | L32 |
| T-14 | `:41` / `en:33` text | Agentes que responden con fuentes y dicen cuando no saben, en dominios donde un error cuesta dinero. | Agentes que responden con fuentes y dicen «no sé» cuando no tienen respaldo, para temas donde un error cuesta dinero. | Agents that answer with sources and say "I don't know" when they have no backing, for topics where a mistake costs money. | L32 |
| T-15 | `:43` / `en:35` | Agente contable para Ecuador: RAG sobre una base de conocimiento verificada, con "NO VERIFICADO" cuando no hay respaldo. | Agente contable para Ecuador: busca en una base de conocimiento verificada (RAG) y responde «NO VERIFICADO» si no encuentra respaldo. | Accounting agent for Ecuador: it searches a verified knowledge base (RAG) and answers "NOT VERIFIED" when it finds no backing. | L17 |
| T-16 | `:44` / `en:36` | Cálculos tributarios hechos por código, no por el modelo; corre con modelos locales o en la nube. | Los cálculos tributarios los hace código, no el modelo de IA; funciona con modelos locales o en la nube. | Tax calculations are done by code, not by the AI model; works with local or cloud AI models. | L18 |
| T-17 | `:49` / `en:41` title | Integración de IA en aplicaciones | IA dentro de una aplicación | AI inside an application | L33 |
| T-18 | `:50` / `en:42` text | Con Spring AI: un asistente dentro de la app de facturación que entiende instrucciones en lenguaje natural, consulta datos y prepara comprobantes. | Un asistente dentro de la app de facturación: entiende instrucciones escritas con palabras comunes, consulta datos y prepara comprobantes (hecho con Spring AI). | An assistant inside the invoicing app: it understands plain-language instructions, looks up data and drafts documents (built with Spring AI). | L33 |
| T-19 | `:52` / `en:44` | Actúa solo con los permisos de quien pregunta, nunca borra y toda modificación espera confirmación. | Solo puede hacer lo que puede hacer la persona que le pregunta, nunca borra y cada cambio espera su confirmación. | It can only do what the person asking is allowed to do, it never deletes, and every change waits for confirmation. | L33 |
| T-20 | `:53` / `en:45` | Auditoría sin el texto del usuario: solo su hash, y datos personales enmascarados ante el modelo. | El registro de auditoría guarda solo una huella (hash) de lo que escribió el usuario, no el texto, y los datos personales se ocultan antes de llegar al modelo. | The audit log keeps only a fingerprint (hash) of what the user typed, not the text, and personal data is masked before it reaches the model. | L33 |
| T-21 | `:58` / `en:50` title | Servidores y clientes MCP | Conectar agentes a datos y herramientas (MCP) | Connecting agents to data and tools (MCP) | L34, L35 |
| T-22 | `:59` / `en:51` text | Model Context Protocol para conectar agentes con conocimiento y herramientas propias, de forma controlada. | MCP (Model Context Protocol) es un estándar para que un agente use conocimiento y herramientas propias, de forma controlada. | MCP (Model Context Protocol) is a standard that lets an agent use your own knowledge and tools in a controlled way. | L34, L35 |
| T-23 | `:61` / `en:53` | Servidor MCP (Streamable HTTP) que expone la base de conocimiento contable y calculadoras, protegido con JWT de Keycloak. | Servidor MCP, en desarrollo, que ofrece la base de conocimiento contable y calculadoras a los agentes, protegido con un token de acceso (JWT de Keycloak). | MCP server, in development, that offers the accounting knowledge base and calculators to agents, protected with an access token (Keycloak JWT). | L34 (rama `dev`) |
| T-24 | `:62` / `en:54` | Cliente MCP en el monolito con lista de herramientas permitidas, token de servicio y tolerancia a fallos: si el MCP cae, el agente sigue. | Cliente MCP dentro del sistema principal: solo usa las herramientas de una lista permitida, se identifica con un token de servicio y, si el servidor MCP cae, el agente sigue funcionando. | MCP client inside the main system: it only uses tools from an allowed list, identifies itself with a service token and, if the MCP server goes down, the agent keeps working. | L35 |

### Solutions (`Solutions.astro`; ids unchanged; `ia` deleted: former T-31..T-34 are obsolete and removed)

| ID | Where | Current ES | Proposed ES | Proposed EN | Evidence |
| --- | --- | --- | --- | --- | --- |
| T-25 | `:71` / `en:62` facturacion title | Facturación electrónica SRI | Sistemas de facturación electrónica | Electronic invoicing systems | L10 |
| T-26 | `:72` / `en:63` problem | Emitir comprobantes electrónicos válidos ante el SRI y controlar ventas, inventario y cobros en un solo sistema. | Emitir facturas y otros comprobantes electrónicos según las reglas de la autoridad tributaria (por ejemplo, el SRI en Ecuador) y controlar ventas, inventario y cobros en un solo sistema. | Issue electronic invoices following a tax authority's rules (for example, the SRI in Ecuador) and manage sales, inventory and payments in one system. | L10 |
| T-27 | `:74` / `en:65` | Monolito modular Spring Boot: facturación, catálogo, inventario, bodegas, pedidos, pagos y notificaciones. | Un solo sistema ordenado por módulos (monolito modular, Spring Boot): facturación, catálogo, inventario, bodegas, pedidos, pagos y notificaciones. | One system organized in modules (modular monolith, Spring Boot): invoicing, catalog, inventory, warehouses, orders, payments and notifications. | L8 |
| T-28 | `:75` / `en:66` | Motor tributario, licenciamiento por plan y multiempresa con un esquema PostgreSQL por módulo. | Módulo de impuestos, licencias según el plan y varias empresas en el mismo sistema, con los datos de cada módulo separados en PostgreSQL. | Tax module, plan-based licensing and several companies in the same system, with each module's data kept separate in PostgreSQL. | L8, L9 |
| T-29 | `:76` / `en:67` | Back-office Angular y Factuware: app Kotlin Multiplatform que firma (XAdES-BES) y envía los comprobantes al SRI desde el propio dispositivo, sin servidor. | Panel de administración en Angular y Factuware, una app (Kotlin Multiplatform) que firma los comprobantes con certificado digital (XAdES-BES) y los envía al SRI desde el propio dispositivo, sin servidor. Por ahora, la emisión es contra el ambiente de pruebas del SRI. | Angular admin panel and Factuware, an app (Kotlin Multiplatform) that signs documents with a digital certificate (XAdES-BES) and sends them to the SRI from the device itself, with no server. For now, issuing runs against the SRI test environment. | L12, L10, L33 |
| T-30 | `:94` / `en:81` saas problem | Salones, barberías y spas que llevan agenda, clientes y caja en cuadernos o chats. | Negocios como salones, barberías y spas que llevan agenda, clientes y caja en cuadernos o chats. | Businesses such as salons, barbershops and spas that keep their schedule, clients and cash in notebooks or chats. | L16 |
| T-30b | `:93` / `en:80` saas title | SaaS para negocios de servicios | Aplicación web para negocios de servicios | Web app for service businesses | L16 |
| T-35 | `:114` / `en:97` arq problem | Sistemas que crecieron sin orden: microservicios difíciles de operar o monolitos imposibles de cambiar. | Sistemas que crecieron sin orden: demasiados servicios pequeños difíciles de operar, o un sistema único tan enredado que nadie se atreve a cambiarlo. | Systems that grew without order: too many small services that are hard to run, or a single system so tangled nobody dares change it. | L8, L23 |
| T-36 | `:116` / `en:99` | Consolidación de servicios Spring Boot en un monolito modular de 21 módulos, cada uno separable de nuevo como servicio. | Varios servicios Spring Boot reunidos en un solo sistema de 21 módulos; cada módulo se puede volver a separar como servicio. | Several Spring Boot services merged into one system of 21 modules; each module can be split back out as a service. | L8, L23 |
| T-37 | `:117` / `en:100` | Contratos gRPC y librerías compartidas publicadas, gateway y seguridad centralizada. | Los servicios se comunican con contratos definidos (gRPC), con librerías compartidas publicadas, una entrada única (gateway) y seguridad centralizada. | Services talk through defined contracts (gRPC), with published shared libraries, a single entry point (gateway) and centralized security. | L19, L26 |
| T-38 | `:118` / `en:101` | Despliegue blue/green con rollback, workflows CI/CD reutilizables y pruebas e2e. | Despliegue blue/green (dos copias, una activa y otra de relevo) con vuelta atrás (rollback), flujos de CI/CD reutilizables y pruebas de punta a punta. Verificado en entorno local. | Blue/green deployment (two copies, one live and one standby) with rollback, reusable CI/CD workflows and end-to-end tests. Verified in a local environment. | L20, L21 |

### Open source projects (`Projects.astro`; tags unchanged)

| ID | Where | Current ES | Proposed ES | Proposed EN | Evidence |
| --- | --- | --- | --- | --- | --- |
| T-39 | `:168` / `en:127` | Kit multiagente de Spec-Driven Development para Claude Code, Java/Spring Boot primero. | Kit para que varios agentes de IA desarrollen con Claude Code siguiendo un método por pasos (Spec-Driven Development). Primero para Java/Spring Boot. | Kit for several AI agents to build with Claude Code following a step-by-step method (Spec-Driven Development). Java/Spring Boot first. | L22, L31 |
| T-40 | `:174` / `en:128` | Kit multiagente de Spec-Driven Development para Claude Code, Rust primero. | Kit para que varios agentes de IA desarrollen con Claude Code siguiendo un método por pasos (Spec-Driven Development). Primero para Rust. | Kit for several AI agents to build with Claude Code following a step-by-step method (Spec-Driven Development). Rust first. | L22, L31 |
| T-41 | `:180` / `en:129` | Starter kit de Python con arquitectura hexagonal y SDD para desarrollo asistido por IA. | Plantilla de inicio en Python con arquitectura hexagonal (el negocio separado de la tecnología) y SDD, para desarrollar con ayuda de IA. | Python starter template with hexagonal architecture (business logic kept apart from technology) and SDD, for AI-assisted development. | L22, L31 |
| T-42 | `:186` / `en:130` | Servicio de autorización con Spring Authorization Server. | Servicio de autorización (quién puede acceder a qué) construido con Spring Authorization Server. | Authorization service (who can access what) built on Spring Authorization Server. | L22 |

### Interface strings (`ui.ts`)

| ID | Where (ES / EN) | Current ES | Proposed ES | Proposed EN | Evidence |
| --- | --- | --- | --- | --- | --- |
| T-43 | `:27` / `:54` aiIntro | Del marco de trabajo para desarrollar con agentes a la IA dentro de tus aplicaciones. | Desde un método para desarrollar con agentes de IA hasta la IA dentro de una aplicación. | From a method for building with AI agents to AI inside an application. | L31, L33 |
| T-44 | `:38` / `:65` knowsAbout[0] (invisible, JSON-LD) | Facturación electrónica SRI | Facturación electrónica (SRI, Ecuador) | Electronic invoicing (SRI, Ecuador) | L10 |

Unchanged (already plain or out of scope): Firmaware/kmp-signer cards except T-45/T-46 below, `saas` built, `arquitectura` title, `apps.*`, `contactLead`, nav/UI labels.

| ID | Where | Current ES | Proposed ES | Proposed EN | Evidence |
| --- | --- | --- | --- | --- | --- |
| T-45 (SUPERSEDED by WC-RF-68: `firma` merged into `facturacion`) | `:85` / `en:74` firma built 1 | Librería Kotlin Multiplatform propia: PKCS#12, X.509, CMS/PKCS#7 y sellado de tiempo RFC 3161, sin dependencias externas. | Librería propia (Kotlin Multiplatform) que lee certificados digitales, firma y agrega un sello de tiempo que prueba cuándo se firmó, sin dependencias externas. Estándares: PKCS#12, X.509, CMS/PKCS#7, RFC 3161. | In-house library (Kotlin Multiplatform) that reads digital certificates, signs, and adds a timestamp proving when the signing happened, with no external dependencies. Standards: PKCS#12, X.509, CMS/PKCS#7, RFC 3161. | L13 |
| T-46 (SUPERSEDED by WC-RF-68) | `:86` / `en:75` firma built 2 | Firmaware: app Kotlin Multiplatform para Android y escritorio (iOS en preparación) con biblioteca cifrada, escaneo, tokens PKCS#11 y firma manuscrita. | Firmaware, app para Android y escritorio (iOS en preparación): biblioteca cifrada, escaneo de documentos, tokens de firma (PKCS#11) y firma manuscrita. | Firmaware, an app for Android and desktop (iOS in progress): encrypted library, document scanning, signing tokens (PKCS#11) and handwritten signatures. | L14 |

### New strings (RF-08..RF-14)

Copy is a proposal; ES and EN are written from meaning. "Evidence" = row in `docs/evidence.md`; "generic" = offer wording, no claim about past work.

| ID | Where | Proposed ES | Proposed EN | Evidence |
| --- | --- | --- | --- | --- |
| T-47 | `ui.ts` `engageTitle` | Formas de trabajar conmigo | Ways to work with me | n/a |
| T-48 | `engage[0]` Proyecto: for / get / CTA | Para quien necesita construir un sistema nuevo o ampliar uno existente. Obtienes un MVP, un backend, un sistema de facturación electrónica o IA dentro de tu aplicación. CTA: «Cuéntame tu proyecto» | For anyone who needs to build a new system or extend an existing one. You get an MVP, a backend, an electronic invoicing system or AI inside your application. CTA: "Tell me about your project" | generic; L10, L12, L33, L28 (capabilities); "MVP" has no client evidence (open question) |
| T-49 | `engage[1]` Refuerzo de equipo | Para equipos que necesitan a alguien con experiencia en arquitectura durante un periodo. Un arquitecto senior se suma a tu equipo: define la estructura, revisa decisiones y acompaña al equipo. CTA: «Hablemos del equipo» | For teams that need architecture experience for a period. A senior architect joins your team: sets the structure, reviews decisions and supports the team. CTA: "Let's talk about your team" | L37 (autodeclarado), L26, L36; duration/terms: needs data |
| T-50 | `engage[2]` Empleo | Para quien busca incorporar un rol de arquitectura backend o liderazgo técnico. Perfil y trayectoria en LinkedIn. CTA: «Ver LinkedIn» | For anyone hiring for a backend architecture or tech lead role. Profile and background on LinkedIn. CTA: "View LinkedIn" | L37 |
| T-51 | `ui.ts` `mailSubjects` (es/en; encoded in href) | Proyecto: «Consulta de proyecto»; Equipo: «Refuerzo de equipo»; Contacto general: «Contacto desde el portafolio» | Project: "Project inquiry"; Team: "Team reinforcement"; General: "Contact from portfolio" | n/a |
| T-52 | `solutions.facturacion.status` | En pruebas: la emisión es contra el ambiente de pruebas del SRI. | In testing: issuing runs against the SRI test environment. | L10, L33 |
| T-53 (SUPERSEDED by WC-RF-68: `firma` removed; its content is a `built` bullet) | `solutions.firma.status` | Android y escritorio; iOS en preparación. | Android and desktop; iOS in progress. | L12, L14 |
| T-54 | `solutions.saas.status` | Demostración con datos de prueba. | Demo with sample data. | L29 |
| T-55 | OBSOLETE (solution `ia` deleted) | n/a | n/a | n/a |
| T-56 (SUPERSEDED by RF-43) | `solutions.arquitectura.status` | Verificado en entorno local. | Verified in a local environment. | L20 |
| T-57 | Hero `status` (`ui.ts:20/47`) | Disponible para proyectos, refuerzo de equipo o un rol de arquitectura backend | Available for projects, team reinforcement or a backend architecture role | L37 |
| T-58 | Hero CTAs (`ui.ts:21-22/48-49`) | «Hablemos» (`#contacto`), «Ver trabajo» (ancla Soluciones) | "Let's talk" (`#contacto`), "See my work" (solutions anchor) | n/a |
| T-59 | `solutionsIntro` (`ui.ts:29/56`) | Sistemas que diseñé y construí. | Systems I designed and built. | L8, L10, L12, L16 |
| T-60 | `howIWork` title + 4 steps (ES) | Cómo trabajo. 1. Primero la especificación: tú la apruebas antes de escribir código. 2. Después el plan: también lo apruebas tú. 3. Implementación con revisión por separado: quien escribe no es quien revisa. 4. Pruebas enlazadas a cada requisito. | How I work. 1. Spec first: you approve it before any code. 2. Then the plan: you approve it too. 3. Implementation with a separate review: whoever writes is not who reviews. 4. Tests linked to each requirement. | L27, L31 (method shown on own projects; client engagements: needs data) |
| T-61 | `stackAlso` label (`ui.ts`) + data | También he usado | Also used | L7 (autodeclarado) |
| T-62 | Services titles as problems (ES / EN), bodies = T-02..T-07 | Migración: «Tu sistema creció y cada cambio rompe algo». Web: «Necesitas un sitio o una app web que todos puedan usar». Móvil: «Tu producto necesita una app en el teléfono o el escritorio». Arquitectura: «Quieres que el sistema crezca sin volverse un problema». Análisis: «No está claro qué hay que construir». IA: «Quieres usar IA sin respuestas inventadas». | Migration: "Your system grew and every change breaks something". Web: "You need a website or web app everyone can use". Mobile: "Your product needs an app on the phone or desktop". Architecture: "You want the system to grow without becoming a problem". Analysis: "It is not clear what needs to be built". AI: "You want to use AI without made-up answers". | titles are framing; bodies keep L23-L28 |
| T-63 | `ui.ts` `contactLead` / `contactCta` | Escríbeme: «Escribir un correo» (`mailto:` con asunto) | Write to me: "Send an email" (`mailto:` with subject) | L7 |

Spec note (T-53): production status for Factuware/Firmaware: needs data; it is not a rendered string.

Stack split (T-61): evidenced = every name except the self-declared-only set. Self-declared-only (L7: no repo evidence; Kafka is also removed from the hero summary, T-01): Apache Kafka, Kubernetes, Jenkins, TeamCity, AWS, MongoDB, MySQL, PHP. These move to "También he usado"; the rest stay. Node.js is not listed in L7 as lacking evidence; assumed evidenced, orchestrator to confirm.

**Count:** 43 strings change per language (ES and EN each; 86 total). Breakdown: hero 1, services 6, AI 17, solutions 13 (T-25..T-30b, T-35..T-38 = 11, plus T-45, T-46 = 13; T-31..T-34 deleted with solution `ia`), projects 4, UI 2.
Unchanged but reviewed: solution `firma` title/problem/built 3, `saas` built, `arquitectura` title, all `apps` strings, `contactLead`.

## Needs data from Robinson

- Firmaware "biblioteca cifrada": library of what (certificates, documents)? Text kept literal until answered (T-46).
- Whether "Go" is also correct for the SDD kit card in `ai[0].stack` beyond `spring-sdd-kit` (only that repo was checked; `rust-sdd-kit`, `py-sdd-starter-kit` not inspected).
- CV PDF link (Empleo card): no file or URL. LinkedIn only. Non-blocking.
- WhatsApp number and scheduling link (Contact): none; not rendered. Non-blocking.
- Dated experience (roles, employers, dates beyond current evidence): none added. Non-blocking.
- Whether "MVP" delivered for clients can be stated (T-48): evidence shows own products only; text is an offer.
- Rates, availability dates, team-reinforcement terms/duration (T-49).
- Client engagements applying the SDD process (T-60): evidence covers own repos; text is a method description.
- Production status for Factuware/Firmaware, Salonware, accounting agent (T-53, T-54; spec notes, not rendered).
- Any production status for SRI emission, MCP server, blue/green: none in evidence, so texts stay at test/dev/local.

## Acceptance criteria

- **CA-01 · RF-01, RF-07:** Given any card text in the tables, when read, then its first sentence has no term from the jargon list (XAdES-BES, PKCS#, X.509, CMS, RFC 3161, RAG, MCP, JWT, SSE, Streamable HTTP, gRPC, "monolito modular", "esquema por módulo", hash, e2e) without a plain-words gloss before it or beside it.
- **CA-02 · RF-02:** Given ES and EN files, when compared, then every changed ES string has an EN counterpart with the same facts and no literal word-for-word calque; same exports, same order, same solution ids.
- **CA-03 · RF-03:** Given the billing solution, when rendered, then the title does not contain "SRI" and SRI appears only as an example (problem) and once in the Factuware line. (AMENDED by CA-28: SRI in problem + status, title without SRI)
- **CA-04 · RF-04:** Given each changed string, when checked against `docs/evidence.md`, then the cited row supports it, and no text implies production (SRI emission says test environment; MCP server says in development; blue/green says local).
- **CA-05 · RF-05:** Given both profile files and all components, then there is no solution with id `ia`, no `solutionText.ia`, and no dangling reference to it (grep of Task G is clean). The Ai section still renders with its cards, including calculations by code (T-16).
- **CA-06 · RF-06:** Given `spring-sdd-kit`, then tag `Go` remains and a new evidence row cites `spring-sdd-kit/go.mod` and `cmd/sdd/*.go`.
- **CA-07 · RF-04:** Given `docs/evidence.md`, then rows are added or updated for every new qualifier (T-23, T-29, T-38) and for T-06, T-45, T-46 glosses if the reviewer requires.
- **CA-08 · Request constraints (updated):** Given hero `role` and `summary`, then `role` is unchanged and `summary` equals T-01 (Kafka and CQRS removed, RF-16).
- **CA-09 · Request constraints:** `npm run build` passes (ES and EN pages generated).
- **CA-10 · RF-08:** Given `/` and `/en/`, when rendered, then a section with heading "Formas de trabajar conmigo"/"Ways to work with me" appears right after Hero, with exactly three cards, each stating who it is for, what you get, and one CTA. Cards are `<article>` with an `h3`, the section has `h2` and `aria-labelledby`. Proyecto and Equipo CTAs are `<a href="mailto:...?subject=...">` with a subject-encoded string; Empleo CTA is `<a>` to the LinkedIn URL. No `href="#"`, no dead CV link. _(Amended 2026-12-24 by `ui-ux-improvements` RF-20: CV link allowed in Empleo card)_
- **CA-11 · RF-09:** Given the hero, then `status` mentions project, team reinforcement and role, has no location (Amendment 1); CTAs "Hablemos" links to `#contacto` and "Ver trabajo" to the solutions section id; LinkedIn and GitHub are real `<a>` links with an accessible name (visible text or `aria-label`) and the URLs equal `profile.links.*`; `solutionsIntro` contains no "tu negocio"/"your business".
- **CA-12 (SUPERSEDED by Amendment 1) · RF-10:** Given Services, then each title reads as a client problem and each body states what Robinson does; ES and EN same set and order; headings stay `h3` under the section `h2`.
- **CA-13 · RF-11 (`firma` card and its status SUPERSEDED by WC-RF-68; T-56 by RF-43):** Given each solution card (`facturacion`, `firma`, `saas`, `arquitectura`), then a `status` is visible, equals T-52, T-53, T-54, T-56 and matches the evidence rows cited; no status says or implies production; `firma` status renders only "Android y escritorio; iOS en preparación."; solution without evidence of status shows none (not an invented one).
- **CA-14 (SUPERSEDED by Amendment 1) · RF-12, RF-15:** Given the page, then "Cómo trabajo"/"How I work" renders after Solutions as an `<ol>` of 4 steps in the order of T-60, with `h2` and `aria-labelledby`; no text implies client engagements without evidence.
- **CA-15 · RF-13 (SUPERSEDED by RF-40):** Given Stack, then evidenced names and self-declared names are in separate, labeled lists; each of Kafka, Kubernetes, Jenkins, TeamCity, AWS, MongoDB, MySQL, PHP appears only under "También he usado"/"Also used"; no stack name lost or duplicated.
- **CA-16 · RF-14:** Given Contact, then the main action is an `<a href="mailto:...?subject=...">` using `profile.links.email`; no WhatsApp or scheduling element is rendered.
- **CA-17 (SUPERSEDED by Amendment 1) · RF-15:** Given `Home.astro`, then sections render in the order Hero, Engage, Services, Solutions, HowIWork, Ai, Apps, Experience, Projects, Stack, Contact; every in-page anchor (nav, hero CTAs) resolves to an existing id; nav has one Engage entry and none for HowIWork; no anchor targets the deleted solution `ia` (the Ai section keeps its own id).
- **CA-18 · RF-02, RF-08..RF-14:** ES/EN parity for every new key: same exports and order in `profile.ts` / `profile.en.ts`; `ui.es` and `ui.en` have the same keys.
- **CA-19 · a11y (all new UI):** one `h1` per page; headings do not skip levels; links and buttons are native elements; visible keyboard focus; link text is not "aquí/here"; repeated CTAs ("Escribir un correo") have unique accessible names (card title via `aria-label`/hidden text).
- **CA-20 · RF-04:** Given every new string (T-47..T-63), then it cites an evidence row or is marked generic; `docs/evidence.md` has new rows for: availability paths (L37 reuse), solution status (reuse L10, L20, L29, L33, L34, L35), How I work (L27, L31), stack split (L7), and a note that mailto/offer wording is not a claim.

## How the behavior is verified

| Criterion | Conditions and steps | Expected result |
| --- | --- | --- |
| CA-01 | Read first sentence of each rewritten card in both languages | No unglossed jargon |
| CA-02 | Side-by-side review of ES/EN; `git diff` on both files | Same keys, same facts |
| CA-03 | `grep -n "SRI" src/data/profile*.ts` | No SRI in solution title; SRI only in allowed lines |
| CA-04 | Per-ID check against evidence rows | Every ID maps to a row; qualifiers present |
| CA-05 | `grep -rniE "'ia'|\bia:|solutions.*ia" src` (Task G) | No `ia` solution or dangling reference |
| CA-06 | `grep -n "'Go'" src/data/profile.ts`; read new evidence row | Tag kept, row exists |
| CA-07 | `git diff docs/evidence.md` | New rows present |
| CA-08 | `git diff src/data` (`role`, `summary`) | `role` unchanged; `summary` = T-01 |
| CA-09 | `npm run build` | Exit 0 |
| CA-10 | Open `/` and `/en/`; inspect DOM after Hero; `grep -n "mailto" src/components/Engage.astro` | 3 articles, 3 CTAs as above |
| CA-11 | Read `ui.ts` status/CTAs/`solutionsIntro`; click anchors | Neutral status; anchors resolve; real links |
| CA-12 | Read `services` in both profile files | Problem titles, same order |
| CA-13 | Per-solution check vs evidence | Status present, only from evidence |
| CA-14 | Inspect built HTML for `<ol>` with 4 `<li>` after Solutions | Order and count correct |
| CA-15 | Read `stack` + `stackAlso` in both files | Self-declared set separated |
| CA-16 | Inspect Contact markup | `mailto` with subject; no WhatsApp |
| CA-17 | Read `Home.astro`; check anchors | Order and ids correct |
| CA-18 | Diff key lists ES/EN | Identical keys |
| CA-19 | Keyboard pass + heading outline on both pages | No skipped level, focus visible |
| CA-20 | `git diff docs/evidence.md` | Rows present |

## Pending decisions

1. RESOLVED (user/orchestrator): audience is all three paths (project, team, employment); hero status, CTAs and `solutionsIntro` are now RF-09. Hero `role` still unchanged.
2. RESOLVED: solution `ia` deleted (RF-05); T-31..T-34 and T-55 obsolete.
3. RESOLVED (Q5, keep): approve qualifiers that add restrictive wording ("Por ahora... ambiente de pruebas", "en desarrollo", "Verificado en entorno local"). Required by evidence rows 10, 33, 34, 20; they are not new claims but new visible text.
4. RESOLVED (Q5): T-44 knowsAbout[0] = "Facturación electrónica (SRI, Ecuador)".
5. RESOLVED (Q5): T-30b renames "SaaS" to "Aplicación web para negocios de servicios"; note (SaaS is the business model; row 16 only verifies the app).
6. RESOLVED: nav has one Engage entry ("Formas de trabajar" / "Ways to work"), none for HowIWork. T-01 drops Kafka/CQRS (RF-16). STILL OPEN (non-blocking): are Node.js and the "MVP" offer acceptable as evidenced/generic?

## Amendment 1.1 (review + visual fixes)

IDs renumbered in Amendment 2: former RF-25..RF-28 of this block collided with Amendment 1 and are now RF-36..RF-39.

- RF-36 Engage layout: the 6-item offer list (`services`) leaves the Proyecto card and becomes a full-width block below the 3 cards (grid 3/2/1 cols desktop/tablet/mobile) with a visible `h3` "Qué puedo hacer" / "What I can do" (`ui.offerTitle`, replaces `ui.services`). The `dl` has no `aria-label`. Cards short and equal; CTAs aligned at the bottom; method line stays last.
- RF-37 Solutions grid: `align-items: start`, cards do not stretch to the tallest neighbour. **Superseded by RF-41** (masonry columns).
- RF-38 (SUPERSEDED by RF-44: method line removed) T-66 (supersedes prior wording; evidence "revisión separada"): ES "Cómo trabajo: tú apruebas la especificación y el plan antes del código, cada cambio pasa por una revisión separada y cada requisito tiene su prueba." EN "How I work: you approve the spec and the plan before any code, every change goes through a separate review, and every requirement has its test."
- RF-39 Cleanup: remove unused `apps[].platforms` and `apps[].tagline` (ES) and the EN `appText` equivalents; EN type narrowed to `{ shots: string[] }`. `howIWork.steps` and project tags stay.

## Amendment 2 (2026-12-14, user-approved)

- RF-40 Stack back to one list (supersedes RF-13 / T-61 split): the "También he usado" / "Also used" block is removed. Its items merge into the existing categories: Backend + PHP, Apache Kafka (Laravel added later, sticky-header Amendment 8); Bases de datos + MySQL, MongoDB; Cloud y DevOps + AWS, Kubernetes, Jenkins, TeamCity. `stackAlso` data (ES, EN) and `ui.stackAlso` (ES, EN) are deleted; `Stack.astro` renders one `dl`. `docs/evidence.md` rows stay (self-declared rows still cite L7). CA-15 is replaced by: Given Stack, then there is no second list and the 8 names appear in the categories above, in both locales.

## Amendment 3: masonry (2026-12-14)

- **RF-41 Masonry (SUPERSEDED by work-cards WC-RF-41, no masonry):** amends RF-21 / CA-25, supersedes RF-37. Solution cards 01-04 are packed in CSS multi-column masonry (2 columns from 52rem, 1 below) so rows of different heights leave no vertical gaps. DOM order = reading order per column (left 01, 02; right 03, 04). Card 05 (AI) is a second `<ol start="5">` full width below; open-source row and Experience stay outside the columns. No JS.

Amendment 3 wording (4.1 review): the order is column-major, split by height balance (the browser fills the left column until heights balance, then the right). RF-21 and CA-25 above are amended: row-major/zigzag-free text applies to mobile (1 column) and to DOM order; at 2 columns the visual order is column-major.

- **CA-33 · RF-41 (SUPERSEDED by work-cards WC-CA-33):** Given section 2 (`#trabajo`) at desktop (2 columns) and 375px, then cards are in column-major order (DOM order = reading order per column), split by height balance (2/2, 1/3 or 3/1 allowed), with no vertical gaps; mobile is 01..04 in one column. Browser check in ES and EN.

## Amendment 4 (persona round 2, 2026-12-14, user-approved)

- **RF-42 Hero summary:** the first two sentences of `summary` (ES, EN) are replaced; the last AI sentence stays verbatim. ES: "Más de 5 años ordenando sistemas que crecieron sin plan, para que sean fáciles de mantener y de cambiar. Trabajo con Java, Spring Boot y microservicios, con despliegues automáticos." EN: "5+ years turning systems that grew without a plan into ones that are easy to maintain and change. I work with Java, Spring Boot and microservices, with automated deployments." DDD leaves the hero (amends T-01, CA-28a). The meta description reuses `summary` and follows.
- **RF-43 Architecture status:** `solutions.arquitectura.status` (amends T-56, L20) becomes ES "Probado en local; aún sin despliegue en producción." / EN "Tested locally; not yet deployed to production." Same evidence (L20), no new claim.
- **CA-34 · RF-42:** Given `profile*.ts` and `dist/index.html`, `dist/en/index.html`, then the new summary text appears (hero and meta description), the AI sentence is unchanged, and "DDD" is not in the summary.
- **CA-35 · RF-43:** Given the same pages, then the new status text appears and "Verificado en entorno local"/"Verified in a local environment" no longer appears in `status`.
- **RF-44 Method line removed:** the method line under the Engage offer list (T-66, RF-38, RF-18 part (b), CA-23 "one method line") is removed from the site, ES and EN. `howIWork` data (ES, EN) is deleted, along with the `.method` CSS. Evidence rows keep, marked "retirado del sitio (2026-12-14)". _(Amended 2026-12-24 by `ui-ux-improvements` RF-19: Engage now ends with "Cómo empezamos"; "Cómo trabajo" stays absent)_
- **CA-36 · RF-44:** Given `dist/index.html` and `dist/en/index.html`, then neither contains "Cómo trabajo" / "How I work"; Engage ends with the offer list; `howIWork` is not referenced in `src`. CA-23 "one method line" is SUPERSEDED by this. _(Amended 2026-12-24 by `ui-ux-improvements` RF-19: Engage ends with "Cómo empezamos"; "Cómo trabajo" stays absent)_

- **RF-45 Card numbers removed (card markup SUPERSEDED by work-cards WC-RF-45; numbers stay removed):** the visible "01".."05" index on the Trabajo cards (4 column cards and the AI card) is removed; the `.num` element and its CSS are deleted. Order is not meaningful, so both `<ol>` become `<ul>` (`.cols`, `.solo`; the `start=` attribute goes). Masonry CSS (RF-41) keeps working with selectors `.cols > li, .solo > li`. Amends RF-41 wording "01..04"/"`<ol start="5">`", RF-21, CA-33.
- **CA-37 · RF-45 (SUPERSEDED by work-cards WC-CA-37 for cards markup):** Given `dist/index.html` and `dist/en/index.html`, then the Trabajo cards render no number marker (no `class="mono num"`), `#trabajo` has no `<ol>`, and `padStart` is not referenced in `src`; cards still flow in masonry columns.

## Amendment (2026-12-24, owner)

- Stack marquee: 2026-12-24, owner: marquee kept; uniform speed of 18 px/s in all rows (duration = width / speed), slower than before. `Stack.astro` measures one copy per row and sets `--dur`; inline fallback = items x 105 px / 18.
- Experience section: 2026-12-24, owner: Experience section published after Trabajo (own `<section id="experiencia">`, h2), 5 jobs from LinkedIn, nav unchanged (4 entries). SUPERSEDES RF-19(e) "Experience, rendered only when data exists (today: nothing); no anchor, no nav entry (Q2)" and CA-23 "no Experience markup when data is empty" for the part that nested Experience inside Trabajo and left it without data; the no-nav-entry part (Q2, RF-23) stays. The id `#experiencia` now exists as a target but nothing links to it (RF-25). _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
