# SPEC: Simpler work cards

**Status:** Approved (2026-12-14, user: "aplícalo")

## What we are building and for whom

Visitors scan the "Trabajo" cards faster: one sentence, a visual, tech icons, and the detail behind a disclosure.

## Current situation

Each solution card shows a long problem paragraph, all `built` bullets, cyan text tags. AI card items show text, points and tags.

## In scope

- **WC-RF-01 (order SUPERSEDED by WC-RF-52, WC-RF-64; icon filtering by WC-RF-73):** Solution card = title, one-sentence `summary` (<= 20 words, only from existing `problem`/`built`), status line, visual, tech icons, `<details>` with the existing `built` bullets (text unchanged). Cyan text tags removed. _(Amended 2026-12-24 by `ui-ux-improvements` RF-06, RF-09: visible cue and equal media box)_
- **WC-RF-02 (SUPERSEDED by WC-RF-54, Amendment 3):** `facturacion` and `arquitectura`: architecture diagram (semantic HTML, `<figure>`/`<figcaption>`), tiers left to right on wide containers, top to bottom on narrow; decorative CSS arrows; nodes with icon + label; data-driven (`diagram`).
- **WC-RF-03 (SUPERSEDED by WC-RF-54, Amendment 3; `firma` card removed by WC-RF-68, Amendment 6):** `firma`: signing flow with the same component (Documento, Certificado PKCS#12/PKCS#11, Firma CMS, Sello de tiempo RFC 3161, PDF firmado).
- **WC-RF-04:** `saas`: keep the screenshots strip.
- **WC-RF-05:** AI card: each of 4 items = title + `text` (one sentence) + tech icons; `points` inside `<details>`. `aiStatus` kept.
- **WC-RF-06:** Tech icons reuse `src/assets/icons` through one shared map (`src/lib/icons.ts`, also used by `Stack.astro`); each icon has `title` + sr-only name; names without icon render as a text chip.
- **WC-RF-07:** UI string `details` (es "Ver detalles", en "See details") in `src/i18n/ui.ts`; es and en data changed in parallel.
- **WC-RF-08:** `docs/evidence.md`: new rows only point summary/diagram text to existing sources.

## Out of scope

New claims, new icons (the SRI logo comes later as an owner-provided `src/assets/icons/sri.svg`; until then a plain box), `problem` removal from data (kept, no longer rendered), copy outside Solutions.

## Acceptance criteria

- **WC-CA-1 · WC-RF-01 (order SUPERSEDED by WC-RF-64):** Each solution card renders summary, status, visual, icons and a closed `<details>` holding the unchanged `built` bullets; no `.tags`.
- **WC-CA-2 · WC-RF-01:** Every `summary` (es/en) <= 20 words.
- **WC-CA-3 · WC-RF-02 (SUPERSEDED by WC-CA-37):** `facturacion` and `arquitectura` render a `<figure>` with `<figcaption>`; arrows are pseudo-elements; layout row at container >= 36rem, column below.
- **WC-CA-4 · WC-RF-03 (SUPERSEDED by WC-CA-37; `firma` card removed by WC-RF-68):** `firma` renders the five-step flow with the same component.
- **WC-CA-5 · WC-RF-04:** `saas` still renders the screenshots strip.
- **WC-CA-6 · WC-RF-05:** AI items show title, sentence, icons; points inside `<details>`; `aiStatus` present.
- **WC-CA-7 · WC-RF-06 (amended by WC-RF-76, WC-CA-49):** Each mapped icon: `aria-hidden` svg + `.sr` name + `title`; unmapped names: text chip. `Stack.astro` output unchanged. The `gRPC` icon is the CNCF symbol documented in WC-RF-76 (not a generic mark).
- **WC-CA-8:** Masonry, tokens, reduced motion kept; text contrast >= 4.5:1 (`--text`, `--muted`, `--primary` on `--surface`/`--bg`, docs/design/palette.md).
- **WC-CA-9 · WC-RF-08:** Each new text has a source row in `docs/evidence.md`.
- **WC-CA-10:** `npm run build` passes.

## Verification

| Criterion | Check |
|---|---|
| WC-CA-1..WC-CA-7 | `dist/` HTML inspection after build; manual browser check |
| WC-CA-2 | word count script over es/en data |
| WC-CA-8 | tokens only, no new colors |
| WC-CA-10 | `npm run build` |

## Pending decisions

None. (The earlier limit, diagrams stacking in the 2-column masonry, is resolved by Amendment 1.)

## Amendment 1 (layout)

Authorized by the orchestrator after browser review (2026-12-14): in the masonry the diagrams stacked vertically and cards grew taller. Supersedes WC-RF-02 (36rem), WC-CA-3 (36rem) and WC-CA-8 (masonry).

- **WC-RF-41 (SUPERSEDED by WC-RF-47, then WC-RF-64; supersedes the plain-language masonry and the 36rem rule):** no masonry. Each solution card is full width. From 52rem the card has 2 columns: left = title, summary, status, tech icons, details; right = visual (diagram or Salonware strip). Below 52rem: single column, visual after the status. Cards stay `<ul>`/`<li>`.
- **WC-RF-42 (SUPERSEDED by WC-RF-54, Amendment 3):** diagram tiers go left to right when the diagram container is >= 30rem, top to bottom below. Compact nodes (icon + short label); tier label small and muted; decorative arrows between tiers.
- **WC-RF-43:** the `figcaption` stays for screen readers only (`sr`), not visible.
- **WC-RF-44 (SUPERSEDED by WC-RF-73):** a card with a diagram shows only the tech icons not already in the diagram (by node name or icon); if none remain, no icon row.
- **WC-RF-45 (SUPERSEDED by WC-RF-55 / Amendment 4):** Factuware -> SRI is a `branch` of the Clientes tier (small edge under the nodes: `Factuware -> [SRI]` + muted label), replacing `links`.
- **WC-RF-46:** AI card unchanged structurally; consistent spacing.
- **WC-CA-33 (SUPERSEDED by WC-CA-37, WC-CA-39; supersedes WC-CA-3/WC-CA-8 masonry):** at >= 52rem each solution card has two columns; < 52rem one column with the visual after the status; diagram row layout at container >= 30rem; no visible figcaption; no tech icon repeated that is in the diagram; `facturacion` shows the SRI branch; `npm run build` passes.

## Amendment 2 (diagram fit)

Authorized by the orchestrator after browser review at 1920px (2026-12-14): in the right half-column the diagram was cramped (labels wrapping inside words, colliding tier labels, empty tiers). Supersedes WC-RF-41 for diagrams (the right column stays for the Salonware strip) and WC-RF-42 where noted.

- **WC-RF-47 (SUPERSEDED by WC-RF-54, then WC-RF-64):** a card with a diagram shows it full width below the text block (after `details`). Salonware keeps its screenshots in the right column from 52rem.
- **WC-RF-48 (SUPERSEDED by WC-RF-54):** node labels never break inside words (`white-space: nowrap`). From container >= 30rem tiers are sized by content (`min-width: max-content`) in a `flex-wrap` row; when they do not fit they wrap to a new row instead of shrinking. Gap between tiers >= 1.5rem; tier label on its own line, nowrap. Arrows between tiers only from container >= 48rem (limit: a lane that still wraps there may show an arrow at the end of a row). Below 30rem: vertical.
- **WC-RF-49 (SUPERSEDED by WC-RF-54):** a tier with no nodes renders its label as a plain node (no label-only tier).
- **WC-RF-50 (SUPERSEDED by WC-RF-54, WC-RF-58):** the modular monolith is one node ("Monolito modular (Spring Boot)") with the module names as a muted inline list inside; data: `DiagramNode.parts`, tier `label: ''` (no tier label rendered).
- **WC-RF-51 (SUPERSEDED by WC-RF-52, then WC-RF-54):** `branch` renders as one line "Factuware → SRI · label" under the tier nodes; it wraps only at the "·" and does not widen the tier.
- **WC-CA-34 (SUPERSEDED by WC-CA-37):** at 1920px no node/label breaks inside a word, no tier labels touch, no empty tier; `npm run build` passes.
- **WC-RF-52 (SUPERSEDED by WC-RF-54; supersedes WC-RF-47 order, WC-RF-51):** order in a diagram card: status, tech icons, diagram, then `details` last (opening it does not push the diagram). The 4 tiers of Facturación fit one row at ~52rem: the monolith node has `max-width: 20rem`, its module list wraps only between modules (each module nowrap). `branch` is collected from all tiers and rendered as one muted line under the whole diagram, not inside the tier.
- **WC-CA-35 (SUPERSEDED by WC-CA-37):** at 1920px Facturación tiers are on one row with no dangling arrow; `npm run build` passes.
- **WC-RF-53 (SUPERSEDED by WC-RF-54; Amendment 2, supersedes WC-RF-52 max-width):** the Datos tier is one node "PostgreSQL" with `parts: ['esquema por módulo' | 'schema per module']`; monolith `max-width: 17rem`. Target: 4 tiers on one row at a ~62rem figure. An arrow is placed only after a non-last tier, never as the last item of a lane.
- **WC-CA-36 (SUPERSEDED by WC-CA-37):** at 1920px (figure ~62rem) Facturación is one row, no trailing arrow; `npm run build` passes.

## Amendment 3 (generated diagrams)

Authorized by the user (2026-12-14). Supersedes WC-RF-42, WC-RF-48..53 (HTML/CSS diagram) and the `diagram` data.

- **WC-RF-54 (firma diagram SUPERSEDED by WC-RF-69):** the 3 diagrams (facturacion, firma, arquitectura) are PNG images generated locally with Python + `diagrams` (Graphviz): `scripts/diagrams/generate.py`; outputs committed in `src/assets/diagrams/<id>.<lang>.png` (es + en). Not generated in the GitHub Pages build.
- **WC-RF-55:** same content as before (tiers, Factuware -> SRI branch, monolith as a cluster of 6 modules, PostgreSQL "esquema por modulo"), dark theme (transparent bg, `--text`/`--line`/surface colors), direction LR, labels per language.
- **WC-RF-56:** `Solutions.astro` renders `<figure><Image alt/><figcaption class="sr"></figcaption></figure>`; `alt` = `diagramAlt` per language in `profile.ts` / `profile.en.ts` (replaces `diagram`). `Diagram.astro` and the `Diagram*` types are removed.
- **WC-CA-37 ("6 PNGs" SUPERSEDED by WC-CA-42: 4 PNGs after `firma` was merged, WC-RF-68):** 6 PNGs exist; the cards show them; no `Diagram` component or data left; `npm run build` passes.

- **WC-RF-57 (SUPERSEDED by WC-RF-74, Amendment 7: Despliegue below, Docker blue/green; the 28rem cap removal stays):** (Amendment 3, arquitectura redo) `arquitectura` diagram, direction LR, landscape (~1.9:1). Cluster "Sistema"/"System": gateway -> cluster "Servicios Spring Boot"/"Spring Boot services" (Servicio/Service A, B, C, generic Spring icon, linked by edges labeled "gRPC", no separate gRPC node) -> "Seguridad centralizada"/"Centralized security" (no product name). One edge per relation. Cluster "Despliegue"/"Deployment" below: GitHub Actions (CI/CD) -> Docker "blue" and "green", dashed "rollback" edge green -> blue. Content limited to `profile.ts` arquitectura `built` and `docs/evidence.md`. `diagramAlt` es/en updated. The 28rem height cap on `.diagram img` is removed.
- **WC-CA-38 (SUPERSEDED by WC-CA-47):** `arquitectura.{es,en}.png` show the layout above; no parallel edges; CI/CD connected; `npm run build` passes.

## Amendment 4 (review + simplify)

Authorized by the orchestrator (2026-12-14) after review. IDs of this feature carry the `WC-` prefix to avoid collisions with plain-language / sticky-header (`RF-41`, `CA-33`, `CA-37`, `RF-45` there are superseded by WC-RF-41, WC-CA-33, WC-CA-37, WC-RF-45 respectively).

- **WC-RF-58 (the Factuware box SUPERSEDED by WC-RF-69, then WC-RF-71; supersedes WC-RF-55 facturacion content):** `facturacion` diagram: Angular panel -> one "Spring Boot" node -> PostgreSQL ("esquema por modulo" / "schema per module"). Keycloak and the 6-module cluster are removed. Factuware -> SRI is a separate dashed edge labeled "firma XAdES-BES" only (SUPERSEDED by WC-RF-69: now Factuware -> "Firma XAdES-BES (PKCS#12)" box -> SRI dashed); no Factuware -> server edge (the app has no server: `kmp_omnicore/RESUMEN-APP.md:18`). SRI node = box until `src/assets/icons/sri.svg` exists (`SRI_ICON` in `generate.py`), then a Custom icon.
- **WC-RF-59 (SUPERSEDED by WC-RF-65 and WC-RF-77):** below 52rem the `.diagram` figure scrolls horizontally (`overflow-x: auto`, img `min-width: 44rem`), `tabindex="0"` and `aria-label` on the figure; desktop unchanged.
- **WC-RF-60 (icon height by label lines SUPERSEDED by WC-RF-75: fixed icon size):** `generate.py`: icon nodes get height by label lines so labels do not overlap icons; palette constants equal the CSS tokens (`--text`, `--muted`, `--line`, `--surface`); `requirements.txt` pinned to the installed versions.
- **WC-RF-61 (amends WC-RF-56):** `alt` stays the full `diagramAlt`; the sr-only `figcaption` is a short title ("Diagrama: <title>" / "Diagram: <title>", `ui.diagram`) to avoid double reading.
- **WC-RF-62 (`grid-template-rows` SUPERSEDED by WC-RF-64; `inImage` by WC-RF-73):** Salonware card: `.sol.shots { grid-template-rows: repeat(5, auto) 1fr }`. `TechIcons`: `svg { pointer-events: none }` so the `li` tooltip shows. `inImage.facturacion` drops Keycloak (its icon now shows in the row) and adds Spring Boot.
- **WC-CA-39:** `facturacion.{es,en}.png` show Angular -> Spring Boot -> PostgreSQL and Factuware -> SRI only; no Keycloak; no label overlaps an icon; at 375px the diagram scrolls horizontally and is focusable; figcaption is the short title; `npm run diagrams` and `npm run build` pass.
- **WC-RF-63 (SUPERSEDED by WC-RF-65):** each diagram `img` displays at its 1x size: `max-width: min(100%, <w>px)` with `<w>` = ImageMetadata width x 96 / `DIAGRAM_DPI` (200, equal to `generate.py` GRAPH dpi), centered. Below 52rem: `width: min(44rem, <w>px)` (scroll only when wider than the figure). **WC-CA-40 (SUPERSEDED by WC-CA-41, WC-RF-65):** `facturacion` icons are not larger than ~1x (card-width stretch gone); `npm run build` passes.

## Amendment 5 (compact layout)

Authorized by the user ("mejora los grids, quita los espacios en blanco, los diagramas más pequeños", 2026-12-14).

- **WC-RF-64:** all solution cards use one grid from 64rem: `minmax(0, 1fr) minmax(0, 1.15fr)`; left = title, summary, status, icons, details; right = visual (diagram or Salonware strip), `align-self: center`. Below 64rem: one column, visual after status. `.full`/`.shots` special cases and `repeat(5, auto) 1fr` rows are removed (supersede WC-RF-62 rows, WC-RF-63 1x sizing). _(Amended 2026-12-24 by `ui-ux-improvements` RF-06, RF-09: visible cue and equal media box)_ _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **WC-RF-65 (`min-width` amended by WC-RF-75):** diagram `img`: `width: 100%; max-height: 16rem; object-fit: contain`; below 64rem `min-width: 30rem` with horizontal scroll (WC-RF-59 amended). _(Amended 2026-12-24 by `ui-ux-improvements` RF-09: shared aspect ratio replaces `max-height: 16rem`)_
- **WC-RF-66 (fontsize/width SUPERSEDED by WC-RF-75):** `generate.py`: smaller nodes (width 0.8in, fontsize 10), `pad` 0.15, `nodesep` 0.35, `ranksep` 0.5, cluster fontsize 10; PostgreSQL label on 3 lines.
- **WC-RF-67:** Salonware shots 180px wide (densities 1,2). Rhythm: card padding 1.25rem, card gap 1rem, inner margins .25-.5rem.
- **WC-CA-41:** diagrams <= ~1750x1000 px; at 1920px no empty column beside text; `npm run diagrams` and `npm run build` pass.

## Amendment 6 (merge firma)

Authorized by the user (2026-12-14): merge "Firma electrónica de documentos" into "Sistemas de facturación electrónica".

- **WC-RF-68:** solution `firma` is removed from `profile.ts` / `profile.en.ts`. `facturacion` becomes "Facturación y firma electrónica" / "Electronic invoicing and signing": one `summary` (<= 20 words), one `status` (the facturación one, tests against SRI test environment); `built` = facturación bullets + firma bullets + bullet "Firmaware: Android y escritorio; iOS en preparación." / "Firmaware: Android and desktop; iOS in progress."; `stack` = union without duplicates (Spring Boot, PostgreSQL, Angular, Kotlin Multiplatform, Keycloak, Compose, Flutter, PKI; SUPERSEDED by WC-RF-72); `diagramAlt` updated. No new claims (`docs/evidence.md` rows renamed only).
- **WC-RF-69:** `generate.py`: `firma()` removed; `facturacion()`: Panel Angular -> Spring Boot -> PostgreSQL (esquema por módulo); Factuware -> box "Firma XAdES-BES (PKCS#12)" -> SRI (dashed). `src/assets/diagrams/firma.{es,en}.png` deleted. `Solutions.astro` has no `firma` key (`inImage` unchanged: `facturacion`, `arquitectura`).
- **WC-CA-42:** no `id: 'firma'` or `firma.*.png` left in `src`; 4 solution cards; `npm run diagrams` and `npm run build` pass.
- **WC-RF-70 (Amendment 6, SRI logo):** `src/assets/icons/sri.svg` is the official logo downloaded unmodified from `https://srienlinea.sri.gob.ec/recursos-sri-en-linea/imagenes/logo/sri-en-linea.svg` (white "SRi" + red mark + "en línea", for dark backgrounds; only an XML comment with source and nominative-use note added). `generate.py` renders it without the `fill` tint (`svg_icon(..., tint=False)`) as a wide `Custom` node (1.5 x 0.4 in, no label; the meaning stays in `diagramAlt`).
- **WC-CA-43:** `facturacion.{es,en}.png` show the SRI logo (white + red, not squashed, no extra label) at the end of the dashed edge; `npm run diagrams` and `npm run build` pass.

## Amendment 6b (edges to SRI)

Authorized by the user (2026-12-14).

- **WC-RF-71:** `facturacion` diagram: new solid edge Spring Boot -> SRI, label "emisión de comprobantes" / "issuing receipts" (evidence: facturación status, emission is against the SRI test environment, `docs/evidence.md`). The "Firma XAdES-BES (PKCS#12)" box is removed; Factuware -> SRI directly, dashed, label "firma XAdES-BES" / "XAdES-BES signing". SRI logo sits right; both edges converge on it without crossing nodes. `diagramAlt` es/en updated. Supersedes the box in WC-RF-69.
- **WC-CA-44:** `facturacion.{es,en}.png` show both edges ending at the SRI logo, no PKCS#12 box; `npm run diagrams` and `npm run build` pass.

## Amendment 6c (facturacion stack icons)

Authorized by the user (2026-12-14).

- **WC-RF-72 (`inImage` part SUPERSEDED by WC-RF-73):** `facturacion.stack` = Spring Boot, PostgreSQL, Angular, Kotlin, Keycloak, PKI. 'Flutter' removed (narrows claims, no new ones); 'Compose' and 'Kotlin Multiplatform' merge into 'Kotlin' (one Kotlin icon, `src/lib/icons.ts`). `Solutions.astro` `inImage.facturacion` = Angular, Spring Boot, PostgreSQL: Kotlin is not filtered, so its icon shows in the row. `profile.en.ts` derives the stack. Prose bullets unchanged.
- **WC-CA-45:** the facturacion card row shows the Kotlin icon once and no Flutter/Compose; `npm run build` passes.

## Amendment 6c-bis (no icon dedup)

Authorized by the orchestrator (2026-12-14): Angular and PostgreSQL were missing from the facturacion icon row.

- **WC-RF-73 (supersedes WC-RF-44, the `inImage` part of WC-RF-62 and WC-RF-72):** no diagram-based dedup. Every solution card shows its full `stack` as icons; `inImage` and the filtering are removed from `Solutions.astro`.
- **WC-CA-46:** the facturacion row shows Spring Boot, PostgreSQL, Angular, Kotlin, Keycloak, PKI; `arquitectura` shows its full `stack`; `npm run build` passes.

## Amendment 7 (final review)

Authorized by the orchestrator (2026-12-14) after the final review. Evidence: `deploy/README.md:3` (blue/green is local, Linux, systemd behind nginx, no Docker); `devops-templates/README.md:20,55` (GitHub Actions builds a jar and a Docker image).

- **WC-RF-74 (supersedes WC-RF-57):** `arquitectura` diagram, direction LR, three clusters side by side. "Sistema": gateway -> "Servicios Spring Boot" (A -> B -> C stacked in one column, edges "gRPC") -> "Seguridad centralizada". "Despliegue": nginx -> plain boxes "blue" and "green" (systemd, stated in `diagramAlt`, not drawn), dashed edge green -> blue labeled "rollback" (label on the dashed edge). "CI/CD", not connected to Despliegue: GitHub Actions -> "jar + imagen Docker" / "jar + Docker image". No Docker icon. Invisible edges only place the clusters side by side. `diagramAlt` es/en updated. `docs/evidence.md` diagrams row rewritten.
- **WC-RF-75 (supersedes WC-RF-66 sizes, WC-RF-60 icon height; amends WC-RF-65):** every label renders >= 10 px at the displayed size (column ~600 px, `max-height` 16rem). `generate.py`: `FS` 15 pt for nodes, clusters and edges, dpi 200 (1 pt = 2.78 px); icons pasted at a fixed 0.5 in on a transparent canvas with room for the label lines, so icon size does not depend on label lines. Below 64rem the `img` keeps `min-width: 37.5rem` (was 30rem) so labels stay >= 10 px, and the box scrolls. Rendered px = 15 x 200/72 x min(600/W, 256/H).
- **WC-RF-76 (amends WC-RF-06):** `src/assets/icons/grpc.svg` is the gRPC symbol (two diamonds and a double arrow): CNCF/gRPC project artwork, Apache-2.0, symbol only (no "gRPC" letters), monochrome, tight viewBox. Provenance line in `docs/evidence.md` "Procedencia de activos".
- **WC-RF-77 (supersedes WC-RF-59):** `Solutions.astro`: the diagram sits in `.scroll` (a `div`) that gets `tabindex="0"`, `role="region"` and `aria-label` (`ui.diagramScroll`) only while it overflows (small script, `ResizeObserver`); the `figure` has neither; the `figcaption` names it. `generate.py`: dead `TEXTS` keys (`doc`, `cert`, `cms`, `ts`, `pdf`) and the `tint` branch removed. `facturacion.summary` (es/en, <= 20 words): "Emite comprobantes electrónicos (por ejemplo, SRI Ecuador), controla ventas, inventario y cobros, y firma PDF con certificados reconocidos." and EN equivalent (SRI only as example). Facturación `diagramAlt` says the SRI emission is "(en pruebas)" / "(in testing)". `evidence.md` stack row drops the «También he usado» wording. `profile.en.ts` `diagramAlt` indentation fixed. `.oss` grid: `minmax(min(18rem, 100%), 1fr)`.
- **WC-RF-78:** superseded markers added in this SPEC, in `plain-language/SPEC.md` and in `sticky-header/SPEC.md` (docs only).
- **WC-CA-47 · WC-RF-74:** `arquitectura.{es,en}.png` show the 3 clusters side by side, blue/green as plain boxes, "rollback" label on the dashed edge, CI/CD unconnected, no Docker icon; `diagramAlt` matches.
- **WC-CA-48 · WC-RF-75:** at 600 px wide, node, cluster and edge labels are >= 10 px (arquitectura es 10.3, en 10.2; facturacion es 16.1, en 17.3); PostgreSQL and GitHub Actions labels do not touch their icons.
- **WC-CA-49 · WC-RF-76:** `evidence.md` has the gRPC provenance line; `Stack`/`TechIcons` still render the gRPC icon (WC-CA-7).
- **WC-CA-50 · WC-RF-77:** the diagram `figure` has no `tabindex`/`aria-label`; the `.scroll` box has them only while it overflows; `npm run diagrams` and `npm run build` pass.

## Amendment 8 (details modal)

Authorized by the user (2026-12-14). Replaces the "Ver detalles" `<details>` on the 3 solution cards and the 4 AI items.

- **WC-RF-79:** whole card clickable, no visible "Ver detalles" button. The card title (`h3`/`h4`) holds a `<button type="button" aria-haspopup="dialog" aria-controls>` (accessible name = title) whose `::after` stretches over the card (`position: relative`). Diagram scroll box (only while it overflows) and screenshots strip sit above it (`z-index: 1`). Card hover / `:has(button:focus-visible)`: border `--primary`, `translateY(-2px)`, shadow, focus ring; decorative `↗` (aria-hidden) top-right. _(Amended 2026-12-24 by `ui-ux-improvements` RF-06: visible "Ver detalle" text added; `↗` no longer the only cue)_
- **WC-RF-80:** one `<dialog>` per item (`DetailDialog.astro`), opened with `showModal()`: title (h2), status, extra visual (diagram large, or Salonware screenshots), former `built`/`points` bullets, visible close button (`ui.close`: Cerrar / Close). Esc, backdrop click (`event.target === dialog`) and `closedby="any"` close it; native focus return. One delegated `<script>` (Astro processed). `ui.details` removed; no `<details>`/summary CSS. _(Amended 2026-12-24 by `ui-ux-improvements` RF-02, RF-08, RF-17: closing CTA, heading order, grouped bullets)_
- **WC-RF-81:** CSS-only animation (`@starting-style`, `transition-behavior: allow-discrete` on `display`/`overlay`); `::backdrop` fade + blur + dim; `prefers-reduced-motion` -> no transition/transform; `prefers-reduced-transparency` -> solid backdrop; `html:has(dialog[open]) { overflow: hidden }`. Dialog: width <= 48rem, body max-height 85dvh scrolls, padding 1.5rem, `--surface`, `--line`, `--radius`; < 40rem near full-screen.
- **WC-CA-51 · WC-RF-79..81:** built HTML has 0 `<details>` and 7 `<dialog>` (es and en); `npm run build` passes.

## Amendment 9 (arquitectura layout; extends Amendment 7)

Authorized by the user (2026-12-14) after a browser check: A/B/C stacked vertically made "Sistema" tall, "Despliegue" and "CI/CD" sat small bottom-right, lots of empty space, text tiny in card and modal. Content unchanged (evidence: `deploy/README.md:3`, `devops-templates/README.md:20,55`).

- **WC-RF-82 (supersedes the layout of WC-RF-74; content unchanged):** `arquitectura` is two wide rows, overall aspect ~2.5:1. Row 1: cluster "Sistema"/"System": gateway -> cluster "Servicios Spring Boot" with A -> B -> C horizontal (edges "gRPC", labels above the line) -> "Seguridad centralizada". Row 2, side by side and left-aligned: "Despliegue" (nginx -> blue / green, dashed green -> blue "rollback") and "CI/CD" (GitHub Actions -> "jar + imagen Docker"). `generate.py` renders three Graphviz blocks (Graphviz cannot put clusters under clusters in LR) and `compose()` crops, left/top-aligns and stacks them; `ranksep` per block makes row 2 about as wide as row 1. `same_rank` stays only for blue/green. `diagramAlt` es/en unchanged (wording still matches).
- **WC-CA-52 · WC-RF-82:** `arquitectura.{es,en}.png` are ~1988x807 / ~1982x807 (aspect 2.46); in the card (600 px column, `max-height` 16rem) node, cluster and edge labels render >= 10 px (12.6 px) and in the modal (720 px) 15.1 px; `npm run diagrams` and `npm run build` pass.

## Amendment 10 (tech rows icons only)

Authorized by the user (2026-12-14): work-card tech rows show icons only, no text chips.

- **WC-RF-83:** `src/lib/icons.ts` maps Go->go, Ollama->ollama, Claude and 'Claude Code'->claude, MCP->modelcontextprotocol, Inertia->inertia, nginx->nginx, 'Spring Cloud'->spring. The six marks are Simple Icons 16.41.0 (CC0) in `src/assets/icons/`; provenance in `docs/evidence.md`.
- **WC-RF-84:** non-brand concepts removed from card `stack` in `profile.ts` (EN derives): PKI (facturacion), SSE (IA en app), SDD (method card). 'Java MCP SDK' renamed 'Java'. Narrowing only, no new claims; evidence rows describe the claims in prose and are unchanged.
- **WC-RF-85:** `TechIcons.astro` keeps the text-chip fallback, but no work card reaches it.
- **WC-CA-53 · WC-RF-83..85:** `#trabajo` in `dist/index.html` and `dist/en/index.html` has 0 chip `<li>`; `npm run build` passes.

## Amendment 11 (tech icons in brand color, larger)

Authorized by the user (2026-12-15). Scope: `TechIcons.astro` and `src/lib/icons.ts`; Stack marquee and Hero moons unchanged.

- **WC-RF-86:** `icons.ts` exports `color(name)`: brand hex from Simple Icons 16.41.0 (gRPC `#00B0AC` CNCF color artwork; AWS `#FF9900`); provenance in `docs/evidence.md`.
- **WC-RF-87:** each icon needs >= 3:1 against `--surface` (`#131b2e`). Black marks (Java, Ollama, MCP, Rust, Kafka, Angular, TeamCity) use `var(--text)`; Keycloak, Gradle, Flutter lighten with `color-mix(in srgb, <hex> 85/71/88%, white)`. Others keep the exact brand hex.
- **WC-RF-88:** icons 20 px high (gRPC wide mark 42x20), gap `.625rem`; `title` tooltip and sr-only names kept; `forced-colors: active` -> `CanvasText`.
- **WC-CA-54 · WC-RF-86..88:** built `#trabajo` icons carry inline brand color; `npm run build` passes.


## Amendment 12 (metric per solution)

- 2026-12-24, owner: optional `metric` per solution (value + label), shown in card and dialog; facturacion and arquitectura have one, saas none; saas status = En desarrollo.
- Supersedes the fixed card contents of WC-RF-01 / WC-RF-64 (title, summary, status, icons, visual): the card now also shows `metric` between summary and status when present; the dialog shows it under the title.
