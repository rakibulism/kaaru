import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Pagination } from "./component"

const PHONE = "@media (max-width: 860px)"

export default function Example() {
  return (
    <div {...stylex.props(styles.page)}>
      {/* On a white card, where the look's quiet pills and gray discs sit. */}
      <div {...stylex.props(styles.card)}>
        <Pagination {...sample} />
      </div>
    </div>
  )
}

const styles = stylex.create({
  page: {
    boxSizing: "border-box",
    width: "100%",
    minHeight: "100%",
    paddingBlock: 32,
    paddingInline: { default: 32, [PHONE]: 16 },
    backgroundColor: "#EEEEED",
    backgroundImage: "radial-gradient(120% 90% at 50% 38%, #E6E7E8 0%, #EEEEED 48%, #F5F5F4 100%)",
    color: "#232322",
    fontFamily: "var(--font-outfit), Outfit, ui-sans-serif, system-ui, -apple-system, sans-serif",
    fontSize: 14,
  },
  card: { padding: 20, borderRadius: 20, backgroundColor: "#FFFFFF" },
})
