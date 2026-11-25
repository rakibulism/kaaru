import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Card } from "./component"

export default function Example() {
  return (
    <Card title={sample.title} subtitle={sample.subtitle} action={sample.action}>
      <div>
        <p {...stylex.props(styles.figure)}>{sample.figure}</p>
        <p {...stylex.props(styles.note)}>{sample.note}</p>
      </div>
    </Card>
  )
}

const styles = stylex.create({
  figure: { margin: 0, fontSize: 44, fontWeight: 300, letterSpacing: "-0.035em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  note: { margin: 0, marginTop: 10, fontSize: 13, lineHeight: 1.5, color: "#5A5A5A" },
})
