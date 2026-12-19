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
  page: {
    paddingBlock: 24,
    paddingInline: { default: 32, "@media (max-width: 639px)": 16 },
    backgroundColor: "#dadce0",
    color: "#0f1114",
  },
})
