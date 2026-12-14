# Styling and fonts

Sources: https://docs.astro.build/en/guides/styling/ , https://docs.astro.build/en/guides/fonts/ , https://docs.astro.build/en/reference/directives-reference/ , https://docs.astro.build/en/reference/configuration-reference/ , https://docs.astro.build/en/guides/upgrade-to/v6/ , https://docs.astro.build/en/guides/upgrade-to/v7/

## Component styles (guides/styling)
- `<style>` in a component is scoped by default (compiled with `data-astro-cid-*`). Low-specificity selectors like `h1 {}` are fine.
- Scoped styles do NOT reach child components' internals. Wrap the child in an element, or use `:global()`.
- `<style is:global>` = unscoped. Mix: `article :global(h1) { color: blue; }`. Prefer scoped; global only as needed.
- Dynamic classes: `class:list={['box', { red: isRed }]}`.
- Frontmatter -> CSS: `<style define:vars={{ fg, bg }}>` then `var(--fg)`. (`define:vars` on `<style>` does not imply `is:inline`; on `<script>` it does.)
- Inline `style` accepts string or object: `style={{ color: "brown", textDecoration: "underline" }}`.
- `class` is not forwarded to children. In the child: `const { class: className, ...rest } = Astro.props;` then `<div class={className} {...rest}>`. `...rest` carries the scope attribute.
- Order of multiple `<style>`/`<script>` in one component = definition order (changed in v6; later rule wins on equal specificity). (upgrade-to/v6)

## Global CSS
- Import in frontmatter (bundled/optimized): `import '../styles/global.css';` in a layout. Import the layout before other component imports so its CSS has lowest precedence.
- Sass: `npm install sass`, then `<style lang="scss">` or import the file. (guides/styling#css-preprocessors)
- npm package CSS: with file extension just import; without extension add the package to `vite.ssr.noExternal`.
- `<link rel="stylesheet" href="/styles/x.css">` only for absolute URLs/`public/` files; not processed/bundled. Relative hrefs not supported.
- Precedence low -> high: `<link>` tags, imported styles, scoped styles. Scoped styles beat equal-specificity imports but lose to higher-specificity imports.
- Config: `scopedStyleStrategy` `'attribute'` (default) | `'class'` | `'where'` (no specificity bump). `build.inlineStylesheets` `'auto'` default. (reference/configuration-reference)

## v7 CSS trap (upgrade-to/v7)
- Vite 8 minifies CSS with Lightning CSS and may drop vendor prefixes (e.g. `-webkit-backdrop-filter`) in production builds. If you need them set `vite: { build: { cssTarget: ['chrome111','edge111','firefox114','safari16.4','ios16.4'] } }`.
- Rust compiler may rewrite colors (`rebeccapurple` -> `#639`) and `url()` quotes. Cosmetic only.

## Tailwind (guides/styling#tailwind)
- Astro >= 5.2: `npx astro add tailwind` installs Tailwind 4 via Vite plugin. Tailwind 3 uses the legacy integration. Not installed yet in this project.

## Fonts API (guides/fonts) - stable since v6, top-level `fonts` option
- Config in `astro.config.mjs`; required per font: `name`, `cssVariable`, `provider`.

```js
import { defineConfig, fontProviders } from "astro/config";
export default defineConfig({
  fonts: [{
    provider: fontProviders.fontsource(),   // also .google(), .bunny(), .fontshare(), .adobe(), .local()
    name: "Roboto",
    cssVariable: "--font-roboto",
  }],
});
```
- Local file: `provider: fontProviders.local()`, `options.variants: [{ src: ['./src/assets/fonts/X.woff2'], weight: 'normal', style: 'normal' }]` (file lives under `src/`).
- Apply: put `<Font cssVariable="--font-roboto" />` (from `astro:assets`) in the layout `<head>`, then `font-family: var(--font-roboto);`.
- Preload sparingly: `<Font cssVariable="--font-roboto" preload />`.
- Variable fonts: local -> `weight: "100 900"`; other providers -> `weights: ["300 700"]`.
- Fallbacks: `fallbacks: ["monospace"]` (last generic family gets auto-optimized fallback); disable with `optimizedFallbacks: false`.
- Fonts are downloaded and self-served from `_astro/fonts` (privacy, caching). Clear dev cache: delete `.astro/fonts`; build cache: `node_modules/.astro/fonts`.
- Tailwind 4: `@theme inline { --font-sans: var(--font-roboto); }` in global CSS.
- Do NOT hand-write Google Fonts `<link>` tags or `@font-face` for fonts configured here.
