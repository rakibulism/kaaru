"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Drawer } from "./component"

export default function Example() {
  const [open, setOpen] = useState(true)
  const [modal, setModal] = useState(false)
  return (
    <div {...stylex.props(styles.root)}>
      {open ? (
        <Drawer {...sample} open presentation="inline" onOpenChange={setOpen} />
      ) : (
        <button type="button" onClick={() => setOpen(true)} {...stylex.props(styles.link)}>
          Show the panel again
        </button>
      )}
      <button type="button" onClick={() => setModal(true)} {...stylex.props(styles.link)}>
        Open as a real side sheet
      </button>
      <Drawer {...sample} open={modal} onOpenChange={setModal} />
    </div>
  )
}

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column", alignItems: "center", gap: 12, width: "100%", boxSizing: "border-box", padding: 16, backgroundColor: "#EDEEEF", fontFamily: "inherit" },
  link: {
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#5F6267",
    font: "inherit",
    fontSize: 12,
    textDecoration: "underline",
    textUnderlineOffset: 3,
    cursor: "pointer",
  },
})
