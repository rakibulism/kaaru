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
    backgroundColor: "#ECEFEC",
    backgroundImage: "radial-gradient(circle at 1px 1px, #D3D9D4 1px, transparent 1.4px)",
    backgroundSize: "16px 16px",
  },
  surface: {
    boxSizing: "border-box",
    display: "flex",
    width: "100%",
    minWidth: 0,
    padding: 20,
    borderRadius: 28,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E0E5E1",
  },
})
