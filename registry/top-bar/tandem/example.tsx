"use client"

import { useState } from "react"

import { sample } from "../_contract"
import { TopBar } from "./component"

export default function Example() {
  const [activeNavId, setActiveNavId] = useState(sample.activeNavId)
  return <TopBar {...sample} activeNavId={activeNavId} onNavigate={setActiveNavId} />
}
