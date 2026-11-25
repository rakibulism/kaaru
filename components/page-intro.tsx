import * as stylex from "@stylexjs/stylex"

export function PageIntro({ eyebrow, title, children }: { eyebrow?: React.ReactNode; title: string; children?: React.ReactNode }) {
  return (
    <header {...stylex.props(styles.root)}>
      {eyebrow ? <div {...stylex.props(styles.eyebrow)}>{eyebrow}</div> : null}
      <h1 {...stylex.props(styles.title)}>{title}</h1>
      {children ? <div {...stylex.props(styles.lead)}>{children}</div> : null}
    </header>
  )
}

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column", gap: 10, maxWidth: 720, marginBottom: 28 },
  eyebrow: { fontSize: 13, color: "var(--k-muted)" },
  title: {
    margin: 0,
    fontSize: "clamp(34px, 5vw, 52px)",
    fontWeight: 300,
    letterSpacing: "-0.035em",
    lineHeight: 1.02,
  },
  lead: { fontSize: 15, lineHeight: 1.55, color: "var(--k-muted)", textWrap: "pretty" },
})
