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
  figure: { margin: 0, fontSize: 44, fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1, fontVariantNumeric: "tabular-nums", color: "#111214" },
  note: { margin: 0, fontSize: 14, lineHeight: 1.4, color: "#5D5F66" },
})
