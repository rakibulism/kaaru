"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Notification01Icon } from "@hugeicons/core-free-icons"

import type { NotificationItem, NotificationsProps } from "../_contract"

/**
 * A white panel with 12px corners on one hairline: a title and a quiet "Mark all read" in the header,
 * then updates under faint day headings. Unread rows sit on a soft gray tint with their time set in
 * ink; read ones are plain. A person's photo leads their row, a ringed bell leads the rest.
 */
export function Notifications({ title, groups, markAllLabel, emptyLabel, onOpen, onMarkAllRead }: NotificationsProps) {
  const [read, setRead] = useState<string[]>([])
  const isNew = (n: NotificationItem) => !!n.unread && !read.includes(n.id)
  const all = groups.flatMap((g) => g.items)
  const fresh = all.filter(isNew)
  const shown = groups.filter((g) => g.items.length > 0)

  return (
    <section aria-label={title} {...stylex.props(styles.panel)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        {markAllLabel && fresh.length > 0 ? (
          <button
            type="button"
            onClick={() => {
              setRead((r) => [...new Set([...r, ...fresh.map((n) => n.id)])])
              onMarkAllRead?.()
            }}
            {...stylex.props(styles.focus, styles.markAll)}
          >
            {markAllLabel}
          </button>
        ) : null}
      </header>
      <div {...stylex.props(styles.scroll)}>
        {shown.map((g) => (
          <section key={g.label} {...stylex.props(styles.group)}>
            <h3 {...stylex.props(styles.groupHead)}>{g.label}</h3>
            <ul {...stylex.props(styles.list)}>
              {g.items.map((n) => {
                const unread = isNew(n)
                return (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (unread) setRead((r) => [...r, n.id])
                        onOpen?.(n.id)
                      }}
                      {...stylex.props(styles.focus, styles.row, unread && styles.rowNew)}
                    >
                      {n.person ? (
                        <img src={n.person.avatar} alt="" width={32} height={32} {...stylex.props(styles.face)} />
                      ) : (
                        <span aria-hidden {...stylex.props(styles.icon)}>
                          <HugeiconsIcon icon={Notification01Icon} size={16} strokeWidth={1.6} />
                        </span>
                      )}
                      <span {...stylex.props(styles.text)}>
                        <span {...stylex.props(styles.line)}>
                          {unread ? <span {...stylex.props(styles.srOnly)}>Unread: </span> : null}
                          {n.person ? <strong {...stylex.props(styles.who)}>{n.person.name} </strong> : null}
                          {n.text}
                        </span>
                        {n.subject ? <span {...stylex.props(styles.caption)}>{n.subject}</span> : null}
                      </span>
                      <span {...stylex.props(styles.time, unread && styles.timeNew)}>{n.time}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
        {all.length === 0 ? <p {...stylex.props(styles.empty)}>{emptyLabel}</p> : null}
      </div>
    </section>
  )
}

const styles = stylex.create({
  panel: {
    boxSizing: "border-box",
    display: "grid",
    gridTemplateRows: "auto minmax(0, 1fr)",
    width: "min(400px, 100%)",
    maxHeight: "min(560px, calc(100dvh - 120px))",
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42, 51, 66, 0.075)",
    backgroundColor: "#FFFFFF",
    color: "#2A3342",
    fontFamily: "inherit",
    overflow: "hidden",
  },
  head: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    minHeight: 28,
    paddingInline: 16,
    paddingTop: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(42, 51, 66, 0.075)",
  },
  title: { margin: 0, fontSize: 14.5, fontWeight: 600, lineHeight: 1.3, color: "#2A3342" },
  focus: {
    font: "inherit",
    cursor: "pointer",
    outlineColor: "#3284F6",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  markAll: {
    flexShrink: 0,
    minHeight: { default: 28, "@media (pointer: coarse)": 36 },
    paddingInline: 8,
    borderWidth: 0,
    borderRadius: 7,
    fontSize: 12.5,
    fontWeight: 500,
    color: "#2A3342",
    backgroundColor: { default: "transparent", ":hover": "#ECECEE" },
    whiteSpace: "nowrap",
  },
  scroll: { overflowY: "auto", paddingBottom: 6, scrollbarWidth: "thin" },
  group: { display: "grid", paddingTop: 12 },
  groupHead: { margin: 0, paddingInline: 16, paddingBottom: 6, fontSize: 12, fontWeight: 500, color: "#6E7480" },
  list: { display: "grid", gap: 2, listStyle: "none", margin: 0, padding: 0, paddingInline: 6 },
  row: {
    position: "relative",
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    width: "100%",
    paddingInline: 10,
    paddingBlock: 10,
    borderWidth: 0,
    borderRadius: 10,
    color: "#2A3342",
    textAlign: "start",
    backgroundColor: { default: "transparent", ":hover": "#F4F4F5" },
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  // Unread rows sit on a soft tint; read ones are plain.
  rowNew: { backgroundColor: { default: "#F4F4F5", ":hover": "#ECECEE" } },
  face: { width: 32, height: 32, flexShrink: 0, borderRadius: 999, objectFit: "cover", backgroundColor: "#F4F4F5" },
  icon: {
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    width: 32,
    height: 32,
    flexShrink: 0,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42, 51, 66, 0.075)",
    color: "#5E6673",
  },
  text: { display: "grid", gap: 3, flexGrow: 1, minWidth: 0, lineHeight: 1.4, paddingTop: 1 },
  line: { fontSize: 13.5, color: "#2A3342", textWrap: "pretty", overflowWrap: "anywhere" },
  who: { fontWeight: 600 },
  caption: { fontSize: 12.5, color: "#5E6673", fontVariantNumeric: "tabular-nums" },
  time: {
    flexShrink: 0,
    paddingTop: 2,
    fontSize: 11.5,
    color: "#6E7480",
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  timeNew: { color: "#2A3342", fontWeight: 500 },
  srOnly: {
    position: "absolute",
    width: 1,
    height: 1,
    overflow: "hidden",
    clip: "rect(0 0 0 0)",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
  empty: { margin: 0, padding: 24, textAlign: "center", fontSize: 13, color: "#5E6673" },
})
