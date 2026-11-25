"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { TabBar } from "./component"

export default function Example() {
  const [active, setActive] = useState(sample.activeId)
  return (
    <div {...stylex.props(styles.canvas)}>
      <TabBar {...sample} activeId={active} onSelect={setActive} />
    </div>
  )
}

const styles = stylex.create({
  canvas: { paddingInline: 14, paddingBlock: 12, backgroundColor: "#EEEDE8" },
})
