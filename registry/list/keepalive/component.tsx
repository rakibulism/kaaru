"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import type { IconSvgElement } from "@hugeicons/react"
import { Alert02Icon, ArrowRight01Icon, Clock01Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

type Tone = NonNullable<ListItem["tone"]>
const ICON: Record<Tone, IconSvgElement> = { critical: Alert02Icon, warning: Clock01Icon, neutral: InformationCircleIcon, positive: Tick02Icon }

/** The sky card: the most urgent item as a big lead with its figure, the rest on a frosted column. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  const [lead, ...rest] = items
  return (
    <section {...stylex.props(styles.card)}>
      <div {...stylex.props(styles.lead)}>
        <header {...stylex.props(styles.head)}>
          <h2 {...stylex.props(styles.chip)}>
            <span aria-hidden {...stylex.props(styles.pulse, lead && lead.tone === "critical" ? styles.pulseBad : styles.pulseOk)} />
            {title}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </header>
        {lead ? (
          <div {...stylex.props(styles.body)}>
            <div {...stylex.props(styles.words)}>
              <h3 {...stylex.props(styles.leadTitle)}>{lead.title}</h3>
              <p {...stylex.props(styles.detail)}>{lead.meta}</p>
            </div>
            {lead.value ? <p {...stylex.props(styles.figure)}>{lead.value}</p> : null}
          </div>
        ) : null}
        {lead?.action ? (
          <button type="button" onClick={() => onItemAction?.(lead.id)} {...stylex.props(styles.leadAction)}>
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={1.6} aria-hidden />
            {lead.action}
          </button>
        ) : null}
      </div>

      {rest.length ? (
        <div {...stylex.props(styles.queue)}>
          <div {...stylex.props(styles.qHead)}>
            <span {...stylex.props(styles.qCount)}>{rest.length}</span>
            {action ? (
              <button type="button" onClick={onAction} {...stylex.props(styles.more)}>
                {action}
                <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={1.6} aria-hidden />
              </button>
            ) : null}
          </div>
          <ul {...stylex.props(styles.list)}>
            {rest.map((it) => {
              const tone = it.tone ?? "neutral"
              const body = (
                <>
                  <span {...stylex.props(styles.icon, ICON_STYLE[tone])}>
                    <HugeiconsIcon icon={ICON[tone]} size={17} strokeWidth={1.6} aria-hidden />
                  </span>
                  <span {...stylex.props(styles.text)}>
                    <span {...stylex.props(styles.rowTitle)}>{it.title}</span>
                    <span {...stylex.props(styles.rowMeta)}>{it.meta}</span>
                  </span>
                  {it.value ? <span {...stylex.props(styles.rowFig)}>{it.value}</span> : null}
                </>
              )
              return (
                <li key={it.id}>
                  {it.action ? (
                    <button type="button" title={it.action} onClick={() => onItemAction?.(it.id)} {...stylex.props(styles.row, styles.rowBtn)}>
                      {body}
                      <span {...stylex.props(styles.sr)}>{it.action}</span>
                    </button>
                  ) : (
                    <div {...stylex.props(styles.row)}>{body}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexWrap: "wrap",
    gap: 10,
    minWidth: 0,
    padding: 10,
    borderRadius: 30,
    color: "#111111",
    fontFamily: "inherit",
    backgroundColor: "#EDF7FF",
    backgroundImage:
      "radial-gradient(90% 120% at 72% 0%, #A4D3F9 0%, rgba(164,211,249,.5) 34%, rgba(237,247,255,0) 66%), radial-gradient(70% 90% at 0% 100%, #FFFFFF 0%, rgba(255,255,255,0) 70%)",
  },
  lead: { flex: "999 1 340px", display: "flex", flexDirection: "column", gap: 22, minWidth: 0, padding: { default: 18, "@media (max-width: 480px)": 10 } },
  head: { display: "grid", justifyItems: "start", gap: 8 },
  chip: { display: "inline-flex", alignItems: "center", gap: 7, height: 32, margin: 0, paddingInline: 12, borderRadius: 999, backgroundColor: "#FFFFFF", fontSize: 13, fontWeight: 600 },
  lede: { margin: 0, fontSize: 13, fontWeight: 500, color: "#3A4650" },
  pulse: { width: 8, height: 8, borderRadius: 999 },
  pulseBad: { backgroundColor: "#B42318" },
  pulseOk: { backgroundColor: "#3E5C0C" },
  body: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", columnGap: 32, rowGap: 12, marginTop: "auto" },
  words: { display: "grid", gap: 10, alignContent: "start", flex: "1 1 260px", maxWidth: 560, minWidth: 0 },
  leadTitle: { margin: 0, fontSize: { default: 34, "@media (max-width: 480px)": 25 }, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.04 },
  detail: { margin: 0, fontSize: 15, lineHeight: 1.45, color: "#3A4650", maxWidth: 480 },
  figure: { margin: 0, fontSize: { default: 80, "@media (max-width: 480px)": 56 }, fontWeight: 300, letterSpacing: "-0.06em", lineHeight: 0.85, fontVariantNumeric: "tabular-nums" },
  queue: {
    flex: "1 1 300px",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    minWidth: 0,
    padding: 18,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,.72)",
    backdropFilter: "blur(18px) saturate(140%)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.8)",
  },
  qHead: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 },
  qCount: { display: "inline-grid", placeItems: "center", minWidth: 24, height: 24, paddingInline: 6, borderRadius: 999, backgroundColor: "#111111", color: "#FFFFFF", fontSize: 12, fontWeight: 700 },
  more: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 32,
    paddingInline: 12,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "rgba(255,255,255,.85)" },
    color: "#111111",
    font: "inherit",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
  },
  list: { display: "grid", gap: 2, margin: 0, marginInline: -8, padding: 0, listStyle: "none" },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    minHeight: 64,
    paddingBlock: 10,
    paddingInline: 8,
    borderRadius: 16,
    backgroundColor: { default: "transparent", ":hover": "rgba(255,255,255,.85)" },
    transitionProperty: "background-color",
    transitionDuration: "160ms",
  },
  rowBtn: {
    boxSizing: "border-box",
    width: "100%",
    margin: 0,
    borderWidth: 0,
    color: "inherit",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    outlineColor: "#111111",
    outlineOffset: -2,
    transform: { default: null, ":active": "scale(.99)" },
  },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
  leadAction: {
    alignSelf: "flex-start",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    height: { default: 44, "@media (max-width: 860px)": 48 },
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#DCFF44", ":hover": "#CFF22F" },
    color: "#111111",
    font: "inherit",
    fontSize: 15,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#111111",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  icon: { display: "inline-grid", placeItems: "center", width: 36, height: 36, flexShrink: 0, borderRadius: 999 },
  critical: { backgroundColor: "#FCE3DE", color: "#B42318" },
  warning: { backgroundColor: "#FDF0D2", color: "#8A4B00" },
  neutral: { backgroundColor: "#F7F8F3", color: "#111111" },
  positive: { backgroundColor: "#EEF9C6", color: "#3E5C0C" },
  text: { display: "grid", gap: 3, flexGrow: 1, minWidth: 0 },
  rowTitle: { fontSize: 14, fontWeight: 600, lineHeight: 1.3 },
  rowMeta: { fontSize: 12, color: "#696969" },
  rowFig: { flexShrink: 0, fontSize: 20, fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
})

const ICON_STYLE: Record<Tone, stylex.StyleXStyles> = {
  critical: styles.critical,
  warning: styles.warning,
  neutral: styles.neutral,
  positive: styles.positive,
}
