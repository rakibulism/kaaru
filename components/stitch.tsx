import * as stylex from "@stylexjs/stylex"

/** Kaaru's divider: a running stitch instead of a solid rule. */
export function Stitch() {
  return <hr {...stylex.props(styles.stitch)} />
}

const styles = stylex.create({
  stitch: {
    height: 1,
    marginBlock: 32,
    borderWidth: 0,
    backgroundImage: "linear-gradient(to right, var(--k-line-strong) 55%, transparent 55%)",
    backgroundSize: "9px 1px",
    backgroundRepeat: "repeat-x",
  },
})
