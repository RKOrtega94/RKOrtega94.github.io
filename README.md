# rkortega_dev

Personal portfolio of RKOrtega94. Live at https://rkortega94.github.io.

## Stack

- Astro 7 (`astro ^7.5.1`), static output
- `@astrojs/sitemap` (i18n: es-EC, en-US)
- Astro Fonts API: IBM Plex Sans and IBM Plex Mono (fontsource)
- Node `>=22.23.4`, npm

## i18n and content

- Spanish (default) at `/`, English at `/en/`. Both render `src/components/Home.astro`.
- UI strings: `src/i18n/ui.ts`.
- Content: `src/data/profile.ts` (es) and `src/data/profile.en.ts` (en). Change both.
- Every claim in `src/data/profile.ts` needs a source row in `docs/evidence.md`.

## Structure

```
src/
  assets/
    icons/      official tech SVGs
    diagrams/   generated PNGs (do not edit)
  components/   Home.astro and sections
  data/         profile content (es, en)
  i18n/         UI strings, content/lang helpers
  layouts/
  lib/          icon mapping
  pages/
  styles/
scripts/diagrams/  diagram generator (generate.py, requirements.txt)
docs/              evidence, SDD workflow, specs, templates
```

## Commands

| Command | Action |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server |
| `npm run build` | Static build to `dist/` |
| `npm run preview` | Preview the build |
| `npm run diagrams` | Regenerate `src/assets/diagrams/<id>.<lang>.png` |

`npm run diagrams` needs Graphviz (`dot`) and a venv at `scripts/diagrams/.venv` with `scripts/diagrams/requirements.txt` installed. The PNGs are generated: edit `scripts/diagrams/generate.py` and re-run.

## Deploy

Push to `main` runs `.github/workflows/deploy.yml` and publishes to GitHub Pages. No manual step.

## Contributing

Workflow: `docs/SDD.md`. Project rules: `CLAUDE.md`.
