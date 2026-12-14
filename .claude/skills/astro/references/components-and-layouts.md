# Components, pages, layouts, template syntax

Sources: https://docs.astro.build/en/basics/astro-components/ , https://docs.astro.build/en/basics/layouts/ , https://docs.astro.build/en/basics/astro-pages/ , https://docs.astro.build/en/reference/astro-syntax/ , https://docs.astro.build/en/reference/directives-reference/ , https://docs.astro.build/en/guides/typescript/

## Components
- `.astro` = HTML-only template, no client runtime. Frontmatter (`---` fence) runs at build/on demand, never ships to the browser. (basics/astro-components)
- Frontmatter is TypeScript. Use top-level `await` and `fetch()` there. (basics/astro-components, guides/data-fetching: https://docs.astro.build/en/guides/data-fetching/)
- Props: `const { title } = Astro.props;`. Type with `interface Props {}` in frontmatter; give defaults when destructuring. (basics/astro-components)
- Components render once. Values are dynamic, not reactive. (reference/astro-syntax)

```astro
---
interface Props { name: string; greeting?: string }
const { greeting = "Hello", name } = Astro.props;
---
<h2>{greeting}, {name}!</h2>
```

## Slots
- `<slot />` = default slot. `<slot name="x" />` + `slot="x"` on a direct child = named slot. Named slots must be immediate children; cannot pass through nested elements.
- Group several elements into one named slot without wrapper: `<Fragment slot="header">`.
- Fallback: `<slot>fallback</slot>` shows only when no slot element is passed (an empty one passed = no fallback).
- Transfer a slot to another component: `<slot name="head" slot="head" />`.
- `Astro.slots.has('name')` to render wrapper only when slot is used. (basics/astro-components, reference/astro-syntax)

## Template syntax (superset of HTML, JSX-like)
- Use `{expr}`, `{cond && <p/>}`, `{items.map(i => <li>{i}</li>)}`. Multiple root elements OK.
- Use standard HTML attribute names: `class`, `http-equiv`, kebab-case. NOT `className`, `httpEquiv`.
- HTML attributes become strings: cannot pass functions. `onClick={fn}` does nothing. Use a `<script>` + `addEventListener`.
- Dynamic tag: variable must be Capitalized (`const Element = 'div'`); no `client:*`, no `define:vars` on it.
- `<Fragment set:html={str} />` injects raw HTML without wrapper. `<> </>` also works.
- Comments: `<!-- -->` ends up in DOM; `{/* */}` is dropped. (reference/astro-syntax)

## Directives (reference/directives-reference)
- `class:list={['a', { b: cond }, [..]]}` builds class strings (clsx).
- `set:html` is NOT escaped: only with trusted/sanitized values (XSS). `set:text` escapes.
- `is:global` / `is:inline` / `define:vars` / `is:raw`: see styling-and-fonts.md and client-scripts-and-islands.md.
- Directive must be literal `X:Y` visible to the compiler; `{...spread}` cannot carry directives.

## Pages (basics/astro-pages)
- Only reserved dir: `src/pages/`. Supported: `.astro`, `.md`, `.mdx` (needs MDX integration), `.html`, `.js/.ts` endpoints.
- Page must produce full HTML document (`<html>`, `<head>`, `<body>`); Astro adds doctype/head only if missing.
- Link with plain `<a href="/about/">` using URL paths, not file paths. No `<Link>` component. (guides/routing)
- 404: `src/pages/404.astro`. 500 (on-demand only): `src/pages/500.astro`, receives `error` prop of type `unknown`; do not print `error.stack`.
- `export const partial = true;` makes a page a partial (no doctype/head, scoped styles/scripts stripped).

## Layouts (basics/layouts)
- A layout is a normal component in `src/layouts/` (convention, not required): page shell + `<slot />`. `<html>` must be the parent of everything else.
- Include `<meta charset="utf-8">` and `<meta name="viewport" content="width=device-width">` in the layout head.
- Pass title etc. as props; type via `interface Props`. Nest layouts by wrapping `<BaseLayout>` in `<BlogLayout>`.
- Markdown `layout:` frontmatter only works for `.md` in `src/pages/`; NOT for content collections. Layout gets `frontmatter`, `headings`, `url`, `file`; type with `MarkdownLayoutProps<{...}>`.
- With MDX + any layout you must include `<meta charset="utf-8">` yourself.

## TypeScript helpers (guides/typescript)
- `import type { HTMLAttributes } from "astro/types"; type Props = HTMLAttributes<"a">;`
- Use explicit `import type`; set `verbatimModuleSyntax: true`.
- Aliases: `compilerOptions.paths` in tsconfig, e.g. `"@components/*": ["./src/components/*"]` (guides/imports).
- tsconfig: `{"extends":"astro/tsconfigs/base"|"strict"|"strictest","include":[".astro/types.d.ts","**/*"],"exclude":["dist"]}`.
- Dev server does not typecheck; run `astro check` (e.g. `"build": "astro check && astro build"`). No `tsc` for `.astro`.
