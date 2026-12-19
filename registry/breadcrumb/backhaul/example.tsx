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
  page: { padding: 24, backgroundColor: "#F5F5F7", color: "#0C0C0E" },
})
