import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Breadcrumb } from "./component"

const SMALL = "@media (max-width: 560px)"

export default function Example() {
  return (
    <div {...stylex.props(s.page)}>
      <Breadcrumb {...sample} />
    </div>
  )
}

const s = stylex.create({
  page: {
    padding: { default: 32, [SMALL]: 22 },
    borderRadius: 28,
    backgroundColor: "#1c3f78",
    backgroundImage:
      "linear-gradient(90deg, rgba(8,14,30,0.62) 0%, rgba(8,14,30,0.40) 60%, rgba(8,14,30,0.22) 100%), linear-gradient(0deg, rgba(8,14,30,0.40) 0%, transparent 60%), linear-gradient(135deg, #6a80d4 0%, #3b50be 100%)",
    color: "#ffffff",
  },
})
