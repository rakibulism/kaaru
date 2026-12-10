import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Card } from "./component"

export default function Example() {
  return (
    <Card title={sample.title} subtitle={sample.subtitle} action={sample.action}>
      <div {...stylex.props(styles.tile)}>
        <span {...stylex.props(styles.figure)}>{sample.figure}</span>
        <span {...stylex.props(styles.note)}>{sample.note}</span>
      </div>
    </Card>
  )
}

const styles = stylex.create({
  tile: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    paddingBlock: 14,
    paddingInline: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42, 51, 66, 0.075)",
    borderRadius: 12,
  },
  figure: { fontSize: 28, fontWeight: 500, letterSpacing: "-0.025em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" },
  note: { fontSize: 12, lineHeight: 1.4, color: "#6E7480" },
})
