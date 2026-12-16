# PLAN: Sticky liquid-glass header

**Reference SPEC:** `docs/features/sticky-header/SPEC.md`
**Reviewed spec version:** Approved, 2026-12-14 (uncommitted)
**Status:** Approved

## Verified technical context

| File | Responsibility |
| --- | --- |
| `src/components/Header.astro` | markup + scoped layout of the bar and mobile popover `#site-menu` |
| `src/styles/global.css` | tokens, `html`, `body > header` view-transition rule |
| `src/components/Home.astro` | renders `<Header />` as direct child of `<body>` before `<main>` (sticky works) |

## Proposed solution

- Tokens in `:root`: `--header-h: 4.5rem`, `--glass`, `--glass-blur`, `--glass-line` (derived from `--bg`/`--line`). Fallbacks only override these tokens, so bar and popover change together.
- `body > header` (global): sticky, z-index, glass, border, inset highlight. Markup becomes `<header><div class="wrap">` so the bar is full-bleed and content aligns (CA-1).
- `.wrap` in Header (scoped): flex row with `height: var(--header-h)` so the height is a known value shared with `html { scroll-padding-top }` (CA-3) and the popover `inset-block-start: calc(var(--header-h) + .25rem)` (CA-5).
- `@supports not (backdrop-filter: blur(1px))` and `@media (prefers-reduced-transparency: reduce)` set `--glass` to `--bg` 96% (CA-4).
- Desktop (>= 64rem): popover list is inline, so its glass/blur is removed there.

## Validation strategy

| Criterion | Method |
| --- | --- |
| CA-1..CA-5 | CSS review + manual browser check |
| CA-6 | palette.md ratios; no script added |
| CA-7 | `npm run build` |

**Environment limitations:** no browser run by the implementer; visual check pending.

## Implementation order

1. Tokens + global rules. 2. Header markup/scoped CSS. 3. Build.

## Risks and pending decisions

- **Risk:** content brighter than `--bg` under 65% glass lowers contrast slightly; `--muted` has 7.19 margin. `@supports not` also hits Safari versions with only `-webkit-backdrop-filter` (they get near-solid, acceptable).
- **Pending decisions:** None.

## Amendment 1 (review)

- `.skip { z-index: 20 }` (header is 10).
- Header links and `.lang`: `color: var(--text)`, hover `var(--primary)`; glass stays 65%. CA-6 rationale: worst case over light screenshots.
- Lightning CSS drops `-webkit-backdrop-filter`; accepted, Safari < 18 uses the `@supports not` near-solid fallback. Prefix kept in source. No astro.config change.
- `scroll-padding-top: calc(var(--header-h) + 1px)`.

## Amendment 2 (2026-12-14)

Files: `src/styles/global.css` (tokens `--bar-top`, `--bar-gap`; header carrier + `.wrap` bar via custom props `--bar-*`; `scripting: none`; transition under `no-preference`; divider removal), `src/layouts/Base.astro` (`.top-sentinel`), `src/components/Header.astro` (observer script; popover inset), `Engage.astro`, `Solutions.astro` (borders). Header is `pointer-events: none`, `.wrap` is `auto`, so the transparent carrier does not block the page. Checks: `npm run build`, `graphify update .`.

## Amendment 3 (2026-12-14)

Files: `src/styles/global.css` (glass tokens, `--bar-shadow` replaces `--bar-hl`, view-transition-name on `.wrap`), `src/components/Header.astro` (spy observer in existing script, `a[aria-current]` style, popover `box-shadow`), `src/components/Solutions.astro` (`.oss li` border). Checks: `npm run build`, `graphify update .`.

## Amendment 3.1 (review + visual)

Files: `src/layouts/Base.astro` (`.bottom-sentinel`), `src/styles/global.css` (`.bottom-sentinel`, top-state `--bar-pad`), `src/components/Header.astro` (observer callbacks, bottom sentinel), `src/components/Hero.astro` (min-height), `docs/evidence.md` (stack row title). Checks: `npm run build`, `graphify update .`.


## Amendment 4 (2026-12-14): liquid glass

Implements SPEC Amendment 4 (RF-18..RF-25, CA-19..CA-24).

Files: `src/styles/global.css` (tokens `--glass` with illumination + sheen, `--glass-rim`, `--glass-rim-o`, `--glass-shadow`, `--bar-radius`, `--bar-rim`; `.wrap` `position: relative`, radius var, transition incl. `border-radius` 250ms; shared `::before` rim for `.wrap` and `#site-menu`; fallbacks incl. `prefers-contrast: more`), `src/components/Header.astro` (link padding + transparent border, active capsule replaces underline, popover radius 18px, desktop gap/padding). `--glass-line` is transparent by default (rim replaces border) and visible only under `prefers-contrast: more`. Checks: `npm run build`, `graphify update .`.

References: Apple "Adopting Liquid Glass" (developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass); CSS-Tricks "Getting Clarity on Apple's Liquid Glass"; kube.io "Liquid Glass in the Browser" (refraction Chrome-only, excluded by decision).

## Amendment 4.1 (review)

Implements SPEC Amendment 4.1.

Files: `src/components/Header.astro` (one `#site-menu a` rule: padding `.5rem .875rem`, active text `--text`, cyan capsule border + inner glow, hover `rgb(255 255 255 / .05)`, `ul a` rules removed), `src/styles/global.css` (`--bar-radius: calc(var(--header-h) / 2)` in scrolled and `scripting: none` states, `:root` `--bar-radius` removed, `--glass-line: var(--line)` in the `@supports not` and `prefers-reduced-transparency` fallbacks), `src/components/Solutions.astro` (unused class `rest` removed, indent fixed). Checks: `npm run build`, `graphify update .`.

## Amendment 4.2 (see-through)

Implements SPEC Amendment 4.2.

Files: `src/styles/global.css` tokens `--glass`, `--glass-blur`, `--glass-rim`, `--glass-shadow` (values in SPEC 4.2). Checks: `npm run build`, `graphify update .`.

Contrast (WCAG 2.x, text `#e6eaf2`; layers composited top-down: radial .06, linear .07 (top edge, worst), tint `#0b1020` 35%, over backdrop):
- Worst case backdrop `#fff` -> brightness .45 -> rgb(115) -> composite rgb(101,102,107): **4.75:1** (passes 4.5; brightness .40 -> 5.30, .35 -> 5.92 if needed).
- Over `--bg` (`#0b1020`, darker after brightness): computed without the brightness dimming (conservative, real value higher): **11.2:1**.
- Assumes blur/saturate leave white at white (saturate of neutral gray is identity).
- Active capsule (`rgb(255 255 255 / .06)` over the glass, text `--text`): desktop ~5.2:1; mobile popover first item ~4.54:1 worst case over white (>= 4.5:1; .08 left too little margin).

## Amendment 5 (glass moons)

Implements SPEC Amendment 5. Files: `src/styles/global.css` (tokens `--glass-blur-sm`, `--moon-*`, `brightness(.40)`, fallback overrides), `src/components/Hero.astro` (`.moons li`, `.moons li::before` rim). Contrast: brightness .40 over white -> 5.30:1 (see 4.2). Checks: `npm run build`, `graphify update .`.

## Amendment 6 (bot moon)

Implements SPEC Amendment 6 (RF-27, CA-30). Files: `src/assets/icons/bot.svg` (new), `src/components/Hero.astro` (moons list + comment), `src/i18n/ui.ts` (`moonBot` es/en), `docs/evidence.md` (row). Checks: `npm run build`, `graphify update .`.

## Amendment 7 (PHP moon)

Implements SPEC Amendment 7 (RF-28, CA-31). Files: `src/components/Hero.astro` (`['php', 'PHP']` before `bot`), `docs/evidence.md` (note on row 45). Checks: `npm run build`, `graphify update .`.

Mobile moon size (CA-32): `src/components/Hero.astro` media block `(max-width: 63.99rem)`: `.moons li` 1.5rem / margin -.75rem, svg 14px. Math: worst pair dy 1.360rem vs scaled limit 1.597rem, clears by ~0.085rem; desktop 18rem: dy ~2.45rem vs scaled 2.125rem, OK.

## Amendment 8 (Laravel moon)

Implements SPEC Amendment 8 (RF-29, CA-33). Files: `src/assets/icons/laravel.svg` (new), `src/components/Hero.astro` (moons list; mobile `.planet --size: 11rem`), `src/components/Stack.astro` (icon map), `src/data/profile.ts` (Backend + Laravel; EN derives from it), `docs/evidence.md` (row). Checks: `npm run build`, `graphify update .`.
