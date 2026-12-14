# Images

Sources: https://docs.astro.build/en/guides/images/ , https://docs.astro.build/en/reference/modules/astro-assets/ , https://docs.astro.build/en/guides/upgrade-to/v6/

## Where files go (guides/images)
- Keep local images in `src/` (e.g. `src/assets/`) so Astro optimizes them. `public/` is copied as-is, never optimized, no responsive images.
- Local `src/` image: import it; `<Image src={img} />` takes the import; plain `<img>` needs `img.src` (and `img.width/height` to avoid CLS).
- `public/` and remote: URL string. `<Image>` then needs `width` AND `height` (required for `public/`; remote: set both, or `inferSize`).
- Remote images are optimized only if authorized: `image: { domains: ["astro.build"] }` or `image: { remotePatterns: [{ protocol: "https" }] }`. `inferSize` only fetches for authorized domains.

## `<Image />` / `<Picture />` (reference/modules/astro-assets)
```astro
---
import { Image, Picture } from 'astro:assets';
import hero from '../assets/hero.png';
---
<Image src={hero} alt="Describe the image." />
<Image src={hero} alt="" />                         <!-- decorative -->
<Image src={hero} alt="Above the fold" priority />  <!-- eager, sync decode, fetchpriority=high -->
<Picture src={hero} formats={['avif','webp']} alt="..." />
```
- `alt` is REQUIRED (empty string for decorative). `src` required.
- Output has width/height set, `loading="lazy"`, `decoding="async"` by default. Use `priority` for the LCP image.
- Accepts normal `<img>` attributes (`class`, etc.). Prerendered: optimized at build; on-demand: via `/_image` endpoint.
- Component props: `widths`, `densities`, `sizes`, `format`, `quality`, `layout`, `fit`, `position`, `background`; Picture also `formats`, `fallbackFormat`, `pictureAttributes`.
- `<Image>` / `<Picture>` / SVG components are unavailable inside framework components; pass them as children/slots from a `.astro` file.
- Not available in plain `.md`; use `![alt](src)` (processed for `src/` and remote) or MDX.

## Responsive images
- `layout="constrained" | "full-width" | "fixed"` per component, or globally `image: { layout: 'constrained', responsiveStyles: true }`. `responsiveStyles` default `false`: enable unless styling yourself. Styles use `:where([data-astro-image])`, `--fit/--pos`. (v6: emitted as hashed class + `data-astro-fit/pos`, not inline style.)

## SVG
- `import Logo from '../assets/logo.svg';` then `<Logo width={64} fill="currentColor" />` (inlined, capitalized like dynamic tags). Type: `SvgComponent` from `astro/types`.

## Content collections images
- Schema: `schema: ({ image }) => z.object({ cover: image(), coverAlt: z.string() })`; frontmatter `cover: "./cover.jpeg"` (relative path). Use `post.data.cover` as `src`.

## `getImage()`
- For images used outside HTML (endpoints, etc.). Server only: throws when called on the client (v6). Call in frontmatter, pass `.src` via `data-*` to scripts.

## v6 behavior changes (upgrade-to/v6)
- Default (Sharp) service: crops by default when `width`+`height` given (no `fit` needed), never upscales.
- `format` on an SVG now rasterizes: guard with `img.format === "svg" ? "svg" : "avif"`.

## Default service
- Sharp. With strict package managers (pnpm) install `sharp` explicitly. Custom service via `image.service`.
