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
  figure: { margin: 0, fontSize: 40, fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums", color: "#F4F4F6" },
  note: { margin: 0, fontSize: 13, lineHeight: 1.45, color: "#A6A6B0" },
})
