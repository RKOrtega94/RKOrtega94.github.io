# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

`rkortega_dev`: personal portfolio, static site on GitHub Pages (`https://rkortega94.github.io`). Astro 7 (`astro ^7.5.1`), npm, Node `>=22.23.4`, TypeScript strict. Integrations: `@astrojs/sitemap` (per-locale) and the Astro Fonts API (IBM Plex Sans/Mono via fontsource, in `astro.config.mjs`). Read `AGENTS.md` (Astro's own guide links). `README.md` is the project overview (stack, structure, commands); keep it in sync with this file.

## Commands
```bash
npm run dev      # dev server (agents: `npx astro dev --background`, then `astro dev stop|status|logs`)
npm run build    # static build to dist/ (only check available: no test runner, no `@astrojs/check`)
npm run preview
npm run diagrams # regenerates src/assets/diagrams/<id>.<lang>.png (work-card diagrams); needs Graphviz `dot` + venv scripts/diagrams/.venv (requirements.txt)
```
Diagram PNGs are generated: edit scripts/diagrams/generate.py and re-run, never the PNGs. Its palette is hardcoded from src/styles/global.css tokens (generate.py:22-23): change both together.
- Deploy: every push to `main` runs `.github/workflows/deploy.yml` (`withastro/action@v6` -> `actions/deploy-pages@v5`). There is no staging; merging to `main` publishes.
- If `api.fontsource.org` is unreachable the build still succeeds with fallback fonts; that is not a code bug.

## Architecture
- One-page site, two routes: `src/pages/index.astro` (es) and `src/pages/en/index.astro` (en) both render `src/components/Home.astro`, which composes the section components inside `src/layouts/Base.astro`. Add a section by creating a component and adding it to `Home.astro` (and a nav key in `ui.ts` if it needs an anchor).
- Data flow: `src/i18n/ui.ts` imports both profile files as namespaces and exports `content = { es, en }` and `getLang(locale)` (`'en'` -> en, anything else -> `es`). Each section does `content[getLang(Astro.currentLocale)]` and `ui[lang]`. Section order is set in `Home.astro`; new section = component + entry there + data in both profile files (+ strings in `ui.ts`). No props are passed from `Home.astro`; the locale comes from the route.
- `src/data/profile.en.ts` is not a full copy: `solutions`, `apps`, `projects`, `experience` are derived from the Spanish data (`es.x.map(...)` merged with English text keyed by `id`/`name`). Structural fields (ids, stack, links, images) are edited only in `profile.ts`; `profile.en.ts` holds translations. A new item in `profile.ts` needs a matching key in the English text map or its English fields come out `undefined`.
- `Base.astro` owns all `<head>` SEO: canonical, `hreflang` alternates, Open Graph (`public/og.png`), schema.org `Person` JSON-LD, Fonts, and the inline language-redirect script.
- Images: icons are official SVGs in `src/assets/icons/` (mostly Simple Icons; see Tech icons below) and app screenshots in `src/assets/apps/<app>/`, loaded with `import.meta.glob` and resolved by file name (`Hero.astro` moons, `src/lib/icons.ts`, `Solutions.astro`). Stack group keys differ per language (`'Frontend y móvil'` vs `'Frontend and mobile'`) and `profile.en.ts` maps them by hand. `Hero.astro` shows `src/assets/avatar.{jpg,png,webp}` only if the file exists.
- Styling: plain CSS, tokens in `src/styles/global.css`; palette and contrast ratios documented in `docs/design/palette.md` (Spanish).

## Astro: official docs only
- Before writing Astro code, use the `astro` skill (`.claude/skills/astro/`, rules extracted from docs.astro.build with sources) and, for anything not there, the Astro Docs MCP (`mcp__astro-docs__search_astro_docs`, `.mcp.json`). Never rely on memory: models know older Astro APIs.
- Design skills (local only, gitignored; copied from omniweb): `unslop` (direction: exact, technical, sober; one UI accent cyan; amber only for the `//` section signature), `design-taste-frontend`, `impeccable`, `ui-ux-pro-max`.
- i18n: Astro i18n, `es` default at `/`, `en` at `/en/` (both pages render `src/components/Home.astro`). UI strings in `src/i18n/ui.ts`; content in `src/data/profile.ts` (es) and `src/data/profile.en.ts` (en, same exports): change both. Browser language detection is a client script in `src/layouts/Base.astro` (GitHub Pages has no server).
- Fonts: Astro Fonts API (`astro.config.mjs:10-13`), IBM Plex Sans/Mono via fontsource, CSS vars `--font-sans` / `--font-mono`. No `<link>` font tags.
- Tech icons: official SVG only in src/assets/icons/ (never text or hand-drawn stand-ins), mapped in src/lib/icons.ts: name -> slug in `slugs`, brand hex in `brand`, `adjust` entry if contrast < 3:1 on --surface. scripts/diagrams/generate.py reads the same folder.
- Markup: `semantic-html` skill. Visual direction: `frontend-design`. UI review: `web-design-guidelines`.

## Content: no assumptions
- Every claim in `src/data/profile.ts` needs a source row in `docs/evidence.md`; no source, no claim. Its source paths are relative to `/mnt/datos/proyectos/` on the owner's machine; if they are unreachable, ask instead of assuming. Never invent metrics, dates, employers or production status.
- Recruiter-style review: `tech-resume-optimizer` skill, checked against `docs/evidence.md`.

## Memory and tools
- **engram** (`mem_*`, project `rkortega_dev`): `mem_search` at start, `mem_save` per decision, `mem_session_summary` at close.
- **graphify**: graph in `graphify-out/` (ignored by git; `.claude/` excluded via `.graphifyignore`). Rules below.
- Plugins (project scope, `.claude/settings.json`): superpowers, ponytail, caveman.

## Multi-agent SDD orchestration
Agents live in `.claude/agents/`; the main session runs as `sdd-orchestrator` (`.claude/settings.json`: `"agent": "sdd-orchestrator"`). Subagents cannot spawn subagents, so only the main-session orchestrator delegates.

| Agent | Model | Role | Tools |
|---|---|---|---|
| `sdd-orchestrator` | inherit | think, architecture, delegate, decide | Agent(sdd-explorer, sdd-implementer, sdd-reviewer), Read, Grep, Glob, TodoWrite, Skill, ToolSearch, Claude in Chrome (mcp__claude-in-chrome__*) |
| `sdd-implementer` | sonnet | write specs/code/tests/docs, run checks | Read, Write, Edit, Grep, Glob, Bash, TodoWrite |
| `sdd-explorer` | haiku | explore/read/extract, strictly read-only | Read, Grep, Glob (`permissionMode: plan`) |
| `sdd-reviewer` | fable | review: spec compliance, then quality; reports findings, never edits | Read, Grep, Glob, Bash (git diff/log/status, targeted tests) |
| `sdd-qa` | sonnet | on demand: verifies a change by writing tests under `src/test` and running them plus regression | Read, Write, Edit, Grep, Glob, Bash |

Extra tools granted at install time are listed in each agent file. Preloaded skills: implementer `astro, frontend-design, semantic-html`; reviewer `astro, semantic-html, web-design-guidelines`; QA `backend-qa, astro`. All agents have `mcp__astro-docs__search_astro_docs`.

Rules (complement the SDD workflow in `docs/SDD.md`):
1. The orchestrator thinks, decides and coordinates; the implementer writes; the explorer reads; the reviewer reviews and never edits; QA (only when the user asks) writes and runs tests, never production code.
2. Delegation is explicit and by responsibility: goal, scope, files, acceptance criteria, expected output.
3. Reading tasks go to the explorer first; implementation to the implementer first.
4. Architectural decisions stay with the orchestrator. The implementer and the reviewer report inconsistencies instead of resolving them.
5. No agent assumes a task is done without verifying results (tests, diffs).
6. Agents return structured results (files with `path:line`, checks run, open issues).
7. Keep traceability requirement -> spec -> implementation -> test.
8. Two gates before implementation: (a) the user approves SPEC and PLAN; (b) a separate, explicit authorization to implement. Approving documents is not authorization to implement.
9. One build/test run at a time across all agents; agents running in parallel with a run must be told not to run builds or tests.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, use the graph before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. For a precise structural lookup, run a terse `file:line` command — `graphify def NAME`, `graphify callers NAME` / `graphify callees NAME` (add `--depth 3` for callers of callers), `graphify chain FROM TO`, `graphify importers FILE`, `graphify tests NAME`, or `graphify outline FILE`; `callers` already cross-checks with rg, so do not grep again to confirm. Use `graphify query "<question>"` for a broad question about how a feature spans files. Read raw files only for the lines these commands point to. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
