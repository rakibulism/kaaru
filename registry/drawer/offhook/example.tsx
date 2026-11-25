"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Drawer } from "./component"

export default function Example() {
  const [open, setOpen] = useState(false)
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.canvas)}>
        <Drawer {...sample} open presentation="inline" onOpenChange={() => {}} />
      </div>
      <button type="button" onClick={() => setOpen(true)} {...stylex.props(styles.open)}>
        Open as a real drawer
      </button>
      <Drawer {...sample} open={open} onOpenChange={setOpen} />
    </div>
  )
}

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column", alignItems: "center", gap: 12, fontFamily: "inherit" },
  canvas: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#EEEDE8",
  },
  open: {
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#141312",
    font: "inherit",
    fontSize: 13,
    textDecoration: "underline",
    textUnderlineOffset: 3,
    cursor: "pointer",
  },
})
