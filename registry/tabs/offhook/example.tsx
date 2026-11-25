"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Tabs } from "./component"

export default function Example() {
  const [value, setValue] = useState(sample.value)
  return (
    <div {...stylex.props(styles.canvas)}>
      <Tabs {...sample} value={value} onChange={setValue} />
    </div>
  )
}

const styles = stylex.create({
  canvas: { padding: 24, backgroundColor: "#EEEDE8" },
})
