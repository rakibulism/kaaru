"use client"

import { useState } from "react"

import { sample } from "../_contract"
import { TopBar } from "./component"

export default function Example() {
  const [active, setActive] = useState(sample.activeNavId)
  return <TopBar {...sample} activeNavId={active} onNavigate={setActive} />
}
