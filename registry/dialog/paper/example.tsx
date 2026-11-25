"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Dialog } from "./component"

export default function Example() {
  const [open, setOpen] = useState(false)
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.backdrop)}>
        <Dialog {...sample} open presentation="inline" onOpenChange={() => {}} />
      </div>
      <button type="button" onClick={() => setOpen(true)} {...stylex.props(styles.open)}>
        Open as a real dialog
      </button>
      <Dialog {...sample} open={open} onOpenChange={setOpen} />
    </div>
  )
}

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column", alignItems: "center", gap: 12, fontFamily: "inherit" },
  backdrop: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    padding: 32,
    borderRadius: 10,
    backgroundColor: "rgba(27, 26, 24, 0.32)",
  },
  open: {
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#5d5952",
    font: "inherit",
    fontSize: 12,
    textDecoration: "underline",
    textUnderlineOffset: 3,
    cursor: "pointer",
  },
})
