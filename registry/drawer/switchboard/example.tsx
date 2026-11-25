"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Drawer } from "./component"

export default function Example() {
  const [open, setOpen] = useState(false)
  return (
    <div {...stylex.props(styles.root)}>
      <Drawer {...sample} open presentation="inline" onOpenChange={() => {}} />
      <button type="button" onClick={() => setOpen(true)} {...stylex.props(styles.open)}>
        Open as a real drawer
      </button>
      <Drawer {...sample} open={open} onOpenChange={setOpen} onPrimaryAction={() => setOpen(false)} />
    </div>
  )
}

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column", alignItems: "center", gap: 12, fontFamily: "inherit" },
  open: {
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#3DDC68",
    font: "inherit",
    fontSize: 13,
    textDecoration: "underline",
    textUnderlineOffset: 3,
    cursor: "pointer",
  },
})
