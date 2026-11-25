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
    backgroundColor: "#F4F1EC",
    fontFamily: "inherit",
  },
  open: {
    height: 36,
    paddingInline: 14,
    borderWidth: 0,
    borderRadius: 12,
    backgroundColor: { default: "rgba(255,255,255,.38)", ":hover": "rgba(255,255,255,.62)" },
    color: "#1F201D",
    font: "inherit",
    fontSize: 14,
    cursor: "pointer",
  },
})
