# View transitions

Sources: https://docs.astro.build/en/guides/view-transitions/ , https://docs.astro.build/en/reference/modules/astro-transitions/ , https://docs.astro.build/en/guides/upgrade-to/v6/ , https://docs.astro.build/en/guides/upgrade-to/v7/

## Enable (guides/view-transitions)
- Off by default: every page does normal full-page navigation until opted in.
- Opt in with `<ClientRouter />` from `astro:transitions` in the shared `<head>` (layout or `CommonHead.astro`). It intercepts link clicks (SPA-like).
- `<ViewTransitions />` was REMOVED in v6; `handleForms` prop removed (forms handled by default).
- Browser-native MPA transitions exist too; `<ClientRouter />` adds client routing, persistence, fallbacks, lifecycle events, but needs script re-init after navigation.

```astro
---
import { ClientRouter } from "astro:transitions";
---
<head>
  <title>My site</title>
  <ClientRouter />
</head>
```

## Directives
- `transition:name="hero"`: pair old/new elements manually; value unique per page.
- `transition:animate="fade|initial|slide|none"` (default `fade`). `none` on `<html>` disables default fade page-wide; override per element.
- `transition:persist` keeps an element/island (state kept: `<Counter client:load transition:persist />`); also `transition:persist="name"`. CSS animations restart and iframes reload regardless.
- Always give each page a `<title>` (route announcer reads `<title>`, then first `<h1>`, then pathname).

## Router control
- `data-astro-reload` on `<a>`/`<form>`: force a full-page navigation.
- `data-astro-history="auto|push|replace"` on `<a>`.
- `navigate(href, options)` from `astro:transitions/client` for programmatic navigation.
- `<ClientRouter fallback="animate|swap|none" />`: behavior in browsers without the View Transition API (`animate` default). Set explicit `transition:name`/`animate` for comparable fallback.
- `prefers-reduced-motion` disables all transition animations automatically.

## Scripts after navigation (critical)
- Bundled `<script>` modules run ONCE; they do not re-run on later navigations.
- Put setup in `document.addEventListener("astro:page-load", () => {...})`: fires on first load and after every navigation (replace `DOMContentLoaded` listeners).
- `astro:after-swap` runs right after the new DOM is swapped, before paint: use for theme (`dark` class) to avoid flash; pair with an `is:inline` script.
- Inline scripts may re-run: guard globals (`if (!window.SomeGlobal) ...`) or force re-run with `<script is:inline data-astro-rerun>`.

```js
document.addEventListener("astro:page-load", () => {
  document.querySelector(".hamburger")?.addEventListener("click", () => {
    document.querySelector(".nav-links")?.classList.toggle("expanded");
  });
});
```

## Lifecycle events on `document` (in order)
`astro:before-preparation` -> `astro:after-preparation` -> `astro:before-swap` -> `astro:after-swap` -> `astro:page-load`. `before-*` can modify behavior; `after-*` are notifications.

## v7 removals (upgrade-to/v7)
- Gone from `astro:transitions` / `astro:transitions/client`: `TRANSITION_BEFORE_PREPARATION`, `TRANSITION_AFTER_PREPARATION`, `TRANSITION_BEFORE_SWAP`, `TRANSITION_AFTER_SWAP`, `TRANSITION_PAGE_LOAD`, `isTransitionBeforePreparationEvent()`, `isTransitionBeforeSwapEvent()`, `createAnimationScope()`.
- Use event names directly: `event.type === 'astro:before-preparation'`, `addEventListener('astro:after-swap', ...)`.
