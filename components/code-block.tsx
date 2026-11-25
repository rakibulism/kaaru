import * as stylex from "@stylexjs/stylex"

export function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <pre aria-label={label} tabIndex={0} {...stylex.props(styles.pre)}>
      <code>{code}</code>
    </pre>
  )
}

const styles = stylex.create({
  pre: {
    margin: 0,
    padding: 16,
    overflowX: "auto",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--k-line)",
    borderRadius: 12,
    backgroundColor: "var(--k-surface)",
    fontFamily: "var(--font-mono), ui-monospace, monospace",
    fontSize: 12,
    lineHeight: 1.65,
    color: "var(--k-text)",
  },
})
