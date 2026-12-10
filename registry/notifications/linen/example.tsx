import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Notifications } from "./component"

export default function Example() {
  return (
    <div {...stylex.props(styles.frame)}>
      <Notifications {...sample} />
    </div>
  )
}

const styles = stylex.create({
  frame: { boxSizing: "border-box", display: "flex", justifyContent: "center", width: "100%", padding: 24, backgroundColor: "#F5F5F6" },
})
