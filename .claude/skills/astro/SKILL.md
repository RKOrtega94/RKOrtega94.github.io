---
name: astro
description: Astro 7 rules extracted from the official docs. Use when writing or reviewing .astro components, pages, layouts, routing (dynamic routes, getStaticPaths, redirects, endpoints), styling (scoped/global CSS, Tailwind), images (astro:assets), fonts (fonts API), content collections, client scripts and islands, view transitions (ClientRouter), i18n, SEO head/meta, astro.config.mjs, env vars, or when upgrading/avoiding Astro 5/6 to 7 breaking-change traps.
---

# Astro 7 (project: astro ^7.5.1, minimal template, npm, no integrations yet)

Every rule below comes from the official docs (https://docs.astro.build/en/). Details and code per topic: `references/`.

## Components, pages, layouts  -> references/components-and-layouts.md
- `.astro` = HTML template, no client runtime; frontmatter runs on server only. https://docs.astro.build/en/basics/astro-components/
- Props: `const { x } = Astro.props;` typed with `interface Props {}`. https://docs.astro.build/en/basics/astro-components/#component-props
- Use `class`, kebab-case attributes (no `className`/`httpEquiv`); `{expr}` for JS; `class:list` for conditional classes. https://docs.astro.build/en/reference/astro-syntax/
- No `onClick={fn}` in templates: use `<script>` + `addEventListener`. https://docs.astro.build/en/reference/astro-syntax/#dynamic-attributes
- `set:html` is not escaped: only trusted content. https://docs.astro.build/en/reference/directives-reference/#sethtml
- Pages live in `src/pages/` (the only reserved dir) and must output a full HTML doc; wrap with a layout (`<html>` first, `<slot />`, charset + viewport). https://docs.astro.build/en/basics/layouts/
- Link with `<a href="/about/">` (URL paths). No `<Link>` component. https://docs.astro.build/en/guides/routing/#navigating-between-pages
- Markdown `layout:` frontmatter only for `.md` in `src/pages/`, not content collections. https://docs.astro.build/en/basics/layouts/#markdown-layouts
- `404.astro` / `500.astro` in `src/pages/`; never print `error.stack` on 500. https://docs.astro.build/en/basics/astro-pages/#custom-500-error-page

## Routing & rendering  -> references/routing.md
- Dynamic route in static mode MUST export `getStaticPaths()`; `params` values are strings (or undefined for rest). https://docs.astro.build/en/guides/routing/#static-ssg-mode
- Default is prerendered. On-demand needs an adapter + `export const prerender = false`. https://docs.astro.build/en/guides/on-demand-rendering/
- Redirects: `redirects` config or `Astro.redirect()` at page level (not in child components). https://docs.astro.build/en/guides/routing/#redirects
- Endpoints: `src/pages/x.json.ts` exporting `GET` returning `Response`; no trailing slash for URLs with extension. https://docs.astro.build/en/guides/endpoints/
- Do not create `src/fetch.ts` for other purposes (reserved in v7). https://docs.astro.build/en/guides/upgrade-to/v7/#reserved-srcfetchts-filename

## Styling & fonts  -> references/styling-and-fonts.md
- `<style>` is scoped by default; `is:global` or `:global()` only when needed. https://docs.astro.build/en/guides/styling/#scoped-styles
- Global CSS: `import '../styles/global.css'` in a layout frontmatter; `<link>` only for `public/`/external URLs. https://docs.astro.build/en/guides/styling/#external-styles
- Pass `class` to children by accepting `class: className` and spreading `...rest`. https://docs.astro.build/en/guides/styling/#passing-a-class-to-a-child-component
- Fonts: configure top-level `fonts: [{ provider: fontProviders.x(), name, cssVariable }]`, add `<Font cssVariable="--font-x" />` to `<head>`, use `var(--font-x)`. https://docs.astro.build/en/guides/fonts/

## Images  -> references/images.md
- Put images in `src/`, import them, render with `<Image />`/`<Picture />` from `astro:assets`; `alt` is required (`""` if decorative). https://docs.astro.build/en/guides/images/
- `public/` and remote images need explicit `width`+`height`; remote optimization needs `image.domains`/`remotePatterns`. https://docs.astro.build/en/guides/images/#authorizing-remote-images
- Above-the-fold image: `priority`. SVG import = component. https://docs.astro.build/en/reference/modules/astro-assets/#priority
- `getImage()` is server-only (throws on client). https://docs.astro.build/en/guides/images/#generating-images-with-getimage

## Content collections  -> references/content-collections.md
- Config in `src/content.config.ts`, every collection has a `loader` (`glob`/`file`), `z` from `astro/zod`. https://docs.astro.build/en/guides/content-collections/#defining-build-time-content-collections
- `getCollection()` order is not deterministic: sort explicitly. https://docs.astro.build/en/guides/content-collections/#querying-build-time-collections
- Render with `render(entry)` from `astro:content`; use `entry.id`; build pages via `getStaticPaths()`. https://docs.astro.build/en/guides/content-collections/#generating-routes-from-content

## Client scripts, islands  -> references/client-scripts-and-islands.md
- Plain `<script>` is bundled, TS, deduped, runs once. Any extra attribute (or `define:vars`) = `is:inline`, unprocessed. https://docs.astro.build/en/guides/client-side-scripts/#script-processing
- Pass server data to scripts via `data-*` attributes; per-instance logic via custom elements. https://docs.astro.build/en/guides/client-side-scripts/#pass-frontmatter-variables-to-scripts
- Framework components ship no JS unless given `client:*`; `client:only` needs the framework name. https://docs.astro.build/en/reference/directives-reference/#client-directives
- Server islands: `server:defer` (adapter required), serializable props only. https://docs.astro.build/en/guides/server-islands/

## View transitions  -> references/view-transitions.md
- Opt in with `<ClientRouter />` from `astro:transitions` in `<head>` (not `<ViewTransitions />`). https://docs.astro.build/en/guides/view-transitions/#enabling-view-transitions-spa-mode
- With it, bundled scripts run once: re-init in `astro:page-load`; theme flash fix in `astro:after-swap`. https://docs.astro.build/en/guides/view-transitions/#script-behavior-with-view-transitions
- Opt out per link: `data-astro-reload`. Keep a `<title>` on every page. https://docs.astro.build/en/guides/view-transitions/#preventing-client-side-navigation

## i18n  -> references/i18n.md
- `i18n: { locales, defaultLocale, routing }`; folders under `src/pages/` match locales exactly. https://docs.astro.build/en/guides/internationalization/
- `redirectToDefaultLocale` defaults to `false` and requires `prefixDefaultLocale: true`. https://docs.astro.build/en/guides/upgrade-to/v6/#changed-i18nroutingredirecttodefaultlocale-default-value

## Config, env, SEO  -> references/config-and-env.md
- Set `site` (canonical URLs, sitemap). SEO tags are plain HTML in a shared `Head.astro`/layout, not config. https://docs.astro.build/en/guides/configuring-astro/#add-site-metadata
- Client env vars need `PUBLIC_`; read via `import.meta.env`, values are never coerced. https://docs.astro.build/en/guides/environment-variables/
- Typecheck with `astro check` (dev/build do not). https://docs.astro.build/en/guides/typescript/#type-checking
- Add integrations with `npx astro add <name>`. https://docs.astro.build/en/guides/integrations-guide/sitemap/

## Astro 7 breaking/changed vs older habits (from guides/upgrade-to/v7 and v6)
v7 (https://docs.astro.build/en/guides/upgrade-to/v7/):
- Rust compiler: unclosed non-void tags are errors; invalid nesting (`<div>` in `<p>`) is no longer auto-corrected. Close every tag.
- `compressHTML` default is `'jsx'`: whitespace between inline elements vanishes (`<span>a</span>\n<em>b</em>` -> `ab`). Add `{" "}` or set `compressHTML: true`.
- Sätteri is the default Markdown/MDX processor; remark/rehype plugins require `@astrojs/markdown-remark` + `markdown.processor: unified()`.
- Vite 8 / Lightning CSS may drop vendor prefixes in prod CSS: set `vite.build.cssTarget` if needed.
- Removed from `experimental` (now stable/default): `logger`, `queuedRendering`, `rustCompiler`, `advancedRouting`, `cache`, `routeRules`.
- `src/fetch.ts` reserved (advanced routing); `fetchFile` config renames/disables it.
- Removed: `@astrojs/db`; `astro:transitions` constants/helpers (`TRANSITION_*`, `isTransition*Event`, `createAnimationScope`) -> use event names like `'astro:after-swap'`.
- `getContainerRenderer()` import from `@astrojs/<x>/container-renderer`.
v6 (https://docs.astro.build/en/guides/upgrade-to/v6/):
- Node >= 22.12.0. Zod 4: `z.email()`, `z.url()` not `z.string().email()`. Import `z` from `astro/zod` (not `astro:content`/`astro:schema`).
- Legacy collections gone: `src/content.config.ts` + `loader` required; no `entry.slug`, no `entry.render()` (use `render(entry)`), no `getEntryBySlug`.
- `Astro.glob()` removed: use `import.meta.glob()` (sync, no Promise) or collections.
- `<ViewTransitions />` -> `<ClientRouter />`; `handleForms` and `prefetch(..., { with })` removed.
- `getStaticPaths()` params must be strings; no `Astro.site` inside it (use `import.meta.env.SITE`).
- `import.meta.env` always inlined, never coerced (`"true"` is a string).
- `<script>`/`<style>` render in written order. Heading IDs keep trailing hyphen (github-slugger).
- Fonts API stable (top-level `fonts`). Images: default crop, never upscale, SVG `format` rasterizes, `getImage()` server-only.
- `.cjs/.cts` config removed; `%25` in route filenames removed; endpoints with extension: no trailing slash.
- `Astro.url.pathname` may be partially decoded; use `new URL(Astro.request.url).pathname` for raw.

## Reference files
- references/components-and-layouts.md, routing.md, styling-and-fonts.md, images.md, content-collections.md
- references/client-scripts-and-islands.md, view-transitions.md, i18n.md, config-and-env.md

For anything not here, query the Astro Docs MCP tool `mcp__astro-docs__search_astro_docs` before writing code; do not rely on memory.
