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

`source` names the repo the component was ported from. `fonts` names the typeface the look was designed with; components inherit the app's font, so load it in the app to match the original.

Variants are named after their source project (`sidebar/hookflash`). A second variant from the same project gets a suffix that says what it is (`list/trunkcall-activity`).

## License

Every component here is Apache-2.0 (see the repo's `LICENSE` and `NOTICE`). The registry build adds a one-line license header to each file served for `npx kaaru add`, so copied components keep their attribution. Don't add the header to source files yourself.
