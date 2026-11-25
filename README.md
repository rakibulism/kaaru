# Kaaru

A design system you can wear in any style.

Kaaru is a design system, component library, font packs, icon setups and agent skills, published to npm under `@kaaru`. Components carry the behavior; each project brings its own theme, so apps share structure without sharing a look.

## Packages

| Package | What it holds | Status |
|---|---|---|
| `@kaaru/tokens` | Color, type, space, radius and motion as StyleX vars | Base set in place |
| `@kaaru/themes` | Full token sets, one per look | Not started |
| `@kaaru/ui` | Components, behavior first, styled only through tokens | Not started |
| `@kaaru/fonts` | Open-license fonts with ready-to-use setup | Not started |
| `@kaaru/icons` | Icon setup helpers and agent prompts | Not started |
| `@kaaru/skills` | Agent skills, added with `npx @kaaru/skills add <name>` | CLI in place, no skills yet |

## Rules every package follows

- Flat surfaces. No shadows or glows; floating pieces get a 1px line.
- Every card has a title and a subtitle, with gutters between cards.
- Icons come from Hugeicons.
- Works at every width from 375 to 1440.
- Fonts are only shipped when their license allows redistribution.

## Develop

```bash
pnpm install
pnpm dev
```

The docs site runs on http://localhost:3272.

| Command | What it does |
|---|---|
| `pnpm dev` | Builds `@kaaru/tokens`, then starts the docs site |
| `pnpm build:packages` | Builds every package into `dist/` |
| `pnpm typecheck` | Typechecks every package and the docs site |
| `pnpm changeset` | Records a version bump for the next release |
| `pnpm release` | Builds and publishes changed packages to npm |

## Using the tokens

StyleX vars have to be imported from the `.stylex` file itself:

```ts
import * as stylex from "@stylexjs/stylex"
import { color, space } from "@kaaru/tokens/tokens.stylex"

const styles = stylex.create({
  card: { padding: space.s5, borderColor: color.line },
})
```

The app needs the StyleX Babel and PostCSS plugins, with `@kaaru/*` added to `transpilePackages`. `apps/docs` shows the full setup.

---

Made by [Rakibul Islam](https://rakibulism.space).
