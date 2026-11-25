"use client"

import { useState } from "react"

import { sample } from "../_contract"
import { Drawer } from "./component"

export default function Example() {
  const [open, setOpen] = useState(true)
  return <Drawer {...sample} open={open} onOpenChange={setOpen} presentation="inline" />
}
