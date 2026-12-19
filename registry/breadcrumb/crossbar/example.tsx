import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Breadcrumb } from "./component"

const PHONE = "@media (max-width: 720px)"

export default function Example() {
  return (
    <div {...stylex.props(s.page)}>
      <Breadcrumb {...sample} />
    </div>
  )
}

const s = stylex.create({
  page: { padding: { default: 24, [PHONE]: 16 }, backgroundColor: "#161616", color: "#E6E6E6" },
})
