import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { SearchBar } from "./component"

const PHONE = "@media (max-width: 860px)"

/** The field on the surface it sits on in the source. */
export default function Example() {
  return (
    <div {...stylex.props(styles.page)}>
      <SearchBar {...sample} />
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
    backgroundColor: "#0B5E78",
    backgroundImage: "linear-gradient(110deg, #07465A 0%, #0B5E78 55%, #17809C 100%)",
  },
})
