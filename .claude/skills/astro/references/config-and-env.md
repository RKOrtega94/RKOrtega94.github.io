# Config, env vars, SEO head, project structure, upgrade traps

Sources: https://docs.astro.build/en/guides/configuring-astro/ , https://docs.astro.build/en/reference/configuration-reference/ , https://docs.astro.build/en/guides/environment-variables/ , https://docs.astro.build/en/basics/project-structure/ , https://docs.astro.build/en/guides/imports/ , https://docs.astro.build/en/guides/typescript/ , https://docs.astro.build/en/guides/upgrade-to/v6/ , https://docs.astro.build/en/guides/upgrade-to/v7/

## Config file
- `astro.config.mjs` (recommended) / `.js` / `.ts` / `.mts`. `.cjs`/`.cts` removed (v6). Wrap in `defineConfig()` from `astro/config`.
- Set `site: "https://www.example.com"` (sitemap, canonical URLs, `Astro.site`, `import.meta.env.SITE`). `base`, `trailingSlash` when deploying under a path / host needs it.
- Defaults: `output: 'static'`, `trailingSlash: 'ignore'`, `build.format: 'directory'`, `compressHTML: 'jsx'` (v7; `true` = old HTML-aware, `false` = keep all whitespace).
- Experimental flags that became stable are REMOVED from `experimental` and moved top-level (v7: `logger`, `cache`, `routeRules`, `queuedRendering`, `rustCompiler`, `advancedRouting`; v6: `fonts`, `csp` -> `security.csp`, `liveContentCollections`...). Do not add them under `experimental`.
- `.env` values are not loaded in the config file: use `process.env` or Vite `loadEnv()`.
- Tailwind/sitemap/MDX etc.: add with `npx astro add <name>` (https://docs.astro.build/en/guides/integrations-guide/sitemap/).

## Project structure (basics/project-structure)
- Only reserved dir: `src/pages/`. Others (`components`, `layouts`, `styles`, `assets`) are convention.
- `public/` = copied untouched (favicon, robots.txt, pre-built fonts/pdf). Own CSS/JS belongs in `src/`.
- `src/content.config.ts` for collections. `src/env.d.ts` for custom global types. `tsconfig.json` extends `astro/tsconfigs/base|strict|strictest`.

## SEO head (guides/configuring-astro#add-site-metadata)
- Astro config holds no SEO metadata: write plain `<title>`, `<meta>`, `<link>` in a `Head.astro` component used by the layout, with props (`title`, `description`).
- Include `<meta name="generator" content={Astro.generator} />` optionally, a canonical link built from `Astro.site` (a `URL | undefined`, so set `site`) and `Astro.url`, Open Graph tags (the docs example uses absolute URLs), `<link rel="sitemap" href="/sitemap-index.xml">` when using `@astrojs/sitemap` (static routes only).
- RSS alternate link example: `href={new URL("rss.xml", Astro.site)}` (reference/api-reference: https://docs.astro.build/en/reference/api-reference/).

## Env vars (guides/environment-variables)
- Read with `import.meta.env.X`, not `process.env` (except config file / some adapters at runtime).
- Only `PUBLIC_*` reach client code. Others are server-only. Never put secrets in `PUBLIC_*`.
- Built-ins: `import.meta.env.MODE | PROD | DEV | BASE_URL | SITE`.
- v6: values always inlined and never coerced: `"true"` stays a string; compare `=== "true"`. Type with `interface ImportMetaEnv` in `src/env.d.ts`.
- Type-safe alternative `astro:env`: `env: { schema: { API_SECRET: envField.string({ context: "server", access: "secret" }) } }` (`envField` from `astro/config`); import from `astro:env/client` or `astro:env/server`. Client+secret is not allowed. `astro sync` generates types.

## Imports (guides/imports)
- Aliases via tsconfig `paths` (`@components/*`); dev server restarts on change.
- Use `import.meta.glob()` for file sets (returns an object, not a Promise-wrapped; `Astro.glob()` removed in v6): `Object.values(import.meta.glob('./posts/*.md', { eager: true }))`. Prefer content collections.
- Add `?url`/`?raw` to import asset URL/text.

## Astro 6/7 upgrade traps (summary; full list in SKILL.md)
- Node >= 22.12.0 (v6). Vite 8 (v7). Zod 4 (v6). Rust compiler: unclosed tags error, invalid nesting not auto-fixed (v7).
- `compressHTML` JSX whitespace: `<span>a</span>\n<em>b</em>` renders `ab`; add `{" "}` between inline elements.
- Config `cjs` removed; `@astrojs/db` removed; `src/fetch.ts` reserved.
