# Registry

Every component in Kaaru lives here as `registry/<category>/<variant>/`.

## A category

- `_contract.ts` holds the props type every variant in the category takes, plus `sample` data. Variants in a category are interchangeable: same props, different look.

## A variant

| File | Copied into projects | What it is |
|---|---|---|
| `component.tsx` | yes | The component. Imports its props from `../_contract`. Named export in PascalCase (`Sidebar`, `Kpi`, `LineChart`…). |
| `example.tsx` | no | Default export that renders the component with `sample`. The catalog renders this. |
| `meta.json` | as manifest | Title, description, when to use, tags, dependencies, preview size. |

## Rules for a variant

1. **Self-contained style.** Every color, size and radius is a literal inside the variant's own `stylex.create`. No shared theme import, so the variant looks the same wherever it lands.
2. **Only the contract.** Props come from `_contract.ts`; never add a prop only one variant understands.
3. **Flat.** No box-shadow, text-shadow, drop-shadow or glow. Floating pieces get a 1px line.
4. **Hugeicons only** (`@hugeicons/react` + `@hugeicons/core-free-icons`).
5. **Cards have a heading and a subtitle**, each on its own line.
6. **Charts are hand-drawn SVG** (`d3-shape` for paths), hairline marks, with a tooltip or legend. Text never takes a series color.
7. **People get photos**, never initials circles.
8. **Works from 375 to 1440.** Use the container or the viewport, never a fixed width that spills.
9. **Accessible.** Real buttons, labels, focus rings, `aria-current`/`aria-selected`, keyboard support where it applies.
10. `"use client"` only when the variant has state or handlers.

## meta.json

```json
{
  "title": "Hookflash",
  "description": "One line on the look and feel.",
  "useWhen": ["…"],
  "avoidWhen": ["…"],
  "tags": { "theme": "light", "density": "compact", "style": ["flat", "hairline"] },
  "dependencies": ["@stylexjs/stylex", "@hugeicons/react", "@hugeicons/core-free-icons"],
  "preview": { "width": 1200, "height": 760 },
  "source": "hookflash",
  "fonts": ["Urbanist"]
}
```

`source` names the project the component was ported from. `fonts` names the typeface the look was designed with; components inherit the app's font, so load it in the app to match the original.

Variants are named after their source project (`sidebar/hookflash`). A second variant from the same project gets a suffix that says what it is (`list/trunkcall-activity`).

## Porting components from a project

Most variants come from finished projects. Follow these steps for each new source.

1. **Clone it** into `~/Downloads/dev/cloned4kaaru/<repo>` (a shallow clone is enough). Never edit the source project.
2. **List what fits.** Go through `src/components/**` and match each component to a category in `categories.json`. Typical matches: Nav or Rail to `sidebar`, TopBar to `top-bar`, PageHeader to `header`, TabBar to `tab-bar`, MobileHeader to `mobile-header`, Drawers or Sheets to `drawer`, Kpis to `kpi` (one tile), Attention to `list`, StackedBars to `chart-stacked`, Gauge to `gauge`, Meter to `meter`. Skip what fits nowhere and note it.
3. **No category yet?** Add one only when the component is a real, reusable pattern: write `<category>/_contract.ts` with telecom sample data, then add the category to `categories.json` in the right group. Keep new props optional, so existing variants never break.
4. **Name it.** Use the project's name (`sidebar/hookflash`). A second variant from the same project gets a suffix that says what it is (`list/trunkcall-activity`). **Client work** (a real company's product) is named by its look instead (`route-map/compass`), with no client name, logo or data anywhere: not in the code, `meta.json`, the sample or comments. Set `meta.source` to `client project`.
5. **Port it faithfully.** Keep the layout, sizes, weights, colors, radii, chart drawing and interactions. Swap the data plumbing (stores, context, i18n keys) for the contract's props. Write every color and size as a literal, using the theme the project shows by default. Inline small helpers. Server-only code (projections, data loading) moves into the component.
6. **Apply the house rules on the way in.** Replace shadows and glows with a 1px line, initials with photos, any icon set with Hugeicons. Use US English.
7. **Write `example.tsx` and `meta.json`.** Record the project's typeface in `meta.fonts`, and list every package the component imports in `dependencies`.
8. **Check it.** Run `pnpm registry` and `npx tsc --noEmit`. Open `/<category>/<variant>` in the catalog at every width from 375 to 1440, and measure the rendered size into `meta.preview`. Then run the house-rules scan and `pnpm build`.
9. **Log and push.** Add a line under today's date in the Library section of `CHANGELOG.md`, commit and push. The catalog redeploys and `npx kaaru add` serves the new variant within about 90 seconds. No CLI release is needed.

## License

Every component here is Apache-2.0 (see the repo's `LICENSE` and `NOTICE`). The registry build adds a one-line license header to each file served for `npx kaaru add`, so copied components keep their attribution. Don't add the header to source files yourself.
