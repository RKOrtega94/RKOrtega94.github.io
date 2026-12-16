# PLAN: Plain language + ways to work with me (ES/EN)

**Reference SPEC:** `docs/features/plain-language/SPEC.md`
**Reviewed spec version:** SPEC with Amendment 1, Approved, 2026-12-14 (uncommitted)
**Status:** Approved (Amendment 1, 2026-12-14) <!-- Draft | In review | Approved -->

## Amendment 1 (2026-12-14): 4 sections

Implements SPEC Amendment 1 (RF-17..RF-26, CA-21..CA-27). Tasks F (components), G (dangling anchors) and the Home order in "Implementation order" are SUPERSEDED by the tasks below; tasks A..E stay (copy, evidence) except where noted. Needs the same two gates again: SPEC/PLAN approval and a separate authorization to implement.

### Components: delete vs reuse

| File | Action | Notes |
| --- | --- | --- |
| `src/components/Engage.astro` | Reuse, extend | id `trabajar`; add offer list inside Proyecto card (data from `services`), method line under cards; sequential card order |
| `src/components/Solutions.astro` | Reuse, extend | id `trabajo`, h2 "Trabajo"; 4 solution cards with status; hosts AI card, Salonware screenshots, open source row, Experience |
| `src/components/Experience.astro` | Reuse | rendered inside section 2 only when data exists (already conditional); no own `<section>`/nav id |
| `src/components/Stack.astro` | Keep | unchanged |
| `src/components/Contact.astro` | Keep | unchanged |
| `src/components/Hero.astro` | Modify | CTA "Ver trabajo" -> `#trabajo` |
| `src/components/Header.astro` | Modify | nav = 4 entries |
| `src/components/Home.astro` | Modify | Hero + Engage + Solutions + Stack + Contact; drop 5 imports |
| `src/components/Services.astro` | Delete (after content moves) | content goes to Engage (offer list); `services` data kept |
| `src/components/HowIWork.astro` | Delete | `howIWork` data kept; summary line in Engage uses T-66 |
| `src/components/Ai.astro` | Delete | markup/CSS needed by the AI card is moved into Solutions (or a new `AiCard`, only if Solutions gets too large: decide at implementation); `ai` data kept |
| `src/components/Apps.astro` | Delete | screenshots move into the Salonware card; `apps` data kept |
| `src/components/Projects.astro` | Delete | open source row (links) moves into Solutions; `projects` data kept |

Deletes happen last (after the replacement renders and the build passes) so the build is never broken mid-way. If a deleted component owns shared CSS, move it first.

### Tasks (by file)

**H. `src/data/profile.ts` / `src/data/profile.en.ts` (same keys, same order)**
1. T-64: shorten `solutions.facturacion.built` last bullet (drop "Por ahora..." sentence); EN in `solutionText.facturacion`.
2. T-65: add AI card `status` (plain wording: ES "Conexión con otras herramientas (MCP): en desarrollo." EN "Connection to other tools (MCP): in development."; new export or field on the `ai` data; choose one shape, same in both files). T-57: hero `status` in `ui.ts` es/en drops the location (only the status line).
3. T-62/T-66: service titles = noun phrases Migración, Web, Móvil, Arquitectura, Análisis, Agentes de IA (EN Migration, Web, Mobile, Architecture, Analysis, AI agents), each followed by its short plain description (Q1); T-44 knowsAbout[0] "Facturación electrónica (SRI, Ecuador)"; T-30b "Aplicación web para negocios de servicios"; add method line text (T-66) to `howIWork` (keep `steps`; add `summary`).
4. Do not remove `services`, `howIWork`, `ai`, `apps`, `projects` exports (still consumed).

**I. `src/i18n/ui.ts` (ES and EN, same keys)**
1. Nav: 4 entries `#trabajar`, `#trabajo`, `#stack`, `#contacto` (labels per T-67). Remove old nav keys no longer used (`soluciones`, `ia`, `servicios`, `proyectos`, `apps`, `experiencia`) only after grep shows no consumer.
2. Hero CTA "Ver trabajo" target: `#trabajo`.
3. Section h2 for section 2: `solutions` label becomes "Trabajo"/"Work" (or new key `work`).

**J. `src/components/Engage.astro`**: offer list in Proyecto card; method line; cards in DOM order (CSS grid, no `order`). Keep `mailto` and LinkedIn CTAs.

**K. `src/components/Solutions.astro`**: id `trabajo`; cards sequential; Facturacion bullets per T-64; status line on every card; AI card (status T-65); Salonware card with Apps screenshots; closing row of open source links (name + link + one short description, no tags); Experience slot (conditional).

**L. `src/components/Hero.astro`, `Header.astro`, `Home.astro`**: as in the table. `Home.astro` order: Hero, Engage, Solutions, Stack, Contact.

**M. Delete** `Services.astro`, `HowIWork.astro`, `Ai.astro`, `Apps.astro`, `Projects.astro` after L, then build.

**N. Dangling anchors (replaces Task G for anchors)**
1. `grep -rnE '#(soluciones|ia|servicios|metodo|proyectos|apps|experiencia)\b' src docs/features` and fix every hit (`ui.ts`, Hero, Header, Footer if any, `Base.astro`, scroll/active-link scripts).
2. After build: list every `href="#..."` in `dist/index.html` and `dist/en/index.html`; each must match an `id=`.
3. Check `Base.astro` scripts and CSS for selectors on removed ids (`#ia`, `#apps`, etc.).

**E2. `docs/evidence.md`**: no rows removed (Ai, Apps, Projects rows stay). Add/confirm row for the AI card status (L34 + L35) and a note that the method line (T-66) reuses L27/L31.

**O. Review fixes (sdd-reviewer, Amendment 1)**
1. `profile.ts` / `profile.en.ts` (T-68): hero `summary` last sentence = "Integro IA en tu empresa de forma segura y transparente." / "I integrate AI into your company securely and transparently." Evidence: secure = L33 + L34; transparent = L17 + L32 (add these row numbers to the T-01 evidence note).
2. T-69: remove the duplicated qualifier sentences from `built[]` of `facturacion` (test environment, SRI) and `arquitectura` (local) in both files; status carries them. CA-03 -> CA-28.
3. `docs/evidence.md:46` (RFC 3161): drop "confirmar redacción"; source = `/mnt/datos/proyectos/kmp-signer/README.md:4-5,25,28`; gloss stays generic.
4. `Solutions.astro:47`: status colour `var(--muted)`.
5. `src/styles/global.css:55-59`: add `.hero .text > :nth-child(6)` with `animation-delay: .3s`.
6. `engage` kind: `as const` union; the subjects map keyed by it (no `Record<string,string>` cast) in `Engage.astro`/`profile*.ts`/`ui.ts` as used today.
7. `Contact.astro`: merge the split `.mail` rule; no new global abstraction.
8. Nits: CV TODO comment next to `engage` (`profile.ts:193`); remove double blank lines (`profile.ts:27`, `profile.en.ts:20`).
9. Commit scope: `CLAUDE.md` and `.claude/agents/sdd-orchestrator.md` stay OUT of this feature; separate commit.

Validation: CA-28..CA-32 (SPEC). Order: O after H/I (same files), before the final build.

### Validation (Amendment 1)

| Criterion | Method | Expected |
| --- | --- | --- |
| CA-21, CA-22 | `npm run build`; inspect `dist/index.html`, `dist/en/index.html`: section ids and nav hrefs | 4 sections + hero; 4 nav links, same order |
| CA-23 | Read `Home.astro`; inspect built HTML | 5 components not imported; contents as in SPEC RF-18/RF-19 |
| CA-24 | Task N greps + href/id match | No dangling anchor |
| CA-25 | Visual check desktop and 375px | Sequential DOM order; section 2 column-major (RF-41) |
| CA-26 | Count test-environment wording in the Facturacion card | 1 |
| CA-27 | Key diff ES/EN; `git diff docs/evidence.md`; `npm run build` | Parity; rows kept; exit 0 |
| CA-28..CA-32 | greps in SPEC verification table; `npm run build`; `git diff --cached --name-only` | As listed; exit 0 |

### Implementation order (Amendment 1)

1. SPEC Amendment open questions Q1-Q5 are RESOLVED; approve SPEC and PLAN; explicit authorization to implement.
2. H, I (data and labels, ES and EN together).
3. J, K, L (components; Home last).
4. M (delete 5 components), N (anchors), E2.
5. `npm run build`; reviewer pass; visual check.

Dependencies: J, K <- H, I; L <- J, K; M <- L; N <- M.

### Risks (Amendment 1)

- Section 2 grows large: one component may get long; split into sub-components only if needed.
- Moving Ai/Apps CSS into Solutions may change scoped styles (regression: check mobile width).
- Removed ids may still be referenced by scripts in `Base.astro` (active-link highlight); Task N covers it.
- Open source row: name + link + one short description, no tags (Q3 resolved).

## Verified technical context

| Existing component or file | Verified path | Responsibility and intended use |
| --- | --- | --- |
| ES content | `src/data/profile.ts` | Source of `profile`, `services`, `ai`, `solutions`, `apps`, `stack`, `projects`. Edit strings in place. |
| EN content | `src/data/profile.en.ts` | Spreads ES, overrides text: `profile`, `services`, `ai` (text only; `stack` from ES), `solutionText` (by id), `appText`, `projectText` (by name). |
| UI strings | `src/i18n/ui.ts` | `ui.es` / `ui.en`; only `aiIntro` and `knowsAbout[0]` change. |
| Render order | `src/components/Home.astro` | Hero, Services, Ai, Solutions, Apps, Stack, Projects, Experience, Contact. Modified: RF-15 order. |
| Hero / Header / Services / Solutions / Stack / Contact | `src/components/{Hero,Header,Services,Solutions,Stack,Contact}.astro` | Modified (hero links/CTAs, nav, service title, status line, stack label, mailto). Read each before editing; verify ids and class names then. |
| Evidence | `docs/evidence.md` | One row per claim; add rows for new qualifiers and the Go tag. |

**Conventions:** ES and EN edited together; same keys/order; solution ids and `tags` untouched. Components change only as listed below. Astro rules: `class`, kebab attrs, `<style>` scoped, `mailto:` hrefs built in frontmatter with `encodeURIComponent`. Check `docs.astro.build` via MCP before any API not already used in the repo.

## Proposed solution

Part 1: copy edit by string ID (SPEC T-01..T-46). Part 2 (SPEC RF-08..RF-15, T-47..T-63): two new components (`Engage.astro`, `HowIWork.astro`), new data keys (`engage`, `howIWork`, solution `status`, `stackAlso`) and ui labels, small edits to Hero, Services, Solutions, Stack, Contact, Header, Home. No config or dependency change. EN written from meaning, not translated from the new ES literally. Evidence rows added for T-23, T-29, T-38 qualifiers and the Go tag.

## Affected modules and components

Not applicable (no modules). Files:

| Component or path | Action | Change and responsibility | Related requirement |
| --- | --- | --- | --- |
| `src/data/profile.ts` | Modify | T-01..T-07, T-08..T-16 (ai), T-17..T-24, T-25..T-30b, T-35..T-38, T-39..T-42, T-45, T-46; delete solution `ia` (:102-110) | RF-01, RF-03, RF-05, RF-07 |
| `src/data/profile.en.ts` | Modify | Same IDs, EN column; delete `solutionText.ia` (:87-) | RF-02, RF-05 |
| `src/i18n/ui.ts` | Modify | T-43, T-44 in both locales | RF-01, RF-02 |
| `docs/evidence.md` | Modify | New rows (see Task E) | RF-04, RF-06 |
| `src/components/Engage.astro` | Create | 3 cards (`article` + `h3`), `mailto` x2, LinkedIn x1, section `h2` | RF-08, CA-10 |
| `src/components/HowIWork.astro` | Create | `ol` with 4 steps, section `h2` | RF-12, CA-14 |
| `src/components/Hero.astro` | Modify | New status, CTAs, LinkedIn/GitHub links | RF-09, CA-11 |
| `src/components/Services.astro` | Modify (only if markup needs it) | Title shows the problem phrasing | RF-10, CA-12 |
| `src/components/Solutions.astro` | Modify | Render `status` | RF-11, CA-13 |
| `src/components/Stack.astro` | Modify | Second list "También he usado" + label | RF-13, CA-15 |
| `src/components/Contact.astro` | Modify | `mailto` with subject | RF-14, CA-16 |
| `src/components/Header.astro` | Modify | One nav entry for Engage ("Formas de trabajar" / "Ways to work"); none for HowIWork; drop any `ia` solution link | RF-15 |
| `src/components/Home.astro` | Modify | New order, imports | RF-15, CA-17 |
| `docs/features/plain-language/` | Modify | This PLAN and SPEC | n/a |

## Data and contracts

- **Models:** existing shapes plus: `solutions[].status: string`; `engage: { title, who, get, cta, kind }[]` (kind: `project | team | job`, drives href); `howIWork: { title, steps: string[] }`; `stackAlso: Record<string, string[]>` (same groups; self-declared names moved out of `stack`). All in both profile files with the same exports.
- **Source of displayed data:** `content[lang]` in `ui.ts`; `en` spreads `es`, so ES-only keys (stack, ids, urls) stay shared.
- **Persistence, API, migrations, compatibility:** Not applicable.
- Note: `en.solutions` maps by `id`; the ES `title` change (T-25) must be overridden in `solutionText.facturacion.title` too (already overridden: yes). Deleting `ia` removes one `solutions` item and one `solutionText` key; EN must not map a missing id.

## State, operations and errors

Not applicable: static text.

## Dependencies and configuration

None added.

## Tasks (by file)

**A. `src/data/profile.ts`** (no line shifts expected; strings stay single-line)
1. T-01 summary (:9).
2. T-02..T-07 services (:19-24).
3. T-08..T-24 `ai` titles, texts, points (:30-62). Keep `stack`; keep `'Go'` (:37).
4. T-25..T-29 facturacion; T-30/T-30b saas; delete the whole `ia` solution entry (:102-110; former T-31..T-34 obsolete); T-35..T-38 arquitectura; T-45/T-46 firma (:71-118).
5. T-39..T-42 project descriptions (:168-186). Do not touch tags (:169 stays `['Go', ...]`).

**B. `src/data/profile.en.ts`**
1. T-01 (:8); T-02..T-07 (:12-17).
2. T-08..T-24 (:22-54).
3. `solutionText`: facturacion (T-25..T-29), firma (T-45, T-46), saas (T-30, T-30b), arquitectura (T-35..T-38) (:62-101); delete `ia` key (:87-).
4. `projectText` (:127-130).

**C. `src/i18n/ui.ts`**
1. `aiIntro` ES :27, EN :54 (T-43).
2. `knowsAbout[0]` ES :38, EN :65 (T-44). Do not touch :20-22, :29, :47-49, :56.

**A2. `src/data/profile.ts` (part 2)** depends on SPEC approval of T-47..T-63
1. Add `status` to each remaining solution (T-52, T-53, T-54, T-56; T-55 obsolete). `firma` status is only the visible sentence of T-53.
2. Add `engage` (T-48..T-50), `howIWork` (T-60), `stackAlso`; remove those 8 names from `stack` (T-61).
3. Services titles (T-62).

**B2. `src/data/profile.en.ts` (part 2)** same keys; `solutionText` gets `status`; `stackAlso` and `engage`, `howIWork` overridden in EN. Depends on A2.

**C2. `src/i18n/ui.ts` (part 2)** both locales, same keys: `status` (T-57), `ctaPrimary`/`ctaSecondary` (T-58), `solutionsIntro` (T-59), `engageTitle` (T-47), `mailSubjects` (T-51), `stackAlso` label (T-61), `contactCta` (T-63), one nav entry for Engage ("Formas de trabajar" / "Ways to work"), none for HowIWork. `howIWork.title` lives in the profile files (ES and EN `howIWork` export), not in `ui.ts` (RF-34); remove any `howIWorkTitle` key. Remove any `ui` key used only by the `ia` solution (see Task G). Depends on A2/B2 for keys.

**F. Components** (after A2, B2, C2)
1. `Engage.astro` (new) and `HowIWork.astro` (new).
2. `Hero.astro`, `Solutions.astro`, `Stack.astro`, `Contact.astro`, `Header.astro`, `Services.astro` edits.
3. `Home.astro` order: Hero, Engage, Services, Solutions, HowIWork, Ai, Apps, Experience, Projects, Stack, Contact. Depends on 1.
4. Check anchors/ids exist (nav, `#contacto`, solutions id).

**G. Remove dangling `ia` references** (after A, B, C2, F)
1. `grep -rnE "id: 'ia'|'ia'|\bia:|solutions.*\bia\b|#ia" src docs/evidence.md` and review each hit.
2. Check anchors (Header nav, Hero CTAs, `Solutions.astro` id/anchor lists), `Home`/`Solutions`/`Services`/`Header` components, `ui.ts` (labels, `knowsAbout`), and `docs/evidence.md` rows that map to the `ia` solution (L17, L18 stay valid via the Ai section; only remove mapping text that names the solution).
3. Known hit that must NOT be removed: `src/components/Ai.astro:9` `<section id="ia">` is the Ai section's own anchor; keep it (or rename consistently in every link) and confirm nothing else points to the solution.
4. Final grep clean (CA-05).

**D. Review pass**
1. Jargon check on first sentences (CA-01), ES/EN parity (CA-02), no `ia` leftovers (CA-05).
2. Optional: `tech-resume-optimizer` / recruiter pass against `docs/evidence.md` (per CLAUDE.md).

**E. `docs/evidence.md`** new/updated rows
- Part 2 rows (SPEC CA-20): availability paths (reuse L37), solution status (reuse L10, L20, L29, L33, L34, L35), How I work (L27, L31, method on own repos), stack split (L7), note that offer/CTA wording is generic, not a claim.
- Go tag: "spring-sdd-kit: CLI en Go" | `spring-sdd-kit/go.mod`, `spring-sdd-kit/cmd/sdd/*.go` | verificado (clon local; API de lenguajes de GitHub no consultada).
- Qualifiers: reuse rows L10/L33 (SRI pruebas), L34 (rama dev), L20 (local); add a note row "Glosas en texto (RAG, MCP, hash, blue/green, hexagonal): definiciones genéricas, no afirmaciones".
- T-45 gloss "sello de tiempo prueba cuándo se firmó": cite `kmp-signer/README.md` (RFC 3161); confirm wording against it.

## Validation strategy

| Criterion | Method | Environment and data | Expected evidence |
| --- | --- | --- | --- |
| CA-01 | Manual read, both languages | Built pages or source | Checklist per ID, no unglossed jargon |
| CA-02 | Manual side-by-side + `git diff` | n/a | Same keys/order/ids |
| CA-03 | `grep -n "SRI" src/data/profile.ts src/data/profile.en.ts` | n/a | No SRI in facturacion title |
| CA-04 | Per-ID evidence check | `docs/evidence.md` | Row cited per ID; qualifiers present |
| CA-05 | Task G grep over `src` and `docs/evidence.md` | n/a | No `ia` solution or dangling reference |
| CA-06 | `grep -n "'Go'" src/data/profile.ts` + evidence diff | n/a | Tag kept; row added |
| CA-07 | `git diff docs/evidence.md` | n/a | Rows present |
| CA-08 | `git diff src/data` (`role`, `summary`) | n/a | `role` unchanged; `summary` = T-01 |
| CA-09 | `npm run build` | Node per `package.json` | Exit 0 |
| CA-10..CA-17 | Build, then inspect `dist/index.html` and `dist/en/index.html` (headings outline, `mailto`, `<ol>`, anchors); manual read | built output | Counts and order as in SPEC |
| CA-18 | Diff key lists of `profile*.ts` and `ui.ts` | n/a | Identical keys |
| CA-19 | Keyboard pass + heading outline, mobile width | browser | No skipped heading, focus visible |
| CA-20 | `git diff docs/evidence.md` | n/a | Rows present |

**Regression checks:** build generates `/` and `/en/`; text lengths do not break cards (visual check of Services, Ai, Solutions at mobile width; some strings grew, e.g. T-05, T-29, T-38).
**Verified commands:** `npm run build` (only check available; no test runner).
**Integration tests:** Not applicable.
**Environment limitations:** no automated copy tests; jargon/parity are manual. `gh` not installed, so GitHub language data for `spring-sdd-kit` is unchecked (local clone checked).

## Implementation order

1. SPEC pending decisions 3-5 RESOLVED (Q5); Node.js/MVP open, non-blocking; approve SPEC and PLAN; explicit authorization to implement.
2. Task A + B together per section (hero, services, ai, solutions, projects) so ES/EN stay in sync; Task C.
3. Task A2, B2, C2 (data and labels), then Task F (components, Home last).
4. Task G (grep `ia`), then Task E evidence rows.
5. `npm run build`; Task D review; visual check at mobile width.

Dependencies: C2 keys <- A2/B2; F <- A2, B2, C2; Home.astro <- Engage, HowIWork; G <- A, B, C2, F; E <- final text.

## Risks and pending decisions

- **Risks:** longer strings may wrap awkwardly in cards (check visually; shorten T-05/T-29/T-38 if needed). Added qualifiers could read as weaker than before: intentional, evidence-driven. EN en-dash/quote style: use straight quotes like current files.
- **Pending decisions:** Only the Node.js/MVP question in SPEC pending 6 (SPEC pending 3-5 resolved, Q5). Resolved: audience, `ia` deleted, nav, T-01 Kafka/CQRS. Needs data from Robinson (non-blocking: CV PDF, WhatsApp/scheduling, dated experience): Firmaware "biblioteca cifrada" meaning; Go tag for other kits; "MVP" evidence, rates, production status (SPEC "Needs data").
- **Risk:** deleting `ia` may leave a dangling anchor or key; Task G grep plus build catch it. `Ai.astro` id `ia` is the section anchor, not the solution.

## Amendment 1.1 (review + visual fixes)

Files: `src/components/Engage.astro` (offer block moved out of card, new CSS), `src/components/Solutions.astro` (`align-items: start` on `ol`), `src/i18n/ui.ts` (`services` -> `offerTitle`, es/en), `src/data/profile.ts` + `profile.en.ts` (T-66 wording; drop `platforms`/`tagline`, narrow `appText` type). Checks: `npm run build`, grep dist for dangling `href="#`, `graphify update .`. Report orphans under `src/assets` (no deletion).

## Amendment 2 (2026-12-14)

Stack single list (RF-40): `src/data/profile.ts` (merge 8 names into `stack`, delete `stackAlso`), `src/data/profile.en.ts` (delete `stackAlso`; `stack` derives from ES), `src/i18n/ui.ts` (delete `stackAlso` es/en), `src/components/Stack.astro` (one list; remove `also` block and its CSS). Check: `npm run build`, grep `stackAlso|also` in `src` returns nothing.

## Amendment 3 (masonry)

Implements RF-41 / CA-33 (SPEC Amendment 3). Files: `src/components/Solutions.astro` (CSS columns for cards 01-04, card 05 in a second `<ol start="5">`). Check: browser at desktop and 375px, ES and EN; `npm run build`, `graphify update .`.

## Amendment 4 (persona round 2)

Implements RF-42, RF-43 / CA-34, CA-35 (SPEC Amendment 4). Files: `src/data/profile.ts`, `src/data/profile.en.ts` (`summary`, `solutions.arquitectura.status`), `docs/evidence.md` (hero and status rows). Check: `npm run build`, grep `dist/index.html` and `dist/en/index.html`, `graphify update .`.

Implements RF-44 / CA-36 (SPEC Amendment 4, method line removed). Files: `src/components/Engage.astro` (render, `.method` CSS), `src/data/profile.ts`, `src/data/profile.en.ts` (`howIWork`), `docs/evidence.md` (rows marked retirado). Check: `npm run build`, grep dist for "Cómo trabajo"/"How I work", `graphify update .`.

Implements RF-45 / CA-37 (SPEC Amendment 4, card numbers removed). Files: `src/components/Solutions.astro` (drop `.num` element + CSS, `<ol>` to `<ul class="cols">` / `<ul class="solo">`, masonry selectors updated). Check: `npm run build`, grep dist for `class="mono num"` and `padStart` in src, `graphify update .`.
