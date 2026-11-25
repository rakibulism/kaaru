// Draws the Kaaru mosaic mark and writes every brand file from one source.
//   app/icon.svg                     favicon (5×5 grid, reads at 16px)
//   app/apple-icon.png               180px home-screen icon (7×7, full bleed)
//   public/brand/kaaru-icon.svg      app icon on a dark tile (7×7)
//   public/brand/kaaru-icon-small.svg  app icon for 32px and below (5×5)
//   public/brand/kaaru-icon-512.png
//   public/brand/kaaru-mark-ink.svg / kaaru-mark-light.svg  mark without a tile
// Grids live in components/logo-grids.json so the React mark draws the same thing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const grids = JSON.parse(readFileSync(join(root, "components", "logo-grids.json"), "utf8"))

export const COLORS = { ink: "#181715", cream: "#f6f5f1", red: "#e0603f" }

// X = letter tile, R = the swapped-in tile, . = background tile
function cells(grid, { on, off, red }, box = 64, inset) {
  const n = grid.length
  const pad = inset ?? box * (n === 7 ? 0.148 : 0.156)
  const pitch = (box - pad * 2) / n
  const size = pitch * (n === 7 ? 0.85 : 0.84)
  const rx = size * 0.23
  const off0 = (pitch - size) / 2
  let out = ""
  grid.forEach((row, y) =>
    [...row].forEach((c, x) => {
      const fill = c === "X" ? on : c === "R" ? red : off
      if (!fill) return
      const px = (pad + x * pitch + off0).toFixed(2)
      const py = (pad + y * pitch + off0).toFixed(2)
      out += `<rect x="${px}" y="${py}" width="${size.toFixed(2)}" height="${size.toFixed(2)}" rx="${rx.toFixed(2)}" fill="${fill}"/>`
    }),
  )
  return out
}

const svg = (body, { bg, rx = 14 } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${bg ? `<rect width="64" height="64" rx="${rx}" fill="${bg}"/>` : ""}${body}</svg>\n`

const onDark = { on: COLORS.cream, off: "#2a2825", red: COLORS.red }
const icon = svg(cells(grids.large, onDark), { bg: COLORS.ink })
const iconSmall = svg(cells(grids.small, onDark), { bg: COLORS.ink })
const appleSvg = svg(cells(grids.large, onDark, 64, 12), { bg: COLORS.ink, rx: 0 })
const markInk = svg(cells(grids.large, { on: COLORS.ink, off: "rgba(24,23,21,0.08)", red: COLORS.red }, 64, 0))
const markLight = svg(cells(grids.large, { on: COLORS.cream, off: "rgba(246,245,241,0.10)", red: COLORS.red }, 64, 0))

mkdirSync(join(root, "public", "brand"), { recursive: true })
writeFileSync(join(root, "app", "icon.svg"), iconSmall)
writeFileSync(join(root, "public", "brand", "kaaru-icon.svg"), icon)
writeFileSync(join(root, "public", "brand", "kaaru-icon-small.svg"), iconSmall)
writeFileSync(join(root, "public", "brand", "kaaru-mark-ink.svg"), markInk)
writeFileSync(join(root, "public", "brand", "kaaru-mark-light.svg"), markLight)
await sharp(Buffer.from(appleSvg), { density: 1200 }).resize(180, 180).png().toFile(join(root, "app", "apple-icon.png"))
await sharp(Buffer.from(icon), { density: 1200 }).resize(512, 512).png().toFile(join(root, "public", "brand", "kaaru-icon-512.png"))
console.log("brand: icon.svg, apple-icon.png, 5 brand files")
