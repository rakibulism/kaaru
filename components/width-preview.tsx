"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"

import { ScaledPreview } from "./scaled-preview"

type Props = {
  src: string
  natural: { width: number; height: number }
  fullBleed: boolean
  /** The component itself, shown at its natural size without a frame. */
  children: ReactNode
}

const PAD = 48

/** Shows a variant in an iframe at a chosen width, so media queries really fire. */
export function WidthPreview({ src, natural, fullBleed, children }: Props) {
  const widths = [
    { id: "natural", label: "Natural", width: natural.width },
    { id: "375", label: "375", width: 375 },
    { id: "768", label: "768", width: 768 },
    { id: "1024", label: "1024", width: 1024 },
    { id: "1440", label: "1440", width: 1440 },
  ]
  const [choice, setChoice] = useState("natural")
  const width = widths.find((w) => w.id === choice)!.width
  const minHeight = natural.height + (fullBleed ? 0 : PAD)
  const [height, setHeight] = useState(minHeight)
  const frame = useRef<HTMLIFrameElement>(null)

  // Follow the content's height so nothing is cut off at narrow widths.
  useEffect(() => {
    const el = frame.current
    if (!el) return
    let ro: ResizeObserver | undefined
    const attach = () => {
      const doc = el.contentDocument
      if (!doc?.body) return
      const measure = () => setHeight(Math.max(minHeight, doc.documentElement.scrollHeight))
      ro?.disconnect()
      ro = new ResizeObserver(measure)
      ro.observe(doc.body)
      measure()
    }
    el.addEventListener("load", attach)
    attach()
    return () => {
      el.removeEventListener("load", attach)
      ro?.disconnect()
    }
  }, [minHeight, src, choice])

  useEffect(() => setHeight(minHeight), [choice, minHeight])

  return (
    <div {...stylex.props(styles.root)}>
      <div role="group" aria-label="Preview width" {...stylex.props(styles.bar)}>
        {widths.map((w) => (
          <button
            key={w.id}
            type="button"
            aria-pressed={choice === w.id}
            onClick={() => setChoice(w.id)}
            {...stylex.props(styles.option, choice === w.id && styles.optionOn)}
          >
            {w.label}
          </button>
        ))}
        <span {...stylex.props(styles.size)}>{width}px</span>
      </div>
      <div {...stylex.props(styles.stage)}>
        {choice === "natural" ? (
          <ScaledPreview width={natural.width} height={natural.height} padding={fullBleed ? 0 : 24}>
            {children}
          </ScaledPreview>
        ) : (
          <ScaledPreview width={width} height={height}>
            <iframe
              ref={frame}
              src={src}
              title={`Component preview at ${width} pixels wide`}
              width={width}
              height={height}
              {...stylex.props(styles.frame)}
            />
          </ScaledPreview>
        )}
      </div>
    </div>
  )
}

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column", gap: 12, minWidth: 0 },
  bar: { display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" },
  option: {
    height: 28,
    paddingInline: 10,
    borderWidth: 0,
    borderRadius: 7,
    backgroundColor: { default: "transparent", ":hover": "var(--k-sunken)" },
    color: "var(--k-muted)",
    font: "inherit",
    fontSize: 12,
    fontVariantNumeric: "tabular-nums",
    cursor: "pointer",
  },
  optionOn: { backgroundColor: { default: "var(--k-sunken)", ":hover": "var(--k-sunken)" }, color: "var(--k-text)", fontWeight: 500 },
  size: { marginLeft: "auto", fontSize: 12, color: "var(--k-faint)", fontVariantNumeric: "tabular-nums" },
  stage: {
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--k-line)",
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "var(--k-sunken)",
  },
  frame: { display: "block", borderWidth: 0, backgroundColor: "transparent" },
})
