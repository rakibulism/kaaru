"use client"

import { useEffect, useId, useMemo, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { CommandItem, CommandPaletteProps } from "../_contract"

const PHONE = "@media (max-width: 767px)"

/**
 * A white search panel with 16px corners on one hairline: a 48px field with an esc key cap, then
 * results grouped under faint headings. The row under the cursor sits on a soft gray tint; codes are
 * set in mono and the detail drops away on phones.
 */
export function CommandPalette({
  open,
  onOpenChange,
  placeholder,
  items,
  onSelect,
  emptyLabel,
  presentation = "modal",
}: CommandPaletteProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const uid = useId()
  const modal = presentation === "modal"
  const [q, setQ] = useState("")
  const [cursor, setCursor] = useState(0)

  useEffect(() => {
    if (!modal) return
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      setQ("")
      setCursor(0)
      setTimeout(() => input.current?.focus(), 0)
    }
    if (!open && d.open) d.close()
  }, [open, modal])

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return items.filter(
      (i) => !needle || `${i.label} ${i.code ?? ""} ${i.detail ?? ""} ${i.group}`.toLowerCase().includes(needle),
    )
  }, [q, items])

  // Group in first-seen order; the flat order below drives the arrow keys.
  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>()
    for (const r of results) {
      const g = map.get(r.group)
      if (g) g.push(r)
      else map.set(r.group, [r])
    }
    return [...map.entries()]
  }, [results])
  const flat = useMemo(() => groups.flatMap(([, list]) => list), [groups])

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${cursor}"]`)?.scrollIntoView({ block: "nearest" })
  }, [cursor])

  const close = () => onOpenChange(false)
  const go = (item: CommandItem) => {
    onSelect?.(item.id)
    close()
  }
  const optionId = (n: number) => `${uid}-opt-${n}`
  const listId = `${uid}-list`

  let n = -1
  const box = (
    <div {...stylex.props(styles.box)}>
      <label {...stylex.props(styles.field)}>
        <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} aria-hidden />
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value)
            setCursor(0)
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault()
              setCursor((c) => Math.min(flat.length - 1, c + 1))
            }
            if (e.key === "ArrowUp") {
              e.preventDefault()
              setCursor((c) => Math.max(0, c - 1))
            }
            if (e.key === "Enter" && flat[cursor]) {
              e.preventDefault()
              go(flat[cursor])
            }
            if (e.key === "Escape" && !modal) close()
          }}
          placeholder={placeholder}
          aria-label={placeholder}
          role="combobox"
          aria-expanded
          aria-autocomplete="list"
          aria-controls={listId}
          aria-activedescendant={flat[cursor] ? optionId(cursor) : undefined}
          {...stylex.props(styles.input)}
        />
        <kbd {...stylex.props(styles.esc)}>esc</kbd>
      </label>
      <div ref={listRef} id={listId} role="listbox" aria-label={placeholder} {...stylex.props(styles.list)}>
        {flat.length === 0 ? <p {...stylex.props(styles.empty)}>{emptyLabel}</p> : null}
        {groups.map(([group, list]) => (
          <div key={group} role="group" aria-labelledby={`${uid}-g-${group}`} {...stylex.props(styles.group)}>
            <p id={`${uid}-g-${group}`} {...stylex.props(styles.groupHead)}>
              {group}
            </p>
            {list.map((r) => {
              n += 1
              const i = n
              const on = i === cursor
              return (
                <div
                  key={r.id}
                  id={optionId(i)}
                  data-index={i}
                  role="option"
                  aria-selected={on}
                  onMouseMove={() => setCursor(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => go(r)}
                  {...stylex.props(styles.row, on && styles.rowOn)}
                >
                  {r.icon ? (
                    <span {...stylex.props(styles.rowIcon)}>
                      <HugeiconsIcon icon={r.icon} size={15} strokeWidth={1.6} aria-hidden />
                    </span>
                  ) : null}
                  <span {...stylex.props(styles.rowText)}>{r.label}</span>
                  {r.code ? (
                    <span dir="ltr" {...stylex.props(styles.code)}>
                      {r.code}
                    </span>
                  ) : null}
                  {r.detail ? <span {...stylex.props(styles.meta)}>{r.detail}</span> : null}
                  <span aria-hidden {...stylex.props(styles.enter, on && styles.enterOn)}>
                    <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.6} />
                  </span>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )

  if (!modal) {
    if (!open) return null
    return <div {...stylex.props(styles.inline)}>{box}</div>
  }

  return (
    <dialog
      ref={ref}
      aria-label={placeholder}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      {...stylex.props(styles.dialog)}
    >
      {box}
    </dialog>
  )
}

const enter = stylex.keyframes({ from: { transform: "translateY(-6px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })

const styles = stylex.create({
  dialog: {
    boxSizing: "border-box",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#2A3342",
    fontFamily: "inherit",
    width: "min(600px, calc(100vw - 24px))",
    maxWidth: "none",
    maxHeight: "none",
    marginTop: { default: "12vh", [PHONE]: "calc(env(safe-area-inset-top) + 10px)" },
    marginInline: "auto",
    overflow: "visible",
    outline: "none",
    animationName: enter,
    animationDuration: "180ms",
    animationTimingFunction: "cubic-bezier(.2,.7,.2,1)",
    "::backdrop": { backgroundColor: "rgba(14,26,43,.36)" },
  },
  inline: { boxSizing: "border-box", width: "min(600px, 100%)", color: "#2A3342", fontFamily: "inherit" },
  // Layout lives on an inner wrapper so a closed <dialog> stays hidden.
  box: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42, 51, 66, 0.075)",
    borderRadius: 16,
    overflow: "hidden",
  },
  field: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    paddingInline: 14,
    height: 48,
    flexShrink: 0,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(42, 51, 66, 0.04)",
    color: "#5E6673",
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    padding: 0,
    borderWidth: 0,
    outline: "none",
    backgroundColor: "transparent",
    fontFamily: "inherit",
    fontSize: { default: 15, [PHONE]: 16 },
    color: "#2A3342",
    "::placeholder": { color: "#6E7480" },
  },
  esc: {
    flexShrink: 0,
    fontFamily: "inherit",
    fontSize: 11,
    lineHeight: 1.4,
    color: "#6E7480",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42, 51, 66, 0.075)",
    borderRadius: 4,
    paddingInline: 4,
  },
  list: { maxHeight: "min(420px, 60dvh)", overflowY: "auto", padding: 6, scrollbarWidth: "thin" },
  group: { display: "flex", flexDirection: "column", gap: 1, paddingBottom: 4 },
  groupHead: { margin: 0, paddingInline: 10, paddingTop: 8, paddingBottom: 4, fontSize: 12, fontWeight: 500, color: "#6E7480" },
  empty: { margin: 0, padding: 18, fontSize: 13.5, lineHeight: 1.45, color: "#5E6673", textAlign: "center", textWrap: "pretty" },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    minHeight: { default: 40, "@media (pointer: coarse)": 44 },
    paddingInline: 10,
    borderRadius: 10,
    fontSize: 14,
    cursor: "pointer",
  },
  rowOn: { backgroundColor: "#F4F4F5" },
  rowIcon: { display: "flex", flexShrink: 0, color: "#5E6673" },
  rowText: {
    flexGrow: 1,
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontWeight: 500,
    color: "#2A3342",
  },
  code: {
    flexShrink: 0,
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: 12,
    color: "#5E6673",
    whiteSpace: "nowrap",
    unicodeBidi: "isolate",
  },
  meta: {
    display: { default: "inline", [PHONE]: "none" },
    flexShrink: 1,
    minWidth: 0,
    maxWidth: "40%",
    overflow: "hidden",
    textOverflow: "ellipsis",
    fontSize: 12,
    color: "#6E7480",
    whiteSpace: "nowrap",
  },
  enter: { display: "flex", flexShrink: 0, color: "#6E7480", opacity: 0 },
  enterOn: { opacity: 1 },
})
