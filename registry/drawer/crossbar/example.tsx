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
    backgroundColor: "#161616",
    fontFamily: "inherit",
  },
  open: {
    height: 40,
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#2E2E2E",
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#2D2D2D" },
    color: "#E6E6E6",
    font: "inherit",
    fontSize: 14,
    cursor: "pointer",
  },
})
