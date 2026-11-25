<img src="public/brand/kaaru-icon.svg" width="56" height="56" alt="Kaaru">

# Kaaru

Components for AI agents.

Every part (sidebar, table, line chart…) comes in many looks that share one set of props. An agent reads the manifest, picks the look that fits the brief, and adds it with one command. Because every variant in a category takes the same props, swapping one look for another never touches the data.

## How an agent uses it

1. Read `/llms.txt` (one page) or `/registry.json` (machine-readable) on the catalog site.
2. Pick a variant by its tags (light or dark, density, style) and its "use when" notes.
3. Add it:

```bash
npx kaaru add sidebar/paper kpi/paper chart-line/paper
```

That copies each component and its category's props into `components/kaaru/<category>/` and prints the dependencies to install. Variants are React + StyleX, with icons from Hugeicons and charts drawn in SVG.

## What's in the library

15 categories, 2 variants each so far (Paper: light and compact; Night: dark and roomy). They're placeholders that prove the system; real components from shipped projects replace them category by category.

| Group | Categories |
|---|---|
| Layout | Sidebars, Page headers, Cards |
| Navigation | Tabs, Filter bars |
| Data | KPI tiles, Tables, Lists |
| Charts | Line, Area, Bar, Donut, Sparklines |
| Feedback | Dialogs, Empty states |

## Repo layout

```
registry/
  categories.json            order, titles and groups
  <category>/_contract.ts    the props every variant takes, plus sample data
  <category>/<variant>/
    component.tsx            the component (what gets copied)
    example.tsx              renders it with sample data (catalog only)
    meta.json                description, use when, tags, dependencies, preview size
scripts/build-registry.mjs   writes registry.json, llms.txt, r/*.json and the catalog index
cli/                         the `kaaru` npm package (list, info, add)
app/                         the catalog site
```

`registry/README.md` has the rules every variant follows.

## Brand

The mark is a K pieced together like patchwork: the stem and upper arm in the text color, the lower arm as the swapped-in piece in thread red (`#e0603f`). It stands for what Kaaru does: one shape, parts you can swap.

| File | Use |
|---|---|
| `public/brand/kaaru-icon.svg` | App icon on a dark tile (also the favicon, `app/icon.svg`) |
| `public/brand/kaaru-icon-512.png` | 512px PNG of the icon |
| `public/brand/kaaru-mark-ink.svg` | Mark alone, for light backgrounds |
| `public/brand/kaaru-mark-light.svg` | Mark alone, for dark backgrounds |
| `app/apple-icon.png` | 180px home-screen icon |

## Adding a variant

1. Create `registry/<category>/<name>/` with `component.tsx`, `example.tsx` and `meta.json`.
2. Run `pnpm registry` (or restart `pnpm dev`) to rebuild the manifest.
3. Check it in the catalog at every width.

## Develop

```bash
pnpm install
pnpm dev
```

The catalog runs on http://localhost:3272.

| Command | What it does |
|---|---|
| `pnpm dev` | Builds the registry, then starts the catalog |
| `pnpm registry` | Rebuilds the manifest, `llms.txt` and the per-variant files |
| `pnpm build` | Production build of the catalog |
| `pnpm typecheck` | Typechecks the catalog and every variant |

Test the CLI against the local registry without publishing:

```bash
node cli/bin/kaaru.js add sidebar/paper --registry ./public
```

---

Made by [Rakibul Islam](https://rakibulism.space).
