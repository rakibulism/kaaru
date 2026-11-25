"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Drawer } from "./component"

export default function Example() {
  const [open, setOpen] = useState(false)
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.aura)}>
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
  aura: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#F4EAE5",
    backgroundImage: "radial-gradient(60% 60% at 20% 0%, #FF8A5Ccc, transparent 72%), radial-gradient(60% 60% at 100% 70%, #FFC24Bb3, transparent 70%), radial-gradient(50% 50% at 60% 110%, #F0508A8c, transparent 72%)",
  },
  open: {
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#1E1214",
    font: "inherit",
    fontSize: 13,
    textDecoration: "underline",
    textUnderlineOffset: 3,
    cursor: "pointer",
  },
})
