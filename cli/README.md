# kaaru

Add Kaaru components to your project with one command.

Kaaru is a component library for AI agents. Each part of an interface (sidebar, top bar, KPI tile, table, gauge, heatmap and 18 more categories) comes in many looks that all take the same props. An agent, or you, picks the look that fits and copies it in. Swapping one look for another never touches your data.

Browse every component: **https://kaaru-components-lib.vercel.app** · Source: [github.com/rakibulism/kaaru](https://github.com/rakibulism/kaaru)

## Use

```bash
npx kaaru list
```

```bash
npx kaaru list gauge
```

```bash
npx kaaru search dark gauge
```

```bash
npx kaaru info balance/multiplex
```

```bash
npx kaaru add sidebar/hookflash kpi/hookflash
```

`search` finds variants by name, project, look (light, dark, compact…), typeface or use. Add `--json` for a machine-readable list with each result's `add` command, and `--limit <n>` to show more than 20.

`add` copies each component and its category's shared props into `components/kaaru/<category>/`, then prints the dependencies to install. Run it again with `--force` to overwrite files you already have.

| Option | What it does |
|---|---|
| `--dir <folder>` | Copy into another folder instead of `components/kaaru` |
| `--registry <url or folder>` | Use another registry, such as a local build (also `KAARU_REGISTRY`) |
| `--force` | Overwrite existing files |
| `--limit <n>` | How many search results to show (default 20) |
| `--json` | Print search results as JSON |

## What the components need

- React 19 and StyleX, with the StyleX Babel and PostCSS plugins set up in your app.
- Icons from Hugeicons (`@hugeicons/react`, `@hugeicons/core-free-icons`). Some charts use `d3-shape`.
- Each component inherits your app's font. `npx kaaru info` names the typeface it was designed with.

## For agents

Read https://kaaru-components-lib.vercel.app/llms.txt for every category's props and every variant's look, tags and "use when" notes. The same data is in `/registry.json`.

## License

Apache-2.0. See `LICENSE` and `NOTICE`.

Made by [Rakibul Islam](https://rakibulism.space).
