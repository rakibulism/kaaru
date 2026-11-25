"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { TabBar } from "./component"

export default function Example() {
  const [active, setActive] = useState(sample.activeId)
  return (
    <div {...stylex.props(styles.aura)}>
      <TabBar {...sample} activeId={active} onSelect={setActive} />
    </div>
  )
}

const styles = stylex.create({
  aura: {
    padding: 12,
    backgroundColor: "#F4EAE5",
    backgroundImage: "radial-gradient(80% 200% at 80% 100%, #F0508A73, transparent 72%), radial-gradient(70% 200% at 10% 0%, #FFC85740, transparent 72%)",
  },
})
