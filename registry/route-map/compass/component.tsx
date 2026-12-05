"use client"

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import { CenterFocusIcon, MinusSignIcon, PlusSignIcon, RotateLeft01Icon, RotateRight01Icon } from "@hugeicons/core-free-icons"
import { geoAzimuthalEquidistant, geoCircle, geoPath } from "d3-geo"
import { feature } from "topojson-client"
import type { GeometryCollection, Topology } from "topojson-specification"
import land110 from "world-atlas/land-110m.json"

import type { RouteMapProps, RouteMapTone } from "../_contract"

/*
 * An azimuthal equidistant map centered on the hub: distance and bearing from the hub stay true,
 * so every route is a straight spoke and the rings read as real kilometers. Drag the rim to turn
 * it, scroll or pinch to zoom, drag inside to pan when zoomed.
 */

const SIZE = 640
const EARTH_KM = 6371
const K_MAX = 6
const RIM = 18
const PAD = RIM + 3
const TICKS = Array.from({ length: 72 }, (_, i) => i * 5)
const COMPASS = ["N", "E", "S", "W"]

const C = {
  panel: "#FFFFFF",
  sunken: "#FAFAFA",
  field: "#F4F4F5",
  line: "#E4E4E7",
  lineStrong: "#D4D4D8",
  ink: "#18181B",
  muted: "#6B6B74",
  faint: "#71717A",
  red: "#D71920",
  redInk: "#B8141A",
  gold: "#9A7433",
  sea: "#FAFAFA",
  land: "#E4E4E7",
  coast: "#D4D4D8",
  s2: "#3F3F46",
}
const TONE: Record<RouteMapTone, string> = { high: C.red, normal: C.s2, low: C.gold }

type View = { k: number; rot: number; x: number; y: number }
type Pt = { x: number; y: number }
const HOME: View = { k: 1, rot: 0, x: 0, y: 0 }
const rad = (d: number) => (d * Math.PI) / 180
/** Rounded so the server and the browser print the same trig results. */
const r2 = (n: number) => Math.round(n * 100) / 100
const turnOf = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180

function distanceKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const dLat = rad(b.lat - a.lat)
  const dLon = rad(b.lon - a.lon)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2
  return 2 * EARTH_KM * Math.asin(Math.sqrt(h))
}

/**
 * Scales by `scale` and turns by `turn` degrees about point `m`, keeping the disc filled: at full
 * view the map can only turn about the hub, and zoomed in it can't be dragged past its own edge.
 */
function makeTransform(size: number, radius: number) {
  const c = size / 2
  const clamp = (v: View): View => {
    const max = radius * (v.k - 1)
    const d = Math.hypot(v.x, v.y)
    return d > max ? { ...v, x: d ? (v.x * max) / d : 0, y: d ? (v.y * max) / d : 0 } : v
  }
  const transform = (v: View, m: Pt, scale: number, turn: number): View => {
    const k = Math.min(K_MAX, Math.max(1, v.k * scale))
    const f = k / v.k
    const cos = Math.cos(rad(turn)) * f
    const sin = Math.sin(rad(turn)) * f
    const dx = m.x - c - v.x
    const dy = m.y - c - v.y
    return clamp({ k, rot: turnOf(v.rot + turn), x: m.x - c - (cos * dx - sin * dy), y: m.y - c - (sin * dx + cos * dy) })
  }
  return { c, clamp, transform }
}

function ToolButton({ icon, label, onClick, disabled }: { icon: IconSvgElement; label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} disabled={disabled} {...stylex.props(s.tool)}>
      <HugeiconsIcon icon={icon} size={15} strokeWidth={1.6} />
    </button>
  )
}

export function RouteMap({
  title,
  subtitle,
  hub,
  stops,
  ringsKm = [3000, 6000, 9000, 12000],
  reachKm = 14000,
  legend,
  selected: selectedProp,
  onSelect,
}: RouteMapProps) {
  const [selected, setSelected] = useState<string | undefined>(selectedProp)
  useEffect(() => setSelected(selectedProp), [selectedProp])
  const [hover, setHover] = useState<string>()
  const focus = selected ?? hover
  const choose = (code: string) => {
    setSelected(code)
    onSelect?.(code)
  }

  // Project once per hub and stop list: land, rings and stops in map units.
  const data = useMemo(() => {
    const reachDeg = (reachKm / EARTH_KM) * (180 / Math.PI)
    const radius = SIZE / 2 - 8
    const projection = geoAzimuthalEquidistant()
      .rotate([-hub.lon, -hub.lat])
      .clipAngle(reachDeg)
      .scale(radius / (reachDeg * (Math.PI / 180)))
      .translate([SIZE / 2, SIZE / 2])
      .precision(0.3)
    const path = geoPath(projection)
    const topo = land110 as unknown as Topology<{ land: GeometryCollection }>
    const land = path(feature(topo, topo.objects.land)) ?? ""
    const rings = ringsKm.map((km) => ({
      km,
      d: path(geoCircle().center([hub.lon, hub.lat]).radius((km / EARTH_KM) * (180 / Math.PI)).precision(2)()) ?? "",
    }))
    const at = (lon: number, lat: number) => projection([lon, lat]) ?? [SIZE / 2, SIZE / 2]
    const projected = stops.map((x) => {
      const [px, py] = at(x.lon, x.lat)
      return { ...x, x: px, y: py, km: distanceKm(hub, x) }
    })
    const [hx, hy] = at(hub.lon, hub.lat)
    return { radius, land, rings, stations: projected, hub: { x: hx, y: hy } }
  }, [hub, stops, ringsKm, reachKm])

  const maxW = Math.max(...stops.map((x) => x.weight), 1)
  const dotR = (w: number) => 3 + Math.sqrt(w / maxW) * 7
  // Without zoom, only the busier stops take a label: the top 60% by weight.
  const labelFloor = useMemo(() => {
    const w = [...stops].map((x) => x.weight).sort((a, b) => a - b)
    return w[Math.floor(w.length * 0.4)] ?? 0
  }, [stops])

  const [view, setView] = useState<View>(HOME)
  const [grabbing, setGrabbing] = useState(false)
  const viewRef = useRef(view)
  useLayoutEffect(() => {
    viewRef.current = view
  }, [view])
  const { c, clamp, transform } = useMemo(() => makeTransform(SIZE, data.radius), [data.radius])
  const clipId = `route-map-${useId().replace(/:/g, "")}`
  const svgRef = useRef<SVGSVGElement>(null)
  const atHome = view.k < 1.001 && Math.abs(view.rot) < 0.01

  // Where a map point lands on screen after the turn and zoom; dots and labels keep their size.
  const place = (x: number, y: number): Pt => {
    const cos = Math.cos(rad(view.rot)) * view.k
    const sin = Math.sin(rad(view.rot)) * view.k
    return { x: r2(c + view.x + cos * (x - c) - sin * (y - c)), y: r2(c + view.y + sin * (x - c) + cos * (y - c)) }
  }
  const hubAt = place(data.hub.x, data.hub.y)
  const placed = data.stations.map((x) => {
    const p = place(x.x, x.y)
    return { ...x, px: p.x, py: p.y, inside: Math.hypot(p.x - c, p.y - c) <= data.radius - 2 }
  })

  // Labels: the focused stop always, then the busiest first, skipping any that would collide.
  const labelled = (() => {
    const taken: Pt[] = []
    const out = new Set<string>()
    const wanted = placed
      .filter((x) => x.inside && (x.code === focus || x.weight >= (view.k >= 1.8 ? 0 : labelFloor)))
      .sort((a, b) => (a.code === focus ? -1 : b.code === focus ? 1 : b.weight - a.weight))
    for (const x of wanted) {
      if (taken.some((p) => Math.abs(p.x - x.px) < 30 && Math.abs(p.y - x.py) < 12)) continue
      taken.push({ x: x.px, y: x.py })
      out.add(x.code)
    }
    return out
  })()

  // Buttons, keys and double-clicks ease to the new view; drags and wheels follow the hand directly.
  const raf = useRef(0)
  const animateTo = (target: (v: View) => View) => {
    cancelAnimationFrame(raf.current)
    const from = viewRef.current
    const to = target(from)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setView(to)
      return
    }
    const dr = turnOf(to.rot - from.rot)
    const t0 = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / 260)
      const e = 1 - (1 - t) ** 3
      if (t === 1) {
        setView(to)
        return
      }
      setView({ k: from.k * (to.k / from.k) ** e, rot: turnOf(from.rot + dr * e), x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e })
      raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }
  const follow = (fn: (v: View) => View) => {
    cancelAnimationFrame(raf.current)
    setView(fn)
  }
  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const toSvg = (e: { clientX: number; clientY: number }): Pt => {
    const m = svgRef.current?.getScreenCTM()
    if (!m) return { x: c, y: c }
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse())
    return { x: p.x, y: p.y }
  }

  // One finger on the rim turns the map, one inside pans it, two pinch and twist.
  const pointers = useRef(new Map<number, Pt>())
  const drag = useRef<{ mode: "turn" | "pan"; start: Pt; moved: boolean } | null>(null)
  const dragged = useRef(false)
  const onPointerDown = (e: PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return
    const p = toSvg(e)
    if (Math.hypot(p.x - c, p.y - c) > data.radius + RIM + 2) return
    pointers.current.set(e.pointerId, p)
    dragged.current = false
    if (pointers.current.size === 2) {
      for (const id of pointers.current.keys()) e.currentTarget.setPointerCapture(id)
      drag.current = null
      return
    }
    drag.current = { mode: Math.hypot(p.x - c, p.y - c) >= data.radius - 6 ? "turn" : "pan", start: p, moved: false }
  }
  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    const last = pointers.current.get(e.pointerId)
    if (!last) return
    const p = toSvg(e)
    if (pointers.current.size >= 2) {
      const [a0, b0] = [...pointers.current.values()]
      pointers.current.set(e.pointerId, p)
      const [a1, b1] = [...pointers.current.values()]
      const scale = Math.hypot(b1.x - a1.x, b1.y - a1.y) / (Math.hypot(b0.x - a0.x, b0.y - a0.y) || 1)
      const turn = (Math.atan2(b1.y - a1.y, b1.x - a1.x) - Math.atan2(b0.y - a0.y, b0.x - a0.x)) * (180 / Math.PI)
      const m0 = { x: (a0.x + b0.x) / 2, y: (a0.y + b0.y) / 2 }
      const m1 = { x: (a1.x + b1.x) / 2, y: (a1.y + b1.y) / 2 }
      dragged.current = true
      follow((v) => {
        const n = transform(v, m0, scale, turnOf(turn))
        return clamp({ ...n, x: n.x + m1.x - m0.x, y: n.y + m1.y - m0.y })
      })
      return
    }
    const d = drag.current
    if (!d) return
    if (!d.moved) {
      if (Math.hypot(p.x - d.start.x, p.y - d.start.y) < 4) return
      // Only a real drag takes the pointer, so a tap still reaches the stop under it.
      d.moved = true
      dragged.current = true
      e.currentTarget.setPointerCapture(e.pointerId)
      setGrabbing(true)
    }
    pointers.current.set(e.pointerId, p)
    if (d.mode === "turn") {
      const turn = (Math.atan2(p.y - c, p.x - c) - Math.atan2(last.y - c, last.x - c)) * (180 / Math.PI)
      follow((v) => transform(v, { x: c, y: c }, 1, turnOf(turn)))
    } else {
      follow((v) => clamp({ ...v, x: v.x + p.x - last.x, y: v.y + p.y - last.y }))
    }
  }
  const onPointerUp = (e: PointerEvent<SVGSVGElement>) => {
    pointers.current.delete(e.pointerId)
    const rest = [...pointers.current.values()]
    drag.current = rest.length === 1 ? { mode: "pan", start: rest[0], moved: true } : null
    if (!rest.length) setGrabbing(false)
  }

  // The wheel zooms toward the cursor and a sideways scroll turns the rim. Scrolling down at full
  // view is left to the page, so the map never traps it.
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const onWheel = (e: WheelEvent) => {
      const m = svg.getScreenCTM()
      if (!m) return
      const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse())
      if (Math.hypot(q.x - c, q.y - c) > data.radius + RIM + 2) return
      const unit = e.deltaMode === 1 ? 16 : 1
      const sideways = e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)
      if (sideways) {
        e.preventDefault()
        const d = (e.shiftKey ? e.deltaY || e.deltaX : e.deltaX) * unit
        follow((v) => transform(v, { x: c, y: c }, 1, d * 0.2))
        return
      }
      const scale = Math.exp(-e.deltaY * unit * (e.ctrlKey ? 0.01 : 0.002))
      if (scale < 1 && viewRef.current.k <= 1) return
      e.preventDefault()
      follow((v) => transform(v, { x: q.x, y: q.y }, scale, 0))
    }
    svg.addEventListener("wheel", onWheel, { passive: false })
    return () => svg.removeEventListener("wheel", onWheel)
    // follow only touches refs and setView, so it is safe to leave out.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [c, data.radius, transform])

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const center = { x: c, y: c }
    const moves: Record<string, (v: View) => View> = {
      "+": (v) => transform(v, center, 1.6, 0),
      "=": (v) => transform(v, center, 1.6, 0),
      "-": (v) => transform(v, center, 1 / 1.6, 0),
      "[": (v) => transform(v, center, 1, -30),
      "]": (v) => transform(v, center, 1, 30),
      "0": () => HOME,
      ArrowLeft: (v) => clamp({ ...v, x: v.x + 60 }),
      ArrowRight: (v) => clamp({ ...v, x: v.x - 60 }),
      ArrowUp: (v) => clamp({ ...v, y: v.y + 60 }),
      ArrowDown: (v) => clamp({ ...v, y: v.y - 60 }),
    }
    const move = moves[e.key]
    if (!move || (e.key.startsWith("Arrow") && viewRef.current.k <= 1)) return
    e.preventDefault()
    animateTo(move)
  }

  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.title)}>{title}</h2>
        <p {...stylex.props(s.subtitle)}>{subtitle}</p>
      </header>
      <div {...stylex.props(s.body)}>
        <div {...stylex.props(s.mapWrap)}>
          <div {...stylex.props(s.mapBox)} onKeyDown={onKey}>
            <svg
              ref={svgRef}
              viewBox={`${-PAD} ${-PAD} ${SIZE + PAD * 2} ${SIZE + PAD * 2}`}
              {...stylex.props(s.map, view.k > 1 && s.mapPan, grabbing && s.mapGrabbing)}
              role="img"
              aria-label={title}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onDoubleClick={(e) => {
                const p = toSvg(e)
                animateTo((v) => transform(v, p, 2, 0))
              }}
            >
              <defs>
                <clipPath id={clipId}>
                  <circle cx={c} cy={c} r={data.radius} />
                </clipPath>
              </defs>
              <circle cx={c} cy={c} r={data.radius} style={{ fill: C.sea, stroke: C.line }} />
              <g clipPath={`url(#${clipId})`}>
                {/* Land and rings turn and scale as one; strokes stay a hairline at any zoom. */}
                <g transform={`translate(${c + view.x} ${c + view.y}) rotate(${view.rot}) scale(${view.k}) translate(${-c} ${-c})`}>
                  <path d={data.land} vectorEffect="non-scaling-stroke" style={{ fill: C.land, stroke: C.coast, strokeWidth: 0.6 }} />
                  {data.rings.map((r) => (
                    <path key={r.km} d={r.d} vectorEffect="non-scaling-stroke" style={{ fill: "none", stroke: C.lineStrong, strokeWidth: 0.8, strokeDasharray: "2 4" }} />
                  ))}
                </g>
                {/* Ring distances always sit straight up from the hub, so they stay upright as the map turns. */}
                {data.rings.map((r) => {
                  const y = hubAt.y - (r.km / reachKm) * data.radius * view.k - 3
                  return Math.hypot(hubAt.x - c, y - c) < data.radius - 8 ? (
                    <text key={r.km} x={hubAt.x + 4} y={y} style={{ fill: C.faint, fontSize: 9.5, fontWeight: 500 }}>
                      {`${r.km.toLocaleString("en-US")} km`}
                    </text>
                  ) : null
                })}
                {placed.map((x) => (
                  <line
                    key={`sp-${x.code}`}
                    x1={hubAt.x}
                    y1={hubAt.y}
                    x2={x.px}
                    y2={x.py}
                    style={{
                      stroke: x.code === focus ? C.red : TONE[x.tone ?? "normal"],
                      strokeWidth: x.code === focus ? 2 : 0.8,
                      opacity: x.code === focus ? 1 : 0.35,
                    }}
                  />
                ))}
                {placed
                  .filter((x) => x.inside)
                  .map((x) => {
                    const on = x.code === focus
                    const r = dotR(x.weight)
                    return (
                      <g
                        key={x.code}
                        onClick={() => {
                          if (!dragged.current) choose(x.code)
                        }}
                        onMouseEnter={() => setHover(x.code)}
                        onMouseLeave={() => setHover(undefined)}
                        style={{ cursor: "pointer" }}
                        role="button"
                        tabIndex={0}
                        aria-label={`${x.name} ${x.code}, ${Math.round(x.km).toLocaleString("en-US")} km`}
                        aria-pressed={x.code === selected}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") choose(x.code)
                        }}
                      >
                        <circle cx={x.px} cy={x.py} r={r + 6} style={{ fill: "transparent" }} />
                        {x.isNew && <circle cx={x.px} cy={x.py} r={r + 2.5} style={{ fill: "none", stroke: C.gold, strokeWidth: 1 }} />}
                        <circle cx={x.px} cy={x.py} r={r} style={{ fill: TONE[x.tone ?? "normal"], stroke: on ? C.ink : C.panel, strokeWidth: on ? 2 : 1.2 }} />
                        {labelled.has(x.code) && (
                          <text
                            x={x.px + r + 4}
                            y={x.py + 3.5}
                            style={{ fill: C.ink, fontSize: 11, fontWeight: on ? 700 : 600, paintOrder: "stroke", stroke: C.sea, strokeWidth: 3 }}
                          >
                            {x.code}
                          </text>
                        )}
                      </g>
                    )
                  })}
                <g>
                  <circle cx={hubAt.x} cy={hubAt.y} r={9} style={{ fill: C.red, opacity: 0.18 }} />
                  <rect
                    x={hubAt.x - 5}
                    y={hubAt.y - 5}
                    width={10}
                    height={10}
                    transform={`rotate(45 ${hubAt.x} ${hubAt.y})`}
                    style={{ fill: C.red, stroke: C.panel, strokeWidth: 1.5 }}
                  />
                  <text
                    x={hubAt.x}
                    y={hubAt.y + 22}
                    textAnchor="middle"
                    style={{ fill: C.redInk, fontSize: 11, fontWeight: 500, paintOrder: "stroke", stroke: C.sea, strokeWidth: 3 }}
                  >
                    {hub.code}
                  </text>
                </g>
              </g>
              {/* The bezel: a compass rim you drag round to turn the map. */}
              <g {...stylex.props(s.rim)}>
                <circle cx={c} cy={c} r={data.radius + RIM / 2} style={{ fill: "none", stroke: C.field, strokeWidth: RIM }} />
                <circle cx={c} cy={c} r={data.radius + RIM} style={{ fill: "none", stroke: C.line }} />
                {TICKS.map((d) => {
                  const a = rad(d + view.rot)
                  if (d % 90 === 0) {
                    const r = data.radius + RIM / 2
                    return (
                      <text
                        key={d}
                        x={r2(c + Math.sin(a) * r)}
                        y={r2(c - Math.cos(a) * r)}
                        textAnchor="middle"
                        dominantBaseline="central"
                        style={{ fill: d === 0 ? C.redInk : C.muted, fontSize: 10, fontWeight: 600 }}
                      >
                        {COMPASS[d / 90]}
                      </text>
                    )
                  }
                  const len = d % 30 === 0 ? 6 : 3
                  const r0 = data.radius + 2
                  return (
                    <line
                      key={d}
                      x1={r2(c + Math.sin(a) * r0)}
                      y1={r2(c - Math.cos(a) * r0)}
                      x2={r2(c + Math.sin(a) * (r0 + len))}
                      y2={r2(c - Math.cos(a) * (r0 + len))}
                      style={{ stroke: d % 30 === 0 ? C.muted : C.faint, strokeWidth: 1 }}
                    />
                  )
                })}
              </g>
            </svg>
            <div role="toolbar" aria-label="Map view">
              <div {...stylex.props(s.tools, s.toolsTop)}>
                <ToolButton icon={PlusSignIcon} label="Zoom in" onClick={() => animateTo((v) => transform(v, { x: c, y: c }, 1.6, 0))} disabled={view.k >= K_MAX} />
                <ToolButton icon={MinusSignIcon} label="Zoom out" onClick={() => animateTo((v) => transform(v, { x: c, y: c }, 1 / 1.6, 0))} disabled={view.k <= 1} />
              </div>
              <div {...stylex.props(s.tools, s.toolsBottom)}>
                <ToolButton icon={RotateLeft01Icon} label="Turn left" onClick={() => animateTo((v) => transform(v, { x: c, y: c }, 1, -30))} />
                <ToolButton icon={RotateRight01Icon} label="Turn right" onClick={() => animateTo((v) => transform(v, { x: c, y: c }, 1, 30))} />
              </div>
              <div {...stylex.props(s.tools, s.toolsStart)}>
                <ToolButton icon={CenterFocusIcon} label="Reset view" onClick={() => animateTo(() => HOME)} disabled={atHome} />
              </div>
            </div>
          </div>
        </div>
        <div {...stylex.props(s.legend)}>
          <span>
            <i {...stylex.props(s.dot)} style={{ backgroundColor: TONE.high }} />
            {legend.high}
          </span>
          <span>
            <i {...stylex.props(s.dot)} style={{ backgroundColor: TONE.normal }} />
            {legend.normal}
          </span>
          <span>
            <i {...stylex.props(s.dot)} style={{ backgroundColor: TONE.low }} />
            {legend.low}
          </span>
          {legend.isNew ? (
            <span>
              <i {...stylex.props(s.dot, s.ring)} />
              {legend.isNew}
            </span>
          ) : null}
          {legend.size ? <span>{legend.size}</span> : null}
          {legend.hint ? <span {...stylex.props(s.hint)}>{legend.hint}</span> : null}
        </div>
      </div>
    </section>
  )
}

const MOBILE = "@media (max-width: 767px)"

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    minWidth: 0,
    backgroundColor: C.panel,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: C.line,
    borderRadius: 12,
    color: C.ink,
    fontFamily: "inherit",
  },
  head: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
    paddingTop: { default: 18, [MOBILE]: 14 },
    paddingInline: { default: 20, [MOBILE]: 16 },
  },
  title: { margin: 0, fontSize: { default: 14.5, [MOBILE]: 15.5 }, fontWeight: 500, letterSpacing: "-0.005em" },
  subtitle: { margin: 0, fontSize: 13, color: C.muted, lineHeight: 1.4 },
  body: { padding: { default: 20, [MOBILE]: 16 }, paddingTop: { default: 16, [MOBILE]: 12 }, minWidth: 0 },
  mapWrap: { display: "flex", justifyContent: "center" },
  mapBox: { position: "relative", width: "100%", maxWidth: 640 },
  map: { width: "100%", height: "auto", display: "block", userSelect: "none", direction: "ltr", touchAction: "none", WebkitUserSelect: "none" },
  mapPan: { cursor: "grab" },
  mapGrabbing: { cursor: "grabbing" },
  rim: { cursor: "grab" },
  tools: { position: "absolute", display: "flex", flexDirection: "column", gap: 4 },
  toolsTop: { top: 0, insetInlineEnd: 0 },
  toolsBottom: { bottom: 0, insetInlineEnd: 0 },
  toolsStart: { top: 0, insetInlineStart: 0 },
  tool: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 28,
    height: 28,
    padding: 0,
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: C.line,
    backgroundColor: { default: C.panel, ":hover": C.sunken },
    color: { default: C.muted, ":hover": C.ink, ":disabled": C.faint },
    cursor: { default: "pointer", ":disabled": "default" },
    opacity: { default: 1, ":disabled": 0.55 },
  },
  legend: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    columnGap: 14,
    rowGap: 4,
    marginTop: 6,
    fontSize: 12,
    color: C.muted,
  },
  hint: { color: C.faint },
  dot: { display: "inline-block", width: 8, height: 8, borderRadius: 999, marginInlineEnd: 5, flexShrink: 0 },
  ring: { backgroundColor: "transparent", borderWidth: 1.5, borderStyle: "solid", borderColor: C.gold },
})
