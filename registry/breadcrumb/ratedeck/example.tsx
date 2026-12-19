import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Breadcrumb } from "./component"

const PHONE = "@media (max-width: 860px)"

export default function Example() {
  return (
    <div {...stylex.props(s.page)}>
      <Breadcrumb {...sample} />
    </div>
  )
}

const s = stylex.create({
  page: {
    paddingTop: { default: 28, [PHONE]: 16 },
    paddingBottom: { default: 28, [PHONE]: 20 },
    paddingInline: { default: 32, [PHONE]: 16 },
    backgroundColor: "#0B5E78",
    backgroundImage: "linear-gradient(110deg, #07465A 0%, #0B5E78 55%, #17809C 100%)",
    color: "#FFFFFF",
  },
})
