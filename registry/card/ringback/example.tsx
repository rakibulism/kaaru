import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Card } from "./component"

export default function Example() {
  return (
    <Card title={sample.title} subtitle={sample.subtitle} action={sample.action}>
      <div {...stylex.props(styles.tile)}>
        <p {...stylex.props(styles.figure)}>{sample.figure}</p>
        <p {...stylex.props(styles.note)}>{sample.note}</p>
      </div>
    </Card>
  )
}

const styles = stylex.create({
  tile: { display: "grid", gap: 6, padding: 18, borderRadius: 20, backgroundColor: "#FFFFFF" },
  figure: { margin: 0, fontSize: 40, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1 },
  note: { margin: 0, fontSize: 12, color: "#5F646C" },
})
