# SPEC: Sticky liquid-glass header

**Status:** Approved

## What we are building and for whom

A header that stays visible while scrolling, with a translucent blurred ("liquid glass") look, so visitors can always reach the section links and the language switch.

## Current situation

The header scrolls away with the page. Mobile menu is a popover opened by a button. `body > header` has a view-transition name that must keep working.

## In scope

- **RF-01:** Header fixed to the top while scrolling, full width, content aligned with the page column.
- **RF-02:** Glass look using existing color tokens only.
- **RF-03:** Section anchors do not land under the header.
- **RF-04:** Fallback when blur or transparency is unavailable or unwanted.
- **RF-05:** Mobile menu panel uses the same glass and opens just under the header.

## Out of scope

- New JavaScript, new colors, scroll-state effects (shrink, hide on scroll), light theme.

## Request constraints

- (SUPERSEDED by Amendments 3 and 3.1: `Base.astro` sentinels were added, and Amendments 5-8 touch moons in other files; no longer a limit.) Only `src/components/Header.astro`, `src/components/Hero.astro` and `src/styles/global.css`. Keep `body > header { view-transition-name: site-header }`.
- Nav text contrast >= 4.5:1 (`--muted` 7.19 on `--bg`, docs/design/palette.md).

## Acceptance criteria

- **CA-1 · RF-01 (SUPERSEDED by RF-06, Amendment 3: floating bar when scrolled):** Given any scroll position, then the header sticks at `top: 0` above content, full-bleed, inner content aligned with `.wrap`.
- **CA-2 · RF-02 (SUPERSEDED by RF-11, Amendment 3, then RF-19..RF-21, Amendments 4/4.2):** Then background is `--bg` 65% transparent, blur 16px + saturate 160% (with `-webkit-` prefix), faint top highlight (white ~6%), softened bottom border.
- **CA-3 · RF-03:** When a nav link is followed, then the target title is not hidden (`scroll-padding-top` = header height).
- **CA-4 · RF-04:** Given no `backdrop-filter` support or `prefers-reduced-transparency: reduce`, then the background is near-solid.
- **CA-5 · RF-05:** When the mobile menu opens, then it has the glass look and sits just below the bar.
- **CA-6 · RF-02 ("no new JS" SUPERSEDED by RF-07, Amendment 3):** Nav text contrast >= 4.5:1; no new JS.
- **CA-7:** `npm run build` passes.

## How the behavior is verified

| Criterion | Check |
| --- | --- |
| CA-1..CA-5 | Code review of CSS; manual in browser (scroll, anchors, mobile menu, forced reduced transparency) |
| CA-6 | Contrast from palette.md; no `<script>` added |
| CA-7 | `npm run build` |

## Pending decisions

None.

## Amendment 1 (review)

- **CA-2 (amended):** Lightning CSS drops `-webkit-backdrop-filter` in the build. Accepted: Safari < 18 gets the near-solid fallback (`@supports not`). The prefix stays in source (harmless). No `astro.config` change.
- **CA-3 (amended):** `scroll-padding-top` = `--header-h` + 1px (bar border).
- **CA-6 (amended):** Header nav links and the language link use `--text` (hover `--primary`), not `--muted`. Rationale: glass stays at 65%; worst case is light screenshots under the bar, so the highest-contrast text token is used. Mobile popover links use the same colors.
- **Skip link:** `.skip` gets `z-index: 20` so it paints above the sticky header (z-index 10) when focused.

## Amendment 2 (2026-12-14, user-approved)

- **RF-06 Transparent at top, floating when scrolled:** at scroll 0 the header has no background, border, blur or shadow. After ~8px of scroll `header[data-scrolled]` is set and the inner `.wrap` becomes a floating bar: width = page content width, `top` margin `--bar-top` (.75rem), radius 14px, current glass (65% `--bg`, blur 16px saturate 160%, top highlight, `--line` border). Mobile: side margin `--bar-gap` (.625rem; 1.25rem from 40rem). Transition ~200ms, none under `prefers-reduced-motion`. Supersedes CA-1 "full width". Kept: sticky, `.skip` above, nav `--text` colors, fallbacks, `view-transition-name`, popover opens below the bar (inset includes `--bar-top`).
- **RF-07 Detection:** IntersectionObserver on `.top-sentinel` (8px, absolute at top of body, `Base.astro`) toggles `data-scrolled`; no scroll listener. Supersedes CA-6 "no new JS" (tiny script allowed). `@media (scripting: none)` forces the floating state.
- **RF-08 Scroll padding:** `scroll-padding-top` = `--header-h` + `--bar-top` + 1px.
- **RF-09 No section dividers:** remove `.section` border-top, `.site-footer` border-top, `.offer div` (Engage) and `.ai > li` (Solutions) top borders. Card borders and vertical spacing (padding) stay. `.oss li` (open-source list) top line is not listed and stays. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_

## Amendment 3 (2026-12-14, user-approved)

- **RF-10 Blur fix (bug):** `view-transition-name` moved from `body > header` to `body > header .wrap` (the bar). A named element is a backdrop root, so on the header it clipped the bar's `backdrop-filter` to the header. No ancestor of the bar has filter, opacity < 1, will-change, mask or view-transition-name.
- **RF-11 (SUPERSEDED by RF-19..RF-21, Amendments 4/4.1/4.2) Liquid glass (scrolled only; top stays transparent):** tokens `--glass` (white sheen gradient .10 -> .03 over `--bg` 75%), `--glass-blur` (`blur(20px) saturate(180%)`), `--glass-line` (`rgb(255 255 255 / .12)`), `--glass-shadow` (specular top edge .22, inner glow .04, lift `0 8px 32px rgb(0 0 0 / .35)`). Popover menu uses the same tokens. Fallbacks unchanged (`@supports not`, `prefers-reduced-transparency` -> `--glass` near-solid). Gradient rim (::before + mask-composite) skipped (optional).
- **RF-12:** `.oss li` top line removed (extends RF-09).
- **RF-13 (bottom-of-page and callback logic SUPERSEDED by RF-14, RF-16, Amendment 3.1) Active section:** IntersectionObserver (`rootMargin: -45% 0px -50% 0px`) on `#trabajar #trabajo #stack #contacto` sets `aria-current="location"` on the matching nav link (desktop and popover share the list), removes it from others; none in the hero. Style: `--primary` + 2px underline. No scroll listener. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **CA-8 · RF-10:** scrolled bar shows blurred content behind it. **CA-9 · RF-11:** glass values as above. **CA-10 · RF-13:** one link at a time has `aria-current`, none at top. **CA-11 · RF-12:** no `.oss li` top border.

## Amendment 3.1 (review + visual)

- **RF-14 Bottom active section:** `.bottom-sentinel` (1px, end of `<body>`, `Base.astro`) observed by the Header script; when visible, the last section (`#contacto`) is active. Center-band logic otherwise unchanged. With several sections in the band, the first in DOM order wins.
- **RF-15 Mobile top alignment:** top-state `--bar-pad: calc(1.25rem - var(--bar-gap))` (.625rem below 40rem, 0 from 40rem), so header content aligns with `.wrap`/hero.
- **RF-16 Observer callbacks:** scrolled state uses the latest entry (`es[es.length - 1]`); active section is computed from the set of intersecting sections, not entry order.
- **RF-17:** Hero desktop `min-height: calc(100svh - var(--header-h) - var(--bar-top))`. _(Amended 2026-12-24 by `ui-ux-improvements` RF-12: Hero desktop `min-height` changed)_ _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **Accepted limitation:** in a browser without `scripting` media query support, if the script fails the bar stays transparent when scrolled.
- **CA-12 · RF-06:** at scroll 0 header has no bg/border/blur/shadow; after ~8px the floating bar appears. **CA-13 · RF-07:** `data-scrolled` toggles via the sentinel observer, no scroll listener; `scripting: none` shows the floating bar. **CA-14 · RF-08:** anchor targets are not hidden under the bar. **CA-15 · RF-09:** no `.section`/footer/offer/ai top borders. **CA-16 · RF-14:** at page bottom `Contacto` has `aria-current`. **CA-17 · RF-15:** at 375px, brand left edge equals hero left edge at scroll 0. **CA-18 · RF-16/17:** build passes; hero fills viewport on desktop.

| Criterion | Check |
| --- | --- |
| CA-12..CA-15 | Browser: scroll 0 vs 8px+, anchors, `scripting: none` emulation, computed borders |
| CA-16 | Browser: scroll to end, `aria-current` on `#contacto` |
| CA-17 | Browser at 375px: compare left offsets |
| CA-18 | `npm run build`; browser at desktop |


## Amendment 4 (2026-12-14, user-approved): liquid glass

Scrolled state only; at scroll 0 the header stays fully transparent. Tokens in `src/styles/global.css`, inner styles in `src/components/Header.astro`.

- **RF-18 Capsule:** scrolled bar `border-radius: 999px`; transition from the transparent bar (radius 14px, background, shadow) ~250ms, none under `prefers-reduced-motion`.
- **RF-19 Material "regular":** tint ~75% `--bg` + subtle top-down white sheen; `backdrop-filter: blur(20px) saturate(180%)` (+ `-webkit-`).
- **RF-20 Highlight:** gradient rim via `::before` (`inset: 0`, `border-radius: inherit`, `padding: 1px`, `linear-gradient(135deg, rgb(255 255 255 / .35), rgb(255 255 255 / .06) 40%, rgb(255 255 255 / .04) 60%, rgb(255 255 255 / .18))`, mask `linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)` + `-webkit-mask-composite: xor`, `pointer-events: none`) and specular top edge `inset 0 1px 0 rgb(255 255 255 / .22)`. Plain border removed (transparent) while the rim is present. Supersedes the "rim skipped" note of RF-11.
- **RF-21 Illumination:** `radial-gradient(120% 80% at 30% 0%, rgb(255 255 255 / .08), transparent 60%)` layered in `--glass`.
- **RF-22 Shadow:** `0 10px 30px rgb(0 0 0 / .35), 0 1px 2px rgb(0 0 0 / .25)`.
- **RF-23 Active nav (amended 4.1):** the `aria-current` link gets a glass capsule (padding `.5rem .875rem` for every link, radius 999px, `rgb(255 255 255 / .06)`, cyan border and inner glow, see 4.1); text is `--text`; replaces the underline. All links share padding and a transparent 1px border (no shift). Works in the transparent top state and in the mobile popover. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **RF-24 Popover:** same glass, radius 18px, rim + shadow (rim hidden on desktop where the list is inline).
- **RF-25 Fallbacks:** `@supports not (backdrop-filter)` and `prefers-reduced-transparency: reduce` -> near-solid, rim and sheen off; `prefers-contrast: more` -> solid `--bg`, no blur, visible border (`.7` white). Nav text contrast >= 4.5:1 (amended 4.1: near-solid fallbacks keep `--glass-line: var(--line)`).
- **Excluded by decision:** refraction (SVG `backdrop-filter` displacement map), Chrome-only.
- **CA-19 · RF-18:** scrolled bar is a capsule; animates ~250ms; none with reduced motion. **CA-20 · RF-19/21/22:** values as above. **CA-21 · RF-20:** rim ring visible, no plain border. **CA-22 · RF-23:** active link has glass capsule, no underline, no layout shift, also at top and in popover. **CA-23 · RF-24/25:** popover glass; fallbacks apply. **CA-24:** `npm run build` passes.

Verification: CA-19..CA-23 CSS review + browser (scroll, forced `prefers-reduced-transparency` / `prefers-contrast: more`); CA-24 build.

## Amendment 4.1 (review)

Fixes from review of Amendment 4. Orchestrator decision on contrast.

- **RF-23 (amended) Active nav:** link text is `var(--text)` (not `--primary`); the accent moves to the capsule: border `color-mix(in srgb, var(--primary) 45%, transparent)` and inner glow `inset 0 1px 0 color-mix(in srgb, var(--primary) 35%, transparent)`; capsule background `rgb(255 255 255 / .06)` (amended from .08 for popover contrast margin). Hover (not current): text `--text`, capsule background `rgb(255 255 255 / .05)`, no cyan text. Desktop and popover. All links use one padding value `.5rem .875rem` from a single rule (desktop and popover).
- **RF-25 (amended) Contrast:** cyan text on the glass failed 4.5:1 in the worst case over Salonware screenshots; `--text` on the same worst case ~5:1 (>= 4.5:1). Near-solid fallbacks (`@supports not (backdrop-filter)`, `prefers-reduced-transparency`) set `--glass-line: var(--line)` so the bar keeps an edge (rim is off there).
- **RF-18 (amended) Radius:** scrolled `--bar-radius: calc(var(--header-h) / 2)` instead of 999px, so the 14px -> pill transition animates (999px is not interpolable to a visible radius). The unused `:root` `--bar-radius` is removed.
- **CA-22/CA-23 (amended):** active link text is `--text` with cyan capsule border; hover has no cyan text; padding identical for all links; fallbacks show an edge.

### References

- Apple, "Adopting Liquid Glass": https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass
- CSS-Tricks, "Getting Clarity on Apple's Liquid Glass"
- kube.io, "Liquid Glass in the Browser" (refraction = Chrome-only SVG `backdrop-filter`; excluded by decision)

## Amendment 4.2 (see-through)

User report: glass still reads as an opaque grey capsule; hero h1 invisible under it (backdrop-filter was applied; the 75% `--bg` tint hid the backdrop). Orchestrator decision: contrast comes from the backdrop, not from tint opacity.

- **RF-19/21 (amended) tint:** base tint `color-mix(in srgb, var(--bg) 35%, transparent)`; sheen white `.07` -> `.02`; radial illumination `.06`; `--glass-blur: blur(12px) saturate(180%) brightness(.45)` (+ `-webkit-`, same token).
- **RF-20 (amended) rim:** rim `135deg` white `.45` (top-left) -> `.22` (bottom-right); specular `inset 0 1px 0 rgb(255 255 255 / .28)`.
- **RF-25 (kept):** fallbacks (`@supports not`, `prefers-reduced-transparency`, `prefers-contrast: more`) stay near-solid/solid with `--glass-blur: none` (no brightness trick); top state fully transparent.
- **CA-25:** content (e.g. hero h1) is visible through the scrolled bar. **CA-26:** nav text `--text` >= 4.5:1 over worst-case backdrop white and over `--bg` (see PLAN 4.2). **CA-27:** `npm run build` passes.

## Amendment 5 (glass moons, user-approved)

Hero orbit moons (`.moons li`) use the shared glass material (`--glass` layers, gradient rim, specular inset) with a smaller blur `--glass-blur-sm: blur(8px) saturate(180%)` (no brightness) and shadow `inset 0 1px 0 rgb(255 255 255 / .28), 0 4px 12px rgb(0 0 0 / .35)`. Header glass `brightness(.45)` -> `.40` (worst case over white ~5.3:1). No transform/filter/opacity/will-change on `.moons`; `.planet` uses `animation-fill-mode: backwards` on its entrance (the `rise` keyframes only define `from`), so after the entrance it has no animated transform/opacity and is not a backdrop root (a root would break backdrop-filter and the z-index orbit). Fallbacks (`@supports not (backdrop-filter)`, `prefers-reduced-transparency`): `var(--surface)` + `var(--line)` border, rim off; `prefers-contrast: more`: solid + `.7` white border. Tokens `--moon-bg/-blur/-line/-shadow` in `global.css`.

- **RF-26 Moon glass:** `.moons li` use `--moon-bg/-blur/-line/-shadow` with the gradient rim; fallbacks as above (`@supports not (backdrop-filter)` also sets `--glass-blur: none`). _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **CA-28 · RF-26:** moons render as glass over the planet; fallbacks (`@supports not`, `prefers-reduced-transparency`, `prefers-contrast: more`) apply the solid/`--surface` values. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **CA-29 · RF-26:** icon contrast >= 4.5:1 on the glass; orbit z-order unchanged; no transform/filter/opacity/will-change on `.moons`.

## Amendment 6 (bot moon, user-approved)

Hero gains one more orbiting moon: an AI-agents icon (Google Material Icons `smart_toy`, filled, Apache-2.0, `src/assets/icons/bot.svg`, comment with source/license in the file). It is the last moon; `--n` adapts, glass style, sizes and mobile unchanged. Unlike brand moons, its accessible name is localized (`ui.moonBot`: es "Agentes de IA", en "AI agents") for `title` and sr-only text. No new claim: same evidence as the "Agentes de IA" service (`docs/evidence.md`).

- **RF-27 Bot moon:** `bot` is the last entry of `moons` in `Hero.astro`, filled path rendered with `fill="currentColor"`, name from `ui[lang].moonBot`. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **CA-30 · RF-27:** 9 moons evenly spaced on the orbit; bot moon looks like the others and is named "Agentes de IA" / "AI agents" in es/en; `npm run build` passes. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_

## Amendment 7 (PHP moon, user-approved)

Hero gains a PHP moon (`src/assets/icons/php.svg`, Simple Icons, already in the repo), placed before the bot moon so bot stays last; 10 moons, `--n` adapts, orbit math unchanged. No new claim: PHP is self-declared in the GitHub README (`docs/evidence.md` row 45).

- **RF-28 PHP moon:** `['php', 'PHP']` is the entry right before `bot` in `moons` in `Hero.astro`; name "PHP" (not localized). _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **CA-31 · RF-28:** 10 moons evenly spaced; PHP moon looks like the others; `npm run build` passes. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **CA-32 (mobile moon size):** below 64rem `.moons li` is 1.5rem (was 2rem), margin -.75rem, svg 14px, so 10 moons do not overlap. Math: worst adjacent pair dy 1.360rem; scaled limit 1.597rem (limit = 1.5rem x scale of the pair); 1.5rem clears by ~0.085rem. Desktop (18rem orbit): dy ~2.45rem vs scaled limit 2.125rem, OK. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_

## Amendment 8 (Laravel moon, user-approved)

Author declared Laravel (self-declared, see `docs/evidence.md`; `laravel-rust` in Salonware is a Rust crate, not evidence).

- **RF-29 Laravel moon:** `['laravel', 'Laravel']` right after `['php', 'PHP']` and before `bot` in `moons` in `Hero.astro`; icon `src/assets/icons/laravel.svg` (Simple Icons mark, path written from memory: verify against Simple Icons); name "Laravel" (not localized). Mobile (below 64rem) `.planet` `--size` goes 10rem -> 11rem; moons stay 1.5rem. _(Superseded/Amended 2026-12-24 by `redesign-ficha-tecnica`, see its SPEC, section Supersedes)_
- **CA-33 · RF-29:** 11 moons evenly spaced; no two moons overlap at any phase, scale applied, desktop (18rem, 2.5rem moons) and mobile (11rem, 1.5rem moons); `npm run build` passes. Math (sweep of 3600 phases, min of centre distance minus sum of scaled radii): desktop +0.103rem, mobile 11rem +0.087rem; mobile at 10rem was -0.038rem (overlap), hence 11rem.
