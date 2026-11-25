import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Card } from "./component"

export default function Example() {
  return (
    <Card title={sample.title} subtitle={sample.subtitle} action={sample.action}>
      <p {...stylex.props(styles.figure)}>{sample.figure}</p>
      <p {...stylex.props(styles.note)}>{sample.note}</p>
    </Card>
  )
}

const styles = stylex.create({
  figure: { margin: 0, fontSize: 56, fontWeight: 300, letterSpacing: "-0.045em", lineHeight: 0.95, fontVariantNumeric: "tabular-nums" },
  note: { margin: 0, marginTop: 10, fontSize: 13, lineHeight: 1.45, color: "#6B6B70" },
})
