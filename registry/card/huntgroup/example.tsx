import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Card } from "./component"

/** "87.6%" → "87" + ".6%": the tail drops to half size, as on every Huntgroup figure. */
const [main] = sample.figure.split(/(?=[.%])/, 2)

export default function Example() {
  return (
    <Card title={sample.title} subtitle={sample.subtitle} action={sample.action}>
      <p {...stylex.props(styles.figure)}>
        {main}
        <span {...stylex.props(styles.tail)}>{sample.figure.slice(main.length)}</span>
      </p>
      <p {...stylex.props(styles.note)}>{sample.note}</p>
    </Card>
  )
}

const styles = stylex.create({
  figure: { margin: 0, fontSize: 56, fontWeight: 300, letterSpacing: "-0.04em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  tail: { fontSize: "0.5em", color: "#5F6267", letterSpacing: "-0.01em" },
  note: { margin: 0, marginTop: 12, fontSize: 13, lineHeight: 1.4, color: "#5F6267" },
})
