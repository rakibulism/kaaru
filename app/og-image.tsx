import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import grids from "@/components/logo-grids.json"
import { categories, variants } from "@/lib/catalog"

export const ogSize = { width: 1200, height: 630 }
export const ogAlt = "Kaaru: components for AI agents. Many looks per part, one set of props."

const BG = "#0c0b0a"
const TEXT = "#f1eee8"
const MUTED = "#8f8a81"
const LINE = "#262420"
const TILE = "#171614"
const RED = "#e0603f"

const font = (dir: string, file: string) => readFile(join(process.cwd(), "node_modules/geist/dist/fonts", dir, file))

/** A grid of tiles: X = letter tile, R = red tile, . = empty tile. */
function Mosaic({ grid, pitch, gap, empty }: { grid: string[]; pitch: number; gap: number; empty: string }) {
  const tile = pitch - gap
  return (
    <div style={{ display: "flex", flexDirection: "column", gap }}>
      {grid.map((row, y) => (
        <div key={y} style={{ display: "flex", gap }}>
          {[...row].map((c, x) => (
            <div
              key={x}
              style={{
                width: tile,
                height: tile,
                borderRadius: tile * 0.22,
                backgroundColor: c === "X" ? TEXT : c === "R" ? RED : empty,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export async function renderOg() {
  const [light, regular, mono] = await Promise.all([
    font("geist-sans", "Geist-Light.ttf"),
    font("geist-sans", "Geist-Regular.ttf"),
    font("geist-mono", "GeistMono-Regular.ttf"),
  ])

  // The big K sits in a wider field of empty tiles that runs off the right edge.
  const pad = (row: string) => "...." + row + "...."
  const blank = ".".repeat(15)
  const field = [blank, blank, ...grids.large.map(pad), blank, blank]

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", backgroundColor: BG, fontFamily: "Geist", color: TEXT }}>
        {/* tile field */}
        <div style={{ position: "absolute", top: -4, left: 465, display: "flex" }}>
          <Mosaic grid={field} pitch={58} gap={6} empty={TILE} />
        </div>
        {/* fades the field into the canvas on the left and bottom */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage: `linear-gradient(90deg, ${BG} 0%, ${BG} 44%, rgba(12,11,10,0.55) 50%, rgba(12,11,10,0) 56.5%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage: `linear-gradient(180deg, ${BG} 0%, rgba(12,11,10,0) 14%, rgba(12,11,10,0) 82%, ${BG} 100%)`,
          }}
        />

        {/* copy */}
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 720, height: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Mosaic grid={grids.small} pitch={7.2} gap={1.6} empty="rgba(241,238,232,0.12)" />
            <div style={{ fontSize: 30, fontWeight: 400, letterSpacing: "-0.04em" }}>Kaaru</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 300, letterSpacing: "-0.05em", lineHeight: 0.98 }}>
              <span>Components</span>
              <span>for AI agents.</span>
            </div>
            <div style={{ fontSize: 26, color: MUTED, letterSpacing: "-0.01em", lineHeight: 1.4 }}>
              Many looks per part. One set of props.
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                height: 48,
                padding: "0 18px",
                borderRadius: 10,
                border: `1px solid ${LINE}`,
                fontFamily: "Geist Mono",
                fontSize: 19,
                color: TEXT,
              }}
            >
              <span style={{ color: RED }}>$</span>
              <span>npx kaaru add {variants.find((v) => v.category === "sidebar")?.id ?? variants[0]?.id}</span>
            </div>
            <div style={{ display: "flex", flexShrink: 0, whiteSpace: "nowrap", fontSize: 19, color: MUTED }}>
              {variants.length} variants · {categories.length} categories
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: light, weight: 300, style: "normal" },
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  )
}
