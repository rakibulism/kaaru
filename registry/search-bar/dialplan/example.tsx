import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { SearchBar } from "./component"

const PHONE = "@media (max-width: 860px)"

/** The field on the surface it sits on in the source. */
export default function Example() {
  return (
    <div {...stylex.props(styles.page)}>
      <div {...stylex.props(styles.surface)}>
        <SearchBar {...sample} />
      </div>
    </div>
  )
}

const styles = stylex.create({
  page: {
    boxSizing: "border-box",
    width: "100%",
    minHeight: "100%",
    display: "flex",
    alignItems: "center",
    paddingBlock: 24,
    paddingInline: { default: 32, [PHONE]: 16 },
    backgroundColor: "#EEEEED",
    backgroundImage: "radial-gradient(120% 90% at 50% 38%, #E6E7E8 0%, #EEEEED 48%, #F5F5F4 100%)",
  },
  surface: {
    boxSizing: "border-box",
    display: "flex",
    width: "100%",
    minWidth: 0,
    padding: 20,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.62)",
    backdropFilter: "blur(24px) saturate(1.2)",
    WebkitBackdropFilter: "blur(24px) saturate(1.2)",
  },
})
