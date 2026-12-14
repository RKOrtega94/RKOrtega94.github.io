# Client scripts, islands, server islands

Sources: https://docs.astro.build/en/guides/client-side-scripts/ , https://docs.astro.build/en/guides/framework-components/ , https://docs.astro.build/en/reference/directives-reference/ , https://docs.astro.build/en/guides/server-islands/ , https://docs.astro.build/en/reference/astro-syntax/

## `<script>` (guides/client-side-scripts)
- Plain `<script>` (no attributes except `src`) is processed: TypeScript, bundled imports (local + npm), `type="module"`, deduplicated (runs once per page even if the component is used N times), small ones inlined.
- Any other attribute (e.g. `type`, `async`, `data-*`) or `define:vars` => treated as `is:inline`: NOT bundled, no TS, no imports, duplicated per use.
- Local file: `<script src="../scripts/local.js"></script>` (processed). `public/`/CDN script: `<script is:inline src="/my-script.js"></script>`.
- Events: no `onClick={}`. Select elements and `addEventListener`. Use `querySelectorAll` since the script runs once for all instances.
- Per-instance logic: wrap in a custom element; `connectedCallback()` runs for each instance and `this.querySelector()` scopes to it.

```astro
<astro-heart><button aria-label="Heart">like</button> <span>0</span></astro-heart>
<script>
  class AstroHeart extends HTMLElement {
    connectedCallback() {
      let count = 0;
      const span = this.querySelector("span");
      this.querySelector("button")?.addEventListener("click", () => {
        span && (span.textContent = String(++count));
      });
    }
  }
  customElements.define("astro-heart", AstroHeart);
</script>
```
- Frontmatter values -> client: store in `data-*` attributes (e.g. `<astro-greet data-message={message}>`) and read `this.dataset.message`. Do not rely on `define:vars` for bundled scripts.
- Scripts and `<style>` render in the order defined (v6).

## Framework islands (guides/framework-components) - none installed yet
- Add via `npx astro add react|preact|svelte|vue|solid-js`. Framework components render to static HTML by default (no JS).
- Hydrate with `client:*` (only on components imported directly in a `.astro` file; not on dynamic tags):
  - `client:load` immediately; `client:idle` (`{{timeout: 500}}`); `client:visible` (`{{rootMargin: "200px"}}`); `client:media="(max-width: 50em)"`; `client:only="react"` (framework name REQUIRED; no server render; `slot="fallback"` child for loading UI).
- Props to islands must be serializable. Astro components can't be hydrated (error) and can't be imported inside framework components; pass them as children/named slots from `.astro`.
- Mixing frameworks only inside `.astro` files.
- Prefer a plain `<script>` or CSS for small interactivity before adding a framework.

## Server islands (guides/server-islands)
- Needs an adapter. `<Avatar server:defer />` renders that component separately at request time; page ships immediately.
- Fallback: child with `slot="fallback"`.
- Props must be serializable (no functions, no circular refs); keep them small (URL query limit ~2048 bytes, encrypted).
- Inside an island `Astro.url` is the island route, not the page: read the `Referer` header for the page URL.
