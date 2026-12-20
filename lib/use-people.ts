"use client"

import { useEffect, useState } from "react"

import type { Person } from "@/lib/people"

const cache = new Map<string, Person[]>()

/** People with public profiles matching a search, looked up on the server after a short pause. */
export function usePeople(query: string) {
  const q = query.trim().replace(/^@+/, "").toLowerCase()
  const [people, setPeople] = useState<Person[]>(() => cache.get(q) ?? [])
  useEffect(() => {
    if (q.length < 2) {
      setPeople([])
      return
    }
    const hit = cache.get(q)
    if (hit) {
      setPeople(hit)
      return
    }
    const ctrl = new AbortController()
    const t = window.setTimeout(() => {
      fetch(`/api/people?${new URLSearchParams({ q })}`, { signal: ctrl.signal })
        .then((r) => (r.ok ? (r.json() as Promise<Person[]>) : []))
        .then((list) => {
          cache.set(q, list)
          setPeople(list)
        })
        .catch(() => {})
    }, 180)
    return () => {
      window.clearTimeout(t)
      ctrl.abort()
    }
  }, [q])
  return q.length < 2 ? [] : people
}
