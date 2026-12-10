import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { StepProgress } from "./component"

export default function Example() {
  return (
    <div {...stylex.props(styles.card)}>
      <StepProgress {...sample} />
    </div>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    width: "100%",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42, 51, 66, 0.075)",
    backgroundColor: "#FFFFFF",
    fontFamily: "inherit",
  },
})
