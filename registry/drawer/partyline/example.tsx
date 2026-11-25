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
      <Drawer {...sample} open={open} onOpenChange={setOpen} />
    </div>
  )
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 12,
    padding: 24,
    backgroundColor: "#0B0A0D",
    fontFamily: "inherit",
  },
  open: {
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#6ECC64",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    textDecorationLine: "underline",
    textUnderlineOffset: 3,
    cursor: "pointer",
  },
})
