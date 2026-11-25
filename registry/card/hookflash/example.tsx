import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Card } from "./component"

export default function Example() {
  return (
    <div {...stylex.props(styles.canvas)}>
      <Card title={sample.title} subtitle={sample.subtitle} action={sample.action}>
        <div {...stylex.props(styles.body)}>
          <p {...stylex.props(styles.figure)}>{sample.figure}</p>
          <p {...stylex.props(styles.note)}>{sample.note}</p>
        </div>
      </Card>
    </div>
  )
}

const styles = stylex.create({
  canvas: { padding: 16, backgroundColor: "#F4EAE5" },
  body: { display: "grid", gap: 10 },
  figure: { margin: 0, fontSize: 56, fontWeight: 250, letterSpacing: "-0.035em", lineHeight: 1, fontVariantNumeric: "tabular-nums", color: "#1E1214" },
  note: { margin: 0, fontSize: 14, lineHeight: 1.5, color: "#5E4A4C" },
})
