"use client"

import { useEffect, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { Person } from "@/lib/people"
import { PersonRow } from "./person-row"

type Credits = { built: Person[]; asked: Person[] }

/**
 * The people a component is owed to: who built it and who asked for it, among people with public
 * profiles. Read after the page loads, so component pages stay static; shows nothing when there's
 * nobody to credit.
 */
export function Credits({ id }: { id: string }) {
  const [c, setC] = useState<Credits | null>(null)
  useEffect(() => {
    const ctrl = new AbortController()
    fetch(`/api/credits?${new URLSearchParams({ id })}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? (r.json() as Promise<Credits>) : null))
      .then(setC)
      .catch(() => {})
    return () => ctrl.abort()
  }, [id])
  if (!c || (!c.built.length && !c.asked.length)) return null
  return (
    <section {...stylex.props(st.block)}>
      <h2 {...stylex.props(st.h3)}>People behind it</h2>
      <ul {...stylex.props(st.list)}>
        {c.built.map((p) => (
          <li key={`b-${p.username}`}>
            <PersonRow person={p} note="Built it" />
          </li>
        ))}
        {c.asked.map((p) => (
          <li key={`a-${p.username}`}>
            <PersonRow person={p} note="Asked for it" />
          </li>
        ))}
      </ul>
    </section>
  )
}

const st = stylex.create({
  block: { display: "flex", flexDirection: "column", gap: 8 },
  h3: { margin: 0, fontSize: 14, lineHeight: "20px", fontWeight: 500 },
  list: { listStyle: "none", margin: 0, marginTop: 4, padding: 0, display: "flex", flexDirection: "column", gap: 12 },
})
