# SPEC: Contact form (ES/EN)

**Status:** Approved 2026-12-15 (user, in chat); implementation authorized 2026-12-15

Decisions below were made by the orchestrator and are recorded, not reopened. Web3Forms field names were checked on https://docs.web3forms.com/getting-started/api-reference (2026-12-15); items still unconfirmed are marked "to verify".

Scope amended 2026-12-15: (1) Q1 decided (hidden `redirect`), maxlength accepted, no `ClientRouter`; (2) new WhatsApp floating button (RF-16..RF-20).

Amendment 2026-12-15 (persona review): privacy line reworded (RF-12); the mailto CTA button renders only when the form is hidden, the email text link and LinkedIn/GitHub stay always.

## What we are building and for whom

A visitor (recruiter, client) can write a message from the Contact section without opening a mail client. The owner receives it by email via Web3Forms. The existing mailto link stays as the alternative.

## Current situation

`src/components/Contact.astro` shows a lead, a mailto CTA, the email address and LinkedIn/GitHub links. Static site on GitHub Pages: no server, no adapter. Strings in `src/i18n/ui.ts` (`mailSubjects.general` exists in es and en). Must be preserved: mailto CTA (only while the form is hidden) and email text, section id `contacto`, `Home.astro` unchanged.

## In scope

- **RF-01 Fields:** the form has `name`, `email`, `message`, all required, each with a visible `<label>` tied to its control.
- **RF-02 Native validation:** `required` on all three, `type="email"` on email, `maxlength` on each: name 80, email 254, message 2000.
- **RF-03 Hidden fields:** `access_key`, `subject` (value = `ui.mailSubjects.general` of the current language) and `redirect` (no-JS landing, built from `Astro.site` and the locale: es `https://rkortega94.github.io/#contacto`, en `https://rkortega94.github.io/en/#contacto`; the host is not hardcoded).
- **RF-04 Honeypot:** hidden `botcheck` checkbox, not reachable by keyboard and not exposed to assistive technology.
- **RF-05 No-JS path:** without JavaScript, the form is a native POST to `https://api.web3forms.com/submit` and works.
- **RF-06 JS path:** with JavaScript, a client script submits via `fetch` to the same URL, without leaving the page.
- **RF-07 Double submit:** while a request is in flight the submit button is disabled; a second submission cannot start.
- **RF-08 Status region:** success and error messages render in an `aria-live="polite"` region.
- **RF-09 Error fallback:** on error (HTTP failure, `success` false, network down) the message offers the existing mailto link.
- **RF-10 Placement:** inside `Contact.astro`, between the lead and the existing links. No new section, no change to `Home.astro`.
- **RF-11 i18n:** every label, button text, status message and the privacy line live in `src/i18n/ui.ts`, es and en, same keys.
- **RF-12 Privacy line:** one short line near the button, naming Web3Forms: es "Tu mensaje llega a mi correo (vía Web3Forms)."; en "Your message reaches my email (via Web3Forms)."
- **RF-13 Access key:** a single constant with a one-line comment (public by design). Until the owner supplies the key it is a placeholder, and while it is, Contact renders no `<form>`, privacy line or form script: it shows exactly the CTA, email and links (the WhatsApp button is unaffected). The form renders only when `ACCESS_KEY !== 'YOUR_ACCESS_KEY'`.
- **RF-14 Style and a11y:** existing tokens of `src/styles/global.css` only, no new colors; 4px grid; control radius 8px; visible focus ring; usable at 375px.
- **RF-15 No extras:** no new dependency; no new claim in `profile.ts` beyond the WhatsApp number (RF-16); `docs/evidence.md` changes only for the WhatsApp number (RF-20).
- **RF-16 WhatsApp link:** a floating link to `https://wa.me/593983213769?text=<encoded>`. The number is one constant: `links.whatsapp` in `src/data/profile.ts` (next to the other links; digits only, no `+`; in both profile files). The prefilled text is in `ui.ts`, es: "Hola Robinson, vi tu portafolio y quiero conversar sobre…", en: "Hi Robinson, I saw your portfolio and would like to talk about…", encoded with `encodeURIComponent`.
- **RF-17 WhatsApp icon:** the official WhatsApp SVG in `src/assets/icons/whatsapp.svg`, mapped in `src/lib/icons.ts` (`slugs`, `brand`, `adjust`) per CLAUDE.md. Source: Simple Icons 16.41.0 (CC0-1.0), the version already used in the repo; Devicon is the fallback if the slug is missing.
- **RF-18 WhatsApp style:** sober. `--surface` background, `--line` border, mark and text in `--text`, no WhatsApp green; `--primary` only on `:hover` and `:focus-visible`. `position: fixed`, bottom-right, 16px inset plus `env(safe-area-inset-bottom)` / `env(safe-area-inset-right)`; target at least 44px. _(Amended 2026-12-24 by `ui-ux-improvements` RF-03, RF-18: visible label on hover and focus)_
- **RF-19 WhatsApp behavior and a11y:** `<a target="_blank" rel="noopener">` with `aria-label` from `ui.ts` (es and en); the icon is decorative (`aria-hidden`). It never covers an open `<dialog>` (modal) or the open mobile menu popover. Rendered once per page. _(Amended 2026-12-24 by `ui-ux-improvements` RF-03, RF-18: `aria-label` is `whatsappLabel` plus new-tab notice; not icon only)_
- **RF-20 WhatsApp evidence:** `docs/evidence.md` gets a row for the number ("WhatsApp +593 98 321 3769 | indicado por el usuario en chat, 2026-12-15 | autodeclarado") and row 43 stops saying WhatsApp is "falta (no se muestra)".

## Out of scope

- Own backend, adapter, serverless function.
- CAPTCHA (hCaptcha/Turnstile), Web3Forms paid features (attachments, webhook, CC).
- Analytics, storing messages, autoresponder.
- Changes to nav, hero, other sections.
- Known gap: with JS off, a successful submit redirects to `/#contacto` (or `/en/#contacto`) with no confirmation message. Accepted.
- WhatsApp: chat widgets, click-to-chat business API, tracking, FAB on non-home pages (none exist), per-section hiding.

## User flow

1. Visitor reaches `#contacto`, fills name, email, message, presses send.
2. Browser validates natively; invalid fields block submit with the browser message.
3. JS on: button disabled, request sent, success message appears in the live region, form cleared. JS off: browser POSTs, lands on the redirect target (`/#contacto` or `/en/#contacto`).
4. On error: message states the failure and shows the mailto link; form content is kept and the button re-enabled.

## Data and business rules

- Payload fields (Web3Forms docs): `access_key` (required), `name`, `email` (used as reply-to), `message`, `subject`, `botcheck` (spam trap, must stay unchecked). Extra fields are accepted.
- Bots that tick `botcheck` are rejected by Web3Forms; the page does nothing extra.
- Web3Forms free plan: client-side use allowed; server-side use needs a paid plan (docs). We only submit from the browser.
- Responses: 200 success, 303 redirect (no-JS), 400 client error, 429 rate limit, 500 server error. JSON body shape for `fetch` and CORS from `rkortega94.github.io`: to verify.

## Behavior and alternative cases

| Situation | Expected behavior |
| --- | --- |
| Action in progress | Button disabled; status region says sending. |
| No data | Not applicable: nothing is listed. |
| Invalid input | Native validation message; no request is sent. |
| Error or excessive wait | Error message + mailto link; fields kept; button re-enabled. |
| No connection | Same as error. |
| Unauthenticated or without permissions | Not applicable. Placeholder or wrong key behaves as error (RF-09). |
| Duplicate request or retry | Disabled button prevents duplicates; after an error the user may retry. |
| Concurrency or data conflict | Not applicable. |
| External dependency down or slow | Same as error; mailto remains available. |
| JavaScript disabled | Native POST (RF-05). |
| Language | Messages follow the page language (`/` es, `/en/` en). |
| Rate limit (429) | Treated as error (RF-09). |

**Guidelines that do not apply and why:** persistence, auth, concurrency (static site, third-party delivery).

## Request constraints

- Provider: Web3Forms, POST `https://api.web3forms.com/submit`.
- Static output, GitHub Pages; Astro 7; no new dependency.
- Progressive enhancement: the form must work without JS.
- Access key supplied by the owner after creating the Web3Forms account.

## Acceptance criteria

- **CA-01 · RF-01:** Given the built page in es and en, when inspecting `#contacto`, then name, email and message controls each have a `<label for>` matching the control `id`.
- **CA-02 · RF-02:** Given the built HTML, then all three controls have `required` and `maxlength`, and email has `type="email"`.
- **CA-03 · RF-03:** Given the built HTML, then hidden inputs `access_key` and `subject` exist; `subject` equals `mailSubjects.general` of that language.
- **CA-04 · RF-04:** Given the built HTML, then `botcheck` is a checkbox hidden with `display:none` (not just offscreen), with no tab stop and no AT exposure.
- **CA-05 · RF-05:** Given JS disabled and a valid key, when submitting valid data, then the owner receives the email.
- **CA-06 · RF-06:** Given JS enabled and a valid key, when submitting valid data, then the page does not navigate, success is shown and the owner receives the email.
- **CA-07 · RF-07:** Given a request in flight, when pressing send again (click or Enter), then no second request is made.
- **CA-08 · RF-08:** Given the built HTML, then the status element has `aria-live="polite"` and is present before any submit; after submit its text changes.
- **CA-09 · RF-09:** Given the request fails (offline or invalid key), when the response arrives, then the status shows the error and a working mailto link; fields keep their values.
- **CA-10 · RF-10:** Given the built page, then the form sits after the lead and before the links in `#contacto`; email text link still present; the mailto CTA button shows only while the form is hidden (no key); `Home.astro` has no diff.
- **CA-11 · RF-11:** Given es and en builds, then every visible form string and status message appears in `ui.ts` for both languages with the same keys, and none is hardcoded in the component.
- **CA-12 · RF-12:** Given the built page in both languages, then one privacy line names Web3Forms.
- **CA-13 · RF-13:** Given the source, then the key appears once, as a constant with a one-line comment; while the placeholder remains, TASKS marks live submit as blocked and the built es and en pages contain no `<form` and no `YOUR_ACCESS_KEY`; with a non-placeholder key the form renders.
- **CA-14 · RF-14:** Given the page at 1280px and 375px with keyboard only, then the form has no overflow, every control and the button show the focus ring, and no color outside the tokens is added.
- **CA-15 · RF-15:** Given `git diff`, then `package.json`, lockfile and `Home.astro` are unchanged; `profile*.ts` differ only by `links.whatsapp`; `evidence.md` differs only by RF-20; `npm run build` exits 0.
- **CA-16 · RF-16:** Given the es and en builds, then one `a[href^="https://wa.me/593983213769?text="]` exists per page with the localized, encoded text; the number appears once in source (`links.whatsapp`).
- **CA-17 · RF-17:** Given the source, then `src/assets/icons/whatsapp.svg` exists, is the unmodified Simple Icons file (with source recorded in `evidence.md`) and `icons.ts` maps it; the built link contains the inline SVG.
- **CA-18 · RF-18:** Given the page at 1280px and 375px, then the button is fixed bottom-right with 16px inset (+ safe area), uses only existing tokens (no green), is `--primary` only on hover/focus, and has the global focus ring.
- **CA-19 · RF-19:** Given the built link, then `target="_blank"`, `rel` contains `noopener`, `aria-label` is non-empty and localized; given an open `<dialog>` and an open mobile menu popover, then the button is not visible above them (manual).
- **CA-20 · RF-20:** Given `git diff docs/evidence.md`, then the new WhatsApp and icon-source rows exist and row 43 no longer lists WhatsApp as "falta".

## How the behavior is verified

| Criterion | Conditions and steps | Expected result |
| --- | --- | --- |
| CA-01..04, 08, 10..12, 15..18, 20 | `npm run build`; inspect `dist/index.html`, `dist/en/index.html`; `git diff --stat` | Markup as listed; exit 0 |
| CA-05, 06 | Real key; submit on the live site, JS on and off | Email received; no navigation with JS |
| CA-07, 09 | Browser devtools: throttle, offline, double click | One request; error + mailto |
| CA-13 | grep key constant | One occurrence |
| CA-19 | Manual: open a dialog, open the menu popover at 375px; inspect link attributes in dist | Button not above either; attributes present |
| CA-14 | Manual: 1280px, 375px, Tab | As listed |

## Pending decisions

- **Q1:** Decided 2026-12-15: hidden `redirect` (RF-03). Closed.
- **Q2:** Owner supplies the Web3Forms key (blocks CA-05, CA-06, CA-09 with real key).
- **Q2 is open:** key blocked on the owner.
- **Q3:** Confirm JSON response shape and CORS for `fetch` from the live origin (to verify at first live test).
