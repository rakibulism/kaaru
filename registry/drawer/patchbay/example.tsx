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
    backgroundColor: "#ECE9EE",
    backgroundImage:
      "radial-gradient(60% 50% at 100% 0%, rgba(218,214,236,.95) 0%, rgba(218,214,236,0) 70%), radial-gradient(50% 40% at 0% 100%, rgba(253,227,231,.9) 0%, rgba(253,227,231,0) 70%)",
    fontFamily: "inherit",
  },
  open: {
    height: 40,
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#D6D2DA",
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "rgba(20,19,22,.05)" },
    color: "#141316",
    font: "inherit",
    fontSize: 14,
    cursor: "pointer",
  },
})
