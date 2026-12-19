import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Breadcrumb } from "./component"

export default function Example() {
  return (
    <div {...stylex.props(s.page)}>
      <Breadcrumb {...sample} />
    </div>
  )
}

const s = stylex.create({
  page: { padding: 24, backgroundColor: "#EEEEEF", color: "#1B1A1D" },
})
