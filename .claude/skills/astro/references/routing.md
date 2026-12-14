# Routing, endpoints, redirects, rendering mode

Sources: https://docs.astro.build/en/guides/routing/ , https://docs.astro.build/en/guides/endpoints/ , https://docs.astro.build/en/guides/on-demand-rendering/ , https://docs.astro.build/en/reference/routing-reference/ , https://docs.astro.build/en/guides/upgrade-to/v6/ , https://docs.astro.build/en/guides/upgrade-to/v7/

## File-based routes (guides/routing)
- `src/pages/index.astro` -> `/`; `about.astro` and `about/index.astro` -> `/about`; `about/me.astro` -> `/about/me`. No routing config.
- Navigation = plain `<a>`. With `base: "/docs"` the href includes the base (`/docs/reference/`); use `import.meta.env.BASE_URL` (guides/configuring-astro, reference/configuration-reference#base).

## Dynamic routes
- Static output (default): `[param].astro` MUST export `getStaticPaths()` returning `[{ params: {...}, props?: {...} }]`; read `Astro.params`, `Astro.props`.
- `params` values must be strings or `undefined` (numbers throw since v6). `getStaticPaths()` has no real `Astro` global: use `import.meta.env.SITE` instead of `Astro.site` (upgrade-to/v6).
- Rest: `[...path].astro`; `params: { path: undefined }` matches the parent route.
- Params returned from `getStaticPaths` are not decoded: `decodeURI()` if needed. `Astro.url.pathname` may be partially decoded since v6; use `new URL(Astro.request.url).pathname` for the raw one.
- Filenames cannot contain `%25` (v6).

```astro
---
export function getStaticPaths() {
  return [{ params: { dog: "clifford" } }, { params: { dog: "rover" } }];
}
const { dog } = Astro.params;
---
<div>Good dog, {dog}!</div>
```

## Rendering mode
- Default: everything prerendered (`output: 'static'`). On-demand needs an adapter, then per-route `export const prerender = false;` (not needed with `output: 'server'`). (guides/on-demand-rendering)
- On-demand dynamic routes cannot use `getStaticPaths()`/props; look up from `Astro.params`; `return Astro.redirect("/404")` if missing.
- Redirect (`Astro.redirect`) must happen at page level, not in child components (streaming).

## Redirects and rewrites (guides/routing)
- Config: `redirects: { "/old": "/new", "/blog/[...slug]": "/articles/[...slug]" }`; same params on both sides. `{status, destination}` form needs on-demand/adapter. File routes win over redirects.
- Rewrite: `return Astro.rewrite("/es/articles/introduction")` keeps the URL, re-runs middleware. In endpoints `context.rewrite()`.

## Priority (guides/routing)
Reserved routes (`_astro/`, `_server_islands/`, `_actions/`) > more segments > static > named params > rest params > prerendered > endpoints over pages > file routes over redirects > alphabetical.

## Pagination
- `[page].astro` with `getStaticPaths = (({ paginate }) => paginate(items, { pageSize: 2 })) satisfies GetStaticPaths;` then `const { page } = Astro.props;` (`page.data`, `page.currentPage`, `page.url.prev/next`). (guides/routing#pagination, https://docs.astro.build/en/reference/routing-reference/ for `page` props)

## Endpoints (guides/endpoints)
- `.ts/.js` in `src/pages/`; extension in the filename is the output extension: `src/pages/builtwith.json.ts` -> `/builtwith.json`.
- Export `GET` (and others) returning a `Response`; type `satisfies APIRoute` (`import type { APIRoute } from 'astro'`).
- Files with an extension in the URL are served WITHOUT trailing slash only (v6): link `/sitemap.xml`, not `/sitemap.xml/`.
- Prerendered endpoints only see `request.url`. Dynamic ones need `getStaticPaths()` when prerendered.

## Advanced routing, new in v7 (guides/routing#advanced-routing)
- `src/fetch.ts` (also `.js/.mjs/.mts`) is a RESERVED filename: default export `{ fetch(request) {...} } satisfies Fetchable`. Do not use that name for other code; rename or set `fetchFile: 'other'` / `fetchFile: null` in config (upgrade-to/v7).
- `astro()` from `astro/fetch` runs the full built-in pipeline; compose handlers from `astro/fetch` or `astro/hono` for custom order.

## Misc
- Static output file format: `build.format` `'directory'` (default) | `'file'` | `'preserve'`; `trailingSlash`: `'ignore'` (default) | `'always'` | `'never'` (reference/configuration-reference).
- Prefetch: `prefetch: true` in config + `data-astro-prefetch[="hover|tap|viewport|load"]` on `<a>` (guides/prefetch). Programmatic `prefetch()` has no `with` option (v6).
