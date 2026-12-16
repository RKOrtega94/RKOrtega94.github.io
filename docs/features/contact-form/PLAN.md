# PLAN: Contact form (ES/EN)

**Reference SPEC:** `docs/features/contact-form/SPEC.md`
**Reviewed spec version:** Approved 2026-12-15
**Status:** Approved 2026-12-15 (user, in chat); implementation authorized 2026-12-15

## Verified technical context

| Existing component or file | Verified path | Responsibility and intended use |
| --- | --- | --- |
| Contact section | `src/components/Contact.astro` | id `contacto`; lead, `mailto` CTA, email, links. Gets the form. `mailto` built in frontmatter with `encodeURIComponent`. |
| UI strings | `src/i18n/ui.ts` | `ui.es` / `ui.en`; has `contact`, `contactLead`, `contactCta`, `mailSubjects.general`. New keys here. |
| Tokens and focus | `src/styles/global.css` | `--bg --surface --line --text --muted --primary`, `--radius: 10px`, `:focus-visible` outline 2px `--primary`. Control radius is 8px (as `.cta` in Contact). |
| Home | `src/components/Home.astro` | Unchanged. |
| Layout | `src/layouts/Base.astro` | Wraps both pages (`src/pages/index.astro`, `src/pages/en/index.astro`; the only users). Has `lang`, `t = ui[lang]`, `profile`. Gets the WhatsApp link after `<slot />`. |
| Profile links | `src/data/profile.ts`, `src/data/profile.en.ts` | `profile.links` (github, linkedin, email). Gets `whatsapp`. |
| Icons | `src/lib/icons.ts`, `src/assets/icons/` | `slugs` (name -> file), `brand` hex, `adjust` (contrast on `--surface`); `icon(name)` returns the SVG component. |
| Dialog / menu | `src/components/DetailDialog.astro`, `src/components/Header.astro` | `<dialog>` opened modal; `#site-menu` `popover`. Both render in the browser top layer. |

**Conventions:** ES and EN keys edited together; scoped `<style>`; plain `<script>` is bundled and runs once (Astro docs, "Scripts and event handling"); pass data to the script via `data-*` attributes; the frontmatter runs at build only. Check `docs.astro.build` via MCP before any API not used in the repo.

Web3Forms facts (docs.web3forms.com/getting-started/api-reference, verified 2026-12-15): `access_key` required; `name`, `email` (reply-to), `message`, `subject`, `botcheck` (hidden, `display:none`), `redirect` (only recommended without JS); extra fields accepted; codes 200/303/400/429/500. To verify: JSON body shape (`success`, `message`), CORS from the live origin.

## Proposed solution

Plain `<form method="POST" action="https://api.web3forms.com/submit">` rendered by Astro at build: it works with no JS (RF-05). A bundled `<script>` in `Contact.astro` adds a `submit` listener: if the form is valid, disable the button, `fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })`, then write the result in the `aria-live` region. On `success` true: show success, `form.reset()`. Otherwise (`!ok`, `success` false, thrown): show error text plus the mailto link (RF-09), keep values, re-enable the button. Localized messages travel to the script as `data-*` attributes on the form (no strings in the script, RF-11). Honeypot: `<input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off">` inside a wrapper with `display:none` (removes from AT and tab order). No-JS redirect: hidden `redirect` built in the frontmatter as `new URL(lang === 'en' ? '/en/' : '/', Astro.site).href + '#contacto'` (host from `Astro.site`, `https://rkortega94.github.io`). The script binds on load (no `ClientRouter`/`ViewTransitions` in `src/`; verified by grep). Form guard: `showForm = ACCESS_KEY !== 'YOUR_ACCESS_KEY'`; the form (with its privacy line) renders only when true, so the placeholder build shows the pre-feature Contact. The fetch path builds `FormData`, deletes `redirect`, and uses `AbortSignal.timeout(15000)` (timeout handled by the catch). Access key: one constant in the component frontmatter with a one-line comment; placeholder `YOUR_ACCESS_KEY` until supplied. Selectors in the script are scoped to the form element via a `data-contact-form` attribute.

Layout: a single-column grid, 4px multiples for gaps, controls with `border: 1px solid var(--line)`, `background: var(--surface)`, `border-radius: 8px`, `min-height: 44px`, textarea min 6 rows. Focus uses the global `:focus-visible` rule (no override that removes it). Button reuses the `.cta` look. Error text uses `--text`/`--muted` (no new color; contrast on `--surface` checked against `docs/design/palette.md`).

## Affected modules and components

Not applicable (no modules).

| Component or path | Action | Change and responsibility | Related requirement |
| --- | --- | --- | --- |
| `src/components/Contact.astro` | Modify | Key constant, form markup, status region, privacy line, styles, client script | RF-01..RF-10, RF-12..RF-14 |
| `src/i18n/ui.ts` | Modify | New `form` object in es and en: labels, button, sending, success, error, mailto-fallback text, privacy line | RF-11, RF-12 |
| `src/layouts/Base.astro` | Modify | WhatsApp `<a>` after `<slot />` (inline SVG via `icon('WhatsApp')`), scoped styles | RF-16, RF-18, RF-19 |
| `src/data/profile.ts`, `src/data/profile.en.ts` | Modify | `links.whatsapp = '593983213769'` (same in both) | RF-16 |
| `src/lib/icons.ts` | Modify | `WhatsApp: 'whatsapp'` in `slugs`, `whatsapp: '25D366'` in `brand`, `whatsapp: 'text'` in `adjust` | RF-17, RF-18 |
| `src/assets/icons/whatsapp.svg` | Create | Simple Icons 16.41.0 `whatsapp.svg`, unmodified | RF-17 |
| `docs/evidence.md` | Modify | WhatsApp number row, icon source row, row 43 | RF-20 |
| `docs/features/contact-form/` | Create | SPEC, PLAN, TASKS | traceability |

Unchanged: `Home.astro`, `package.json`, lockfile.

## Data and contracts

- **Input and output models:** request = `multipart/form-data` (`FormData`) with `access_key, subject, botcheck, name, email, message`. Response = JSON (to verify) or 303 (no JS).
- **Identifiers and constraints:** control ids unique per page (`contact-name`, `contact-email`, `contact-message`); `maxlength` proposal: name 80, email 254, message 2000 (accepted).
- **Source of displayed data:** `ui[lang].form` and `ui[lang].mailSubjects.general`.
- **WhatsApp:** href = `https://wa.me/${links.whatsapp}?text=${encodeURIComponent(t.whatsappText)}`; new `ui` keys per language: `whatsappLabel` (aria-label) and `whatsappText`. Number in one place (`profile*.ts`; digits only, as wa.me requires).
- **Persistence, compatibility, migrations:** Not applicable.

## State, operations and errors

- **API contract and versioning:** third party, unversioned; field names above.
- **Transactions:** Not applicable.
- **Execution and duplicates:** button `disabled` plus an in-flight flag in the script; `submit` handler ignores events while the flag is set (covers Enter).
- **Errors and retries:** any failure -> error message + mailto; no automatic retry; user may resubmit.
- **No-JS target (Q1, decided):** hidden `redirect` as above; with JS the field is ignored (fetch response is read as JSON).
- **Other:** `<ClientRouter />` is not used in the repo; the script binds on load, no `astro:page-load` handling and no open check.

## WhatsApp button: design and placement

- **Placement: `Base.astro`, after `<slot />`.** Reasons: (1) CA-10 and CA-15 require `Home.astro` unchanged; (2) Base already has `lang`, `t`, `profile`, so no re-derivation; (3) Base is rendered once per page for both locales, so "once" is structural; (4) the link sits outside section stacking contexts. Cost accepted: a new page using Base would show it (today only the two home pages do).
- **Overlap (RF-19):** an open modal `<dialog>` (`showModal`) and an open `popover` render in the top layer, above any `position: fixed` element in the normal layer, and the dialog backdrop dims it. So the button is under both with no JS and no z-index. Do not set a `z-index` above them and do not put the link inside a transformed ancestor. Verify manually (CA-19); if the `closedby`/non-modal usage of `DetailDialog` is found to be non-modal, add `body:has(dialog[open]) .wa { visibility: hidden }` (decision for the orchestrator).
- **Style (RF-18):** `position: fixed; right: calc(16px + env(safe-area-inset-right)); bottom: calc(16px + env(safe-area-inset-bottom))`; 48px square, `--surface` bg, 1px `--line`, `--radius`, icon `fill: currentColor` with `color: var(--text)`; `:hover, :focus-visible` set `color` and `border-color` to `--primary`; global focus ring kept. `viewport-fit=cover` is not set in Base, so the safe-area insets resolve to 0 on most devices (no harm; mention, not change).
- **Icon:** `icons.ts` returns the component; `adjust: 'text'` is the mapping for a mark rendered in `--text`. The brand green is stored in `brand` only because the map requires an entry and is not used.
- **Bottom sentinel:** `Base.astro` has `.bottom-sentinel`; the FAB must not change its behavior (fixed, out of flow). Check the footer text is not hidden at 375px (bottom padding if it is; to verify).

## Dependencies and configuration

- No dependency, no config, no env var. Key is public by design (Web3Forms docs: client-side use) and stays in source.
- External: a Web3Forms account owned by the user (blocks live verification).

## Validation strategy

| Criterion | Method | Environment | Expected evidence |
| --- | --- | --- | --- |
| CA-01..04, 08, 10..12, 16, 17, 19 (attributes) | `npm run build`; grep/inspect `dist/index.html` and `dist/en/index.html` | local | printed matches |
| CA-15, 20 | `git diff --stat`; `git diff docs/evidence.md`; `npm run build` | local | file list; exit 0 |
| CA-13 | `grep -rn` for the constant | local | one hit |
| CA-14, 18, 19 (overlap) | Manual, 1280px and 375px, Tab; open a dialog and the mobile menu | `npm run preview` | notes in TASKS |
| CA-07, 09 | Manual, devtools offline and double click | preview with placeholder key | one request; error + mailto |
| CA-05, 06 | Manual submit, JS on and off | live site, real key | email received |

**Regression checks:** other sections of `dist/index.html` unchanged; mailto CTA still has the subject.
**Verified commands:** `npm run build` (only automated check; no test runner).
**Integration tests and local environment:** none automated; no test runner.
**Environment limitations:** CA-05, CA-06 and the success path of CA-09 need the real key and the live origin; stay "blocked" until then. CORS and JSON shape unknowable offline.

## Implementation order

1. `ui.ts` keys (es + en). Check: build.
2. `Contact.astro` markup + styles (no script). Check: build; no-JS markup in dist.
3. Client script. Check: build; manual with placeholder key (error path).
4. WhatsApp: evidence rows, `whatsapp.svg`, `icons.ts`, `links.whatsapp`, `ui.ts` keys, `Base.astro`. Check: build; manual overlap.
5. Key from the owner; live submit on the site (CA-05, 06).

## Risks and pending decisions

- **Risks and agreed measures:** key scraped from HTML -> accepted (public by design; Web3Forms can restrict domains in its dashboard, to verify). Spam -> honeypot only; add CAPTCHA only if abuse appears (out of scope). CORS rejection from github.io -> fallback is the error path with mailto; verify at first live test.
- **Pending decisions:** SPEC Q2 (key, blocked on owner), Q3 (response shape/CORS, checked at first live submit). Q1 and maxlength are closed.
- **WhatsApp risks:** number is public in HTML (accepted; owner-provided) and invites spam calls; wa.me text is a prefill the visitor can edit; Simple Icons slug `whatsapp` must exist in 16.41.0 (check at download, else Devicon and record it).
