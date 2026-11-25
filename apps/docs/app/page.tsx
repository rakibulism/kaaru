import * as stylex from "@stylexjs/stylex"
import { color, font, radius, space, text, weight } from "@kaaru/tokens/tokens.stylex"

import { packages, site } from "./content"

export default function Overview() {
  return (
    <main {...stylex.props(styles.main)}>
      <header {...stylex.props(styles.header)}>
        <h1 {...stylex.props(styles.title)}>{site.name}</h1>
        <p {...stylex.props(styles.pitch)}>{site.pitch}</p>
        <p {...stylex.props(styles.description)}>{site.description}</p>
      </header>

      <section aria-labelledby="packages" {...stylex.props(styles.section)}>
        <h2 id="packages" {...stylex.props(styles.sectionTitle)}>
          Packages
        </h2>
        <ul {...stylex.props(styles.grid)}>
          {packages.map((pkg) => (
            <li key={pkg.name} {...stylex.props(styles.card)}>
              <h3 {...stylex.props(styles.cardTitle)}>{pkg.title}</h3>
              <p {...stylex.props(styles.cardSubtitle)}>{pkg.subtitle}</p>
              <div {...stylex.props(styles.cardFoot)}>
                <code {...stylex.props(styles.code)}>{pkg.name}</code>
                <span {...stylex.props(styles.status)}>{pkg.status}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

const styles = stylex.create({
  main: {
    maxWidth: 1120,
    marginInline: "auto",
    paddingBlock: { default: space.s8, "@media (min-width: 768px)": space.s12 },
    paddingInline: { default: space.s4, "@media (min-width: 768px)": space.s8 },
    display: "flex",
    flexDirection: "column",
    gap: space.s10,
  },
  header: { display: "flex", flexDirection: "column", gap: space.s2, maxWidth: 640 },
  title: { margin: 0, fontSize: text.x3, fontWeight: weight.semibold, letterSpacing: "-0.02em", lineHeight: 1.1 },
  pitch: { margin: 0, fontSize: text.xl, color: color.text, textWrap: "balance" },
  description: { margin: 0, fontSize: text.lg, lineHeight: 1.55, color: color.textMuted, textWrap: "pretty" },
  section: { display: "flex", flexDirection: "column", gap: space.s4 },
  sectionTitle: {
    margin: 0,
    fontSize: text.sm,
    fontWeight: weight.medium,
    color: color.textMuted,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },
  grid: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gap: space.gutter,
    gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
  },
  card: {
    display: "flex",
    flexDirection: "column",
    gap: space.s1,
    padding: space.s5,
    backgroundColor: color.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.line,
    borderRadius: radius.lg,
  },
  cardTitle: { margin: 0, fontSize: text.lg, fontWeight: weight.semibold },
  cardSubtitle: { margin: 0, fontSize: text.md, lineHeight: 1.5, color: color.textMuted },
  cardFoot: {
    marginTop: space.s4,
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.s2,
  },
  code: { fontFamily: font.mono, fontSize: text.sm, color: color.text },
  status: { fontSize: text.sm, color: color.textFaint, fontVariantNumeric: "tabular-nums" },
})
