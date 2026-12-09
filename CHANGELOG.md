# Changelog

Kaaru changes in two ways, and this file keeps them apart.

- **Library**: components, categories and props. These go live when `main` deploys to the catalog, with no release. `npx kaaru add` always serves the latest library. Entries are dated.
- **CLI**: the `kaaru` package on npm and `@rakibulism/kaaru` on GitHub Packages. Released with `pnpm release:cli <patch|minor|major>`, which takes the notes from the **Unreleased** section below.

## CLI

### Unreleased

### 0.2.1 · 2026-12-09

- The npm package links to its source, now public at https://github.com/rakibulism/kaaru, with an issues link for bug reports.

### 0.2.0 · 2026-12-05

- New `kaaru search <words…>`: finds categories and variants by name, project, look (light, dark, compact…), typeface and use, with the same ranking as the catalog's search. When nothing matches every word, it shows the closest results.
- `--limit <n>` (default 20) and `--json` for agents: `npx kaaru search dark gauge --json` returns ids, looks, descriptions and the `add` command for each result.

### 0.1.0 · 2026-12-05

- First release: `kaaru list`, `kaaru info` and `kaaru add`, with `--dir`, `--registry` and `--force`.
- Reads the live catalog at https://kaaru-components-lib.vercel.app.
- Apache-2.0.

## Library

### 2026-12-05

- Search in the catalog: press ⌘K (Ctrl K) or `/`, or use the field in the sidebar. It searches every category and variant by name, project, look (light, dark, compact…), typeface and description, with arrow keys and Enter to open. When no result matches every word, it shows the closest ones.
- New category: route maps, with **Compass**, a hub-centered map with a compass rim you drag to turn.
- Every component is Apache-2.0. Copied files carry a one-line license header, and the license is in `registry.json`, every `r/*.json` and `llms.txt`.
- The catalog is live at https://kaaru-components-lib.vercel.app.

### 2026-11-25

- New optional props: per-row actions in lists, section nav in top bars, a secondary-action handler in drawers and balances, a numeric runway in balances, and a used-of-limit value in live strips. Variants restored the features these unlock, in their source styles.
- 363 variants ported from 22 finished dashboard projects, across 24 categories. 11 categories are new: top bar, mobile header, tab bar, drawer, quick actions, balance, live strip, stacked chart, heatmap, gauge and meter.
- Every sample switched to telecom data. The Paper and Night placeholders were removed.
