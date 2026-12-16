# PLAN: Simpler work cards

**Reference SPEC:** `docs/features/work-cards/SPEC.md`
**Reviewed spec version:** Approved, 2026-12-14
**Status:** Approved

## Technical context

| File | Responsibility |
|---|---|
| `src/components/Solutions.astro` | cards (no masonry since Amendment 1), generated-diagram figure |
| `scripts/diagrams/generate.py`, `requirements.txt` | Python + `diagrams` (Graphviz) + CairoSVG toolchain; venv `scripts/diagrams/.venv` (gitignored) |
| `src/assets/diagrams/*.png`, `src/assets/icons/` | generated outputs (committed), mono icons |
| `src/components/Stack.astro` | slug map (moves out) |
| `src/data/profile.ts`, `profile.en.ts` | solutions data |
| `src/i18n/ui.ts` | strings |

## Tasks

- **T-1 (WC-RF-06):** `src/lib/icons.ts` with the slug map and `icon(name)`; `Stack.astro` imports it.
- **T-2 (WC-RF-06):** `TechIcons.astro` (icon + sr name + title, chip fallback).
- **T-3 (WC-RF-02, WC-RF-03):** `Diagram.astro` (figure, lanes of tiers, container query 36rem, pseudo-element arrows).
- **T-4 (WC-RF-01, WC-RF-02, WC-RF-03):** `Solution`/`Diagram` types, `summary` and `diagram` in `profile.ts` and `profile.en.ts`.
- **T-5 (WC-RF-01, WC-RF-04, WC-RF-05):** rewrite `Solutions.astro` markup/CSS.
- **T-6 (WC-RF-07):** `details` string es/en.
- **T-7 (WC-RF-08):** evidence rows.
- **T-8 (WC-CA-10):** `npm run build`, `graphify update .`.

## Validation

Build, inspect `dist/index.html` and `dist/en/index.html`, word count of summaries.

## Amendment 1 (layout)

Resolves the pending decision (diagrams stacking in the masonry). Spec: SPEC Amendment 1 (WC-RF-41..46, WC-CA-33).

- **T-9 (WC-RF-41, WC-RF-46):** `Solutions.astro`: drop CSS columns; `.sol` grid (2 columns from 52rem, visual right); strip margin reset.
- **T-10 (WC-RF-42, WC-RF-43, WC-RF-45):** `Diagram.astro`: container query 30rem, muted tier label, sr-only figcaption, `branch` edge; `DiagramTier.branch` replaces `Diagram.links` in `profile.ts` / `profile.en.ts`.
- **T-11 (WC-RF-44):** `Solutions.astro`: filter `stack` against diagram node names/icons.
- **T-12:** `npm run build`, `graphify update .`.

## Amendment 2 (diagram fit)

Spec: SPEC Amendment 2 (WC-RF-47..51, WC-CA-34).

- **T-13 (WC-RF-47):** `Solutions.astro`: diagram in `.full` block after `details`; two-column grid only for `.sol.shots` (Salonware).
- **T-14 (WC-RF-48, WC-RF-49, WC-RF-51):** `Diagram.astro`: nowrap nodes, flex-wrap lane with `max-content` tiers, 2.5rem gap, arrows >= 48rem, empty tier as node, branch with `contain: inline-size`.
- **T-15 (WC-RF-50):** `DiagramNode.parts` in `profile.ts`; monolith node in `profile.ts` / `profile.en.ts`.
- **T-16:** `npm run build`, `graphify update .`.
- **T-17 (WC-RF-52):** `Solutions.astro`: diagram block moved before `details`. `Diagram.astro`: monolith node `max-width: 20rem`, modules as nowrap spans, branches rendered after the lanes. `npm run build`, `graphify update .`.
- **T-18 (WC-RF-53):** `profile.ts` / `profile.en.ts`: Datos tier = single PostgreSQL node with `parts`. `Diagram.astro`: monolith `max-width: 17rem`; arrow rule is `li:not(:last-child)::after` only. `npm run build`, `graphify update .`.

## Amendment 3 (generated diagrams)

Spec: SPEC Amendment 3 (WC-RF-54..56, WC-CA-37).

- **T-19:** `scripts/diagrams/{generate.py,requirements.txt}`, venv in `scripts/diagrams/.venv` (gitignored with `.cache/`), npm script `diagrams`. Regenerate: `python3 -m venv scripts/diagrams/.venv && scripts/diagrams/.venv/bin/pip install -r scripts/diagrams/requirements.txt && npm run diagrams` (needs Graphviz `dot`).
- **T-20:** `Solutions.astro` uses `<Image>` from `src/assets/diagrams`; `diagramAlt` in both profile files; delete `Diagram.astro` and `Diagram*` types.
- **T-21:** `docs/evidence.md` row updated; `npm run build`, `graphify update .`.

- **T-22 (WC-RF-57, WC-CA-38):** `scripts/diagrams/generate.py` `arquitectura()` and TEXTS (es/en); regenerate with `npm run diagrams`; `diagramAlt` in both profile files; drop `max-height: 28rem` in `Solutions.astro`. `npm run build`, `graphify update .`.

## Amendment 4 (review + simplify)

Spec: SPEC Amendment 4 (WC-RF-58..62, WC-CA-39).

- **T-23 (WC-RF-58, WC-RF-60):** `generate.py`: `facturacion()` simplified, `SRI_ICON` fallback, `ico()` helper for label height, palette = CSS tokens; `requirements.txt` pinned. `npm run diagrams`.
- **T-24 (WC-RF-59, WC-RF-61, WC-RF-62):** `Solutions.astro` (scroll container, caption, `inImage`, `grid-template-rows`), `TechIcons.astro` (`pointer-events`), `ui.ts` (`diagram`, `diagramScroll`), `diagramAlt` es/en.
- **T-25:** `docs/evidence.md` row, traceability marks; `npm run build`, `graphify update .`.

## Amendment 5 (compact layout)

Spec: SPEC Amendment 5 (WC-RF-64..67, WC-CA-41).

- **T-26 (WC-RF-66):** `generate.py` sizes; `npm run diagrams`.
- **T-27 (WC-RF-64, 65, 67):** `Solutions.astro` grid, visual wrapper, strip 180px, spacing.
- **T-28:** `npm run build`, `graphify update .`.

## Amendment 6 (merge firma)

Spec: SPEC Amendment 6 (WC-RF-68, WC-RF-69, WC-CA-42).

- **T-29 (WC-RF-68):** `profile.ts` / `profile.en.ts`: remove `firma`, merge into `facturacion`.
- **T-30 (WC-RF-69):** `generate.py` (`facturacion()`, remove `firma()`), `npm run diagrams`, delete `firma.*.png`; check `Solutions.astro`.
- **T-31:** `docs/evidence.md` rows renamed; `npm run build`, `graphify update .`.
- **T-32 (WC-RF-70, WC-CA-43):** download `sri.svg` (official source), `generate.py` (`svg_icon` tint flag, SRI wide node), `npm run diagrams`, evidence note; `npm run build`, `graphify update .`.

## Amendment 6b (edges to SRI)

Spec: SPEC Amendment 6b (WC-RF-71, WC-CA-44).
1. `generate.py` `facturacion()`: drop `p12` box and text keys, add `issue` key, edges `boot -> sri` (solid) and `app -> sri` (dashed); labels end with `"\n "` so text sits above the line.
2. `diagramAlt` es/en in `profile.ts` / `profile.en.ts`.
3. `docs/evidence.md` diagrams row.
4. `npm run diagrams`, `npm run build`, `graphify update .`.

## Amendment 7 (final review)

Spec: SPEC Amendment 7 (WC-RF-74..78, WC-CA-47..50).

- **T-33 (WC-RF-74, WC-RF-75):** `generate.py`: `arquitectura()` three clusters, `ico()` fixed icon size, `same_rank`, `FS` 15, `link(flat/back)`; `npm run diagrams`; view es/en over a dark background.
- **T-34 (WC-RF-77):** `Solutions.astro` (`.scroll` wrapper + script, `min-width: 37.5rem`, `.oss` grid); `profile.ts` / `profile.en.ts` (summary, `diagramAlt`, indentation).
- **T-35 (WC-RF-76, WC-RF-74):** `docs/evidence.md` (diagrams row, gRPC provenance, stack wording).
- **T-36 (WC-RF-78):** superseded markers in the three SPECs.
- **T-37:** `npm run build`, `graphify update .`.

## Amendment 8 (details modal)

Spec: SPEC Amendment 8 (WC-RF-79..81, WC-CA-51).

- **T-38 (WC-RF-80, 81):** `src/components/DetailDialog.astro` (dialog, styles, delegated script); `ui.ts` `details` -> `close`.
- **T-39 (WC-RF-79):** `Solutions.astro`: title button + stretched `::after`, `.item` hover/focus, `.go`, dialogs for 3 solutions + 4 AI items; `<details>` CSS removed; `ResizeObserver` also observes the scroll boxes.
- **T-40:** `npm run build`, `graphify update .`.

## Amendment 9 (arquitectura layout)

Spec: SPEC Amendment 9 (WC-RF-82, WC-CA-52).

- **T-41 (WC-RF-82):** `generate.py`: `compose()`, `block()`, `arquitectura()` in three blocks (sistema, deploy, cicd); `npm run diagrams`; view es/en over a dark background.
- **T-42:** `npm run build`, `graphify update .`.
