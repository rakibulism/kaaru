"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Tabs } from "./component"

export default function Example() {
  const [value, setValue] = useState(sample.value)
  return (
    <div {...stylex.props(styles.aura)}>
      <Tabs {...sample} value={value} onChange={setValue} />
    </div>
  )
}

const styles = stylex.create({
  aura: {
    padding: 16,
    backgroundColor: "#F4EAE5",
    backgroundImage: "radial-gradient(50% 200% at 20% 0%, #FF8A5C80, transparent 72%), radial-gradient(50% 200% at 90% 100%, #FFC24B80, transparent 70%)",
  },
})
