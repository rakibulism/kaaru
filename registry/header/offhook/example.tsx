import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Header } from "./component"

export default function Example() {
  return (
    <div {...stylex.props(styles.canvas)}>
      <Header {...sample} />
    </div>
  )
}

const styles = stylex.create({
  canvas: { padding: 24, backgroundColor: "#EEEDE8" },
})
