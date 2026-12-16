# TASKS: Contact form (ES/EN)

**SPEC:** `SPEC.md` | **PLAN:** `PLAN.md`
**Status:** Approved 2026-12-15 (user, in chat); implementation authorized 2026-12-15
**Gate:** SPEC and PLAN approved and implementation authorized (above).
Status: `todo | done | blocked`. Mark `done` only with executed evidence.

| ID | Task | RF | Depends | Check (CA) | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | Add `form` strings (labels, button, sending, success, error, mailto text, privacy line) to `ui.es` and `ui.en`, same keys | RF-11, RF-12 | none | CA-11, CA-12 | done | ui.ts form + whatsapp keys es/en |
| T-02 | Contact.astro: key constant (placeholder + one-line comment) and `showForm` guard | RF-13 | none | CA-13 | done | Contact.astro ACCESS_KEY placeholder, 1 hit |
| T-03 | Contact.astro: form markup (3 labeled controls, `required`, `type=email`, `maxlength`, hidden `access_key`/`subject`, honeypot in `display:none` wrapper, status region `aria-live="polite"`, privacy line, button), placed between lead and links; method POST + action | RF-01..RF-05, RF-08, RF-10 | T-01, T-02 | CA-01..04, 08, 10 | done | dist es/en inspected: labels, hidden fields, hp, aria-live, order |
| T-04 | Contact.astro: styles with global tokens, 4px grid, 8px radius, focus ring kept, 375px | RF-14 | T-03 | CA-14 | todo | styles written; visual check pending (T-08) |
| T-05 | Contact.astro: client script (fetch, in-flight guard, disabled button, success/error text, reset on success, mailto on error); strings via `data-*` | RF-06..RF-09, RF-11 | T-03 | CA-06..09 | todo | script written, build ok; behavior unverified (T-08) |
| T-06 | `npm run build`; inspect dist es and en (labels, hidden fields, honeypot, live region, order, subject) | RF-01..RF-12 | T-01..T-05 | CA-01..04, 08, 10..12 | done | build ok; dist es/en inspected |
| T-07 | `git diff --stat`: no change to package.json, lockfile, Home.astro; profile*.ts only `links.whatsapp`; evidence.md only RF-20 | RF-15, RF-20 | T-06, T-17 | CA-15 | done | diff: no package.json/lock/Home.astro change; profile.ts only whatsapp (en inherits via spread); evidence rows only |
| T-08 | Manual: preview, 1280px/375px, keyboard, offline error path, double click (placeholder key) | RF-07, RF-09, RF-14 | T-06 | CA-07, 09, 14 | todo | |
| T-09 | Add hidden `redirect` (es `/#contacto`, en `/en/#contacto`, from `Astro.site` + locale) to the form | RF-03, RF-05 | T-03 | CA-03, 05 | done | dist redirect es /#contacto, en /en/#contacto |
| T-10 | **Blocked on key:** owner creates the Web3Forms account and supplies the access key | RF-13 | owner | CA-13 | blocked | waiting on owner |
| T-11 | Replace placeholder with the real key | RF-13 | T-10 | CA-13 | blocked | |
| T-13 | `docs/evidence.md`: add WhatsApp number row and icon source row (Simple Icons 16.41.0, date), update row 43 | RF-20 | none | CA-20 | done | evidence.md rows + row 43 |
| T-14 | Add `src/assets/icons/whatsapp.svg` (Simple Icons 16.41.0, unmodified) and map `WhatsApp` in `icons.ts` (`slugs`, `brand`, `adjust: 'text'`) | RF-17 | T-13 | CA-17 | done | whatsapp.svg from jsdelivr simple-icons@16.41.0 unmodified; icons.ts mapped |
| T-15 | `links.whatsapp = '593983213769'` in `profile.ts` and `profile.en.ts`; `ui.ts` keys `whatsappLabel`, `whatsappText` (es + en) | RF-16, RF-19 | T-13 | CA-16, 19 | done | profile.ts links.whatsapp (en inherits via `...es.profile`); ui.ts keys |
| T-16 | `Base.astro`: WhatsApp `<a>` after `<slot />` (href with `encodeURIComponent`, `target="_blank" rel="noopener"`, `aria-label`, inline icon) + sober fixed styles with safe-area insets, tokens only | RF-16, RF-18, RF-19 | T-14, T-15 | CA-16, 18, 19 | done | Base.astro link + styles |
| T-17 | Build; inspect dist es and en (one wa.me link, localized text, attributes, SVG); manual: 1280px/375px, hover/focus, open dialog and mobile menu (no overlap) | RF-16..RF-19 | T-16 | CA-16..19 | todo | executed: dist es/en 1 wa.me link, localized text, target/rel/aria-label, inline SVG; manual pending: overlap, hover/focus at 1280/375 |
| T-12 | Live site: submit with JS on and off; confirm email received, JSON shape, CORS (Q3) | RF-05, RF-06 | T-11, deploy | CA-05, 06, 09 | blocked | |

## Traceability

| RF | Tasks | Checks |
| --- | --- | --- |
| RF-01 | T-03, T-06 | CA-01 |
| RF-02 | T-03, T-06 | CA-02 |
| RF-03 | T-03, T-06, T-09 | CA-03 |
| RF-04 | T-03, T-06 | CA-04 |
| RF-05 | T-03, T-09, T-12 | CA-05 |
| RF-06 | T-05, T-12 | CA-06 |
| RF-07 | T-05, T-08 | CA-07 |
| RF-08 | T-03, T-05, T-06 | CA-08 |
| RF-09 | T-05, T-08, T-12 | CA-09 |
| RF-10 | T-03, T-06 | CA-10 |
| RF-11 | T-01, T-05, T-06 | CA-11 |
| RF-12 | T-01, T-06 | CA-12 |
| RF-13 | T-02, T-10, T-11 | CA-13 |
| RF-14 | T-04, T-08 | CA-14 |
| RF-15 | T-07 | CA-15 |
| RF-16 | T-15, T-16, T-17 | CA-16 |
| RF-17 | T-14, T-17 | CA-17 |
| RF-18 | T-16, T-17 | CA-18 |
| RF-19 | T-15, T-16, T-17 | CA-19 |
| RF-20 | T-07, T-13 | CA-20 |

Checks run: `npm run build` exit 0; dist es/en inspected. Manual checks (T-08, T-17 overlap/hover, CA-14) not run.
