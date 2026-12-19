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
  page: { padding: 24, backgroundColor: "#F2F1F6", color: "#0B0B0F" },
})
