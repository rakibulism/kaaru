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
  figure: { margin: 0, fontSize: 30, letterSpacing: "-0.02em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  note: { margin: 0, marginTop: 8, fontSize: 12, lineHeight: 1.5, color: "#8a857d" },
})
