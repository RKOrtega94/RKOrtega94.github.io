# Content collections

Sources: https://docs.astro.build/en/guides/content-collections/ , https://docs.astro.build/en/reference/modules/astro-content/ , https://docs.astro.build/en/guides/upgrade-to/v6/

## Define (guides/content-collections)
- Config file: `src/content.config.ts` (`.js/.mjs` ok). NOT `src/content/config.ts` (legacy, removed in v6).
- Every collection needs a `loader` (no `type: 'content'|'data'`). Schema optional but recommended.
- Import `z` from `astro/zod` (Zod 4), NOT from `astro:content` or `astro:schema` (deprecated in v6).
- Export one `collections` object. After schema changes restart dev or sync (`s + enter`).

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    cover: image().optional(),
  }),
});
export const collections = { blog };
```

- Loaders: `glob({ pattern, base })` for dirs of md/mdx/markdoc/json/yaml/toml; `file("src/data/dogs.json")` for one file (entries need unique `id`; custom `parser` for CSV etc.).
- `glob` entry `id` is auto-generated (URL-friendly); override per entry with `slug` frontmatter, or via `generateId`.
- Zod 4: use `z.email()`, `z.url()` (string formats moved to top level). `image().refine()` is unsupported.
- Relations: `reference("authors")`, `z.array(reference("blog"))`; resolve with `getEntry(entry.data.author)` / `getEntries(...)`.

## Query
```astro
---
import { getCollection, getEntry, render } from 'astro:content';
const posts = (await getCollection('blog', ({ data }) => import.meta.env.PROD ? data.draft !== true : true))
  .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
---
```
- `getCollection` order is non-deterministic and platform-dependent: ALWAYS sort explicitly.
- Entries: `id`, `data`, `body`, `collection`. Use `entry.id` (no `slug`; `getEntryBySlug`/`getDataEntryById` removed).
- Filter callback gets `{ id, data }`; `id.startsWith('en/')` filters sub-directories.
- Type props: `import type { CollectionEntry } from 'astro:content'; post: CollectionEntry<'blog'>`.

## Render
- `const { Content, headings } = await render(entry);` then `<Content />`. `entry.render()` was removed (v6).
- `getEntry` may return undefined: guard before `render`.

## Routes from content (static default)
```astro
---
// src/pages/posts/[id].astro  (use [...id] if ids contain "/")
import { getCollection, render } from 'astro:content';
export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map((post) => ({ params: { id: post.id }, props: { post } }));
}
const { post } = Astro.props;
const { Content } = await render(post);
---
<h1>{post.data.title}</h1>
<Content />
```
- Collections do not create routes by themselves.
- On-demand pages: `export const prerender = false;`, read `Astro.params.id`, `getEntry('blog', id)`, redirect to `/404` if missing.
- Images: see images.md. Cover path is relative to the entry file.

## Live collections
- Runtime data: `src/live.config.ts`, `defineLiveCollection()`, `getLiveCollection()/getLiveEntry()`. No MDX, no image optimization, not stored in data store. Only if content must be fresh per request (needs on-demand rendering).

## Markdown processing (v7)
- Sätteri is the default Markdown/MDX processor; `@astrojs/markdown-remark` is no longer installed. remark/rehype plugins need `markdown: { processor: unified() }` + `npm install @astrojs/markdown-remark` (https://docs.astro.build/en/guides/upgrade-to/v7/ , https://docs.astro.build/en/guides/markdown-content/).
- Heading ids follow `github-slugger` (trailing hyphen kept) since v6.
- `.mdx` needs the MDX integration (not installed in this project).
