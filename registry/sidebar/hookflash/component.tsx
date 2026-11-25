"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { SidebarItem, SidebarProps } from "../_contract"

/** How many items get a big tile; the rest are frosted glass rows. */
const TILES = 4

/**
 * The first four items as big rounded tiles (the active one deep, the rest white), the rest as
 * frosted glass pill rows, all straight on a blush canvas under a coral and gold aura.
 * Secondary items sit at the foot in a dark capsule of round buttons, with the signed-in person.
 */
export function Sidebar({ brand, items, secondary = [], activeId, user, onSelect }: SidebarProps) {
  const tiles = items.slice(0, TILES)
  const rows = items.slice(TILES)
  return (
    <aside {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.brand)}>
        {brand.logo ? <img src={brand.logo} alt="" width={26} height={26} {...stylex.props(styles.logo)} /> : null}
        <span>{brand.name}</span>
      </div>

      <nav aria-label="Main" {...stylex.props(styles.nav)}>
        <ul {...stylex.props(styles.tiles)}>
          {tiles.map((it) => {
            const on = it.id === activeId
            return (
              <li key={it.id} {...stylex.props(styles.li)}>
                <button
                  type="button"
                  aria-current={on ? "page" : undefined}
                  onClick={() => onSelect?.(it.id)}
                  {...stylex.props(styles.tile, on && styles.tileOn)}
                >
                  <span {...stylex.props(styles.tileTop)}>
                    <span {...stylex.props(styles.badge, on && styles.badgeOn)}>
                      <HugeiconsIcon icon={it.icon} size={17} strokeWidth={1.6} aria-hidden />
                    </span>
                    {it.badge ? <span {...stylex.props(styles.count, on && styles.countOn)}>{it.badge}</span> : null}
                  </span>
                  <span {...stylex.props(styles.tileLabel)}>{it.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
        {rows.length ? (
          <ul {...stylex.props(styles.rows)}>
            {rows.map((it) => {
              const on = it.id === activeId
              return (
                <li key={it.id}>
                  <button
                    type="button"
                    aria-current={on ? "page" : undefined}
                    onClick={() => onSelect?.(it.id)}
                    {...stylex.props(styles.row, on && styles.rowOn)}
                  >
                    <span {...stylex.props(styles.rowIcon, on && styles.rowIconOn)}>
                      <HugeiconsIcon icon={it.icon} size={16} strokeWidth={1.6} aria-hidden />
                    </span>
                    <span {...stylex.props(styles.rowLabel)}>{it.label}</span>
                    {it.badge ? <span {...stylex.props(styles.count)}>{it.badge}</span> : null}
                  </button>
                </li>
              )
            })}
          </ul>
        ) : null}
      </nav>

      <div {...stylex.props(styles.capsule)}>
        {secondary.map((it) => {
          const on = it.id === activeId
          return (
            <button
              key={it.id}
              type="button"
              title={it.label}
              aria-label={it.label}
              aria-current={on ? "page" : undefined}
              onClick={() => onSelect?.(it.id)}
              {...stylex.props(styles.capBtn, on && styles.capBtnOn)}
            >
              <HugeiconsIcon icon={it.icon} size={18} strokeWidth={1.6} aria-hidden />
            </button>
          )
        })}
        <span {...stylex.props(styles.account)}>
          <img src={user.avatar} alt="" width={34} height={34} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.who)}>
            <span {...stylex.props(styles.name)}>{user.name}</span>
            <span {...stylex.props(styles.role)}>{user.role}</span>
          </span>
        </span>
      </div>
    </aside>
  )
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 22,
    width: 256,
    maxWidth: "100%",
    height: "100%",
    minHeight: 620,
    paddingTop: 22,
    paddingBottom: 18,
    paddingInline: 18,
    overflowY: "auto",
    scrollbarWidth: "none",
    backgroundColor: "#F4EAE5",
    backgroundImage:
      "radial-gradient(90% 40% at 30% 0%, #FF8A5Ccc, transparent 72%), radial-gradient(80% 36% at 100% 46%, #FFC24Bb3, transparent 70%), radial-gradient(90% 36% at 60% 104%, #F0508A73, transparent 72%)",
    color: "#1E1214",
    fontFamily: "inherit",
  },
  brand: { display: "flex", alignItems: "center", gap: 10, height: 44, paddingInline: 6, fontSize: 19, fontWeight: 600, letterSpacing: "-0.01em" },
  logo: { borderRadius: 8, flexShrink: 0 },
  nav: { display: "grid", gap: 10 },
  tiles: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10, margin: 0, padding: 0, listStyle: "none" },
  li: { minWidth: 0 },
  tile: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 18,
    width: "100%",
    aspectRatio: "1.08",
    padding: 14,
    borderWidth: 0,
    borderRadius: 20,
    backgroundColor: { default: "#FFFFFF", ":hover": "#FFF8F4" },
    color: "#1E1214",
    font: "inherit",
    fontSize: 14,
    textAlign: "start",
    cursor: "pointer",
    transitionProperty: "transform, background-color",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.97)" },
    outlineColor: "#1E1214",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  tileOn: {
    backgroundColor: { default: "#1F1315", ":hover": "#1F1315" },
    backgroundImage: "linear-gradient(160deg, #3A2124 0%, #1E1214 100%)",
    color: "#FFF4EE",
  },
  tileTop: { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: 6 },
  badge: { display: "inline-grid", placeItems: "center", width: 34, height: 34, borderRadius: 999, backgroundColor: "rgba(90,40,30,.07)", color: "#1E1214" },
  badgeOn: { backgroundColor: "#FFFFFF", color: "#1E1214" },
  count: {
    display: "inline-grid",
    placeItems: "center",
    minWidth: 24,
    height: 24,
    paddingInline: 7,
    boxSizing: "border-box",
    borderRadius: 999,
    backgroundColor: "#FF7A3D",
    color: "#1E1214",
    fontSize: 12,
    fontWeight: 600,
    fontVariantNumeric: "tabular-nums",
    flexShrink: 0,
  },
  countOn: { backgroundColor: "#FF7A3D", color: "#1E1214" },
  tileLabel: { fontWeight: 500, letterSpacing: "0.005em", maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  rows: { display: "grid", gap: 6, margin: 0, padding: 0, listStyle: "none" },
  row: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
    height: 46,
    paddingLeft: 6,
    paddingRight: 10,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.6)",
    borderRadius: 999,
    backgroundColor: { default: "rgba(255,255,255,.5)", ":hover": "rgba(255,255,255,.7)" },
    backdropFilter: "blur(18px) saturate(140%)",
    WebkitBackdropFilter: "blur(18px) saturate(140%)",
    color: "#1E1214",
    font: "inherit",
    fontSize: 14,
    textAlign: "start",
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#1E1214",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  rowOn: { backgroundColor: { default: "#FFFFFF", ":hover": "#FFFFFF" }, fontWeight: 600 },
  rowIcon: { display: "inline-grid", placeItems: "center", width: 34, height: 34, borderRadius: 999, backgroundColor: "#FFFFFF", flexShrink: 0 },
  rowIconOn: { backgroundColor: "#1F1315", color: "#FFF4EE" },
  rowLabel: { flexGrow: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" },
  capsule: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    marginTop: "auto",
    padding: 6,
    borderRadius: 999,
    backgroundColor: "#1F1315",
    color: "#FFF4EE",
    minWidth: 0,
  },
  capBtn: {
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "rgba(255,255,255,.08)", ":hover": "rgba(255,255,255,.14)" },
    color: "#FFF4EE",
    cursor: "pointer",
    outlineColor: "#FF7A3D",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  capBtnOn: { backgroundColor: { default: "#FFFFFF", ":hover": "#FFFFFF" }, color: "#1E1214" },
  account: { display: "flex", alignItems: "center", gap: 8, minWidth: 0, flexGrow: 1, paddingLeft: 2 },
  avatar: { width: 34, height: 34, borderRadius: 999, objectFit: "cover", backgroundColor: "#FF7A3D", flexShrink: 0 },
  who: { display: "grid", minWidth: 0 },
  name: { fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  role: { fontSize: 11, color: "#D3BDBE", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
})
