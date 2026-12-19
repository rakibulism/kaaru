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
    display: "flex",
    paddingTop: 20,
    paddingBottom: 18,
    paddingInline: { default: 24, "@media (max-width: 640px)": 16 },
    backgroundColor: "#FFFFFF",
    backgroundImage:
      "radial-gradient(52% 90% at 94% 0%, #DFEAFC 0%, rgba(223, 234, 252, 0) 72%), radial-gradient(42% 75% at 6% 0%, #EEF4FE 0%, rgba(238, 244, 254, 0) 70%)",
    color: "#2A3342",
  },
})
