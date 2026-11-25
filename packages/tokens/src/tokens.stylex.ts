import * as stylex from "@stylexjs/stylex"

// Base tokens. Themes override these with stylex.createTheme, so every
// project keeps its own look on the same structure. Flat surfaces only:
// there are no shadow tokens on purpose. Floating pieces use `line`.

export const color = stylex.defineVars({
  canvas: "#fafaf9",
  surface: "#ffffff",
  sunken: "#f4f4f2",
  line: "#e7e5e2",
  lineStrong: "#d6d3cf",
  text: "#1c1b1a",
  textMuted: "#6b6864",
  textFaint: "#9a9691",
  accent: "#1c1b1a",
  accentText: "#ffffff",
  positive: "#16794a",
  warning: "#a86200",
  critical: "#c0352b",
})

export const space = stylex.defineVars({
  s1: "4px",
  s2: "8px",
  s3: "12px",
  s4: "16px",
  s5: "20px",
  s6: "24px",
  s8: "32px",
  s10: "40px",
  s12: "48px",
  gutter: "12px",
})

export const radius = stylex.defineVars({
  none: "0px",
  sm: "4px",
  md: "8px",
  lg: "12px",
  pill: "999px",
})

export const font = stylex.defineVars({
  sans: "var(--kaaru-font-sans, ui-sans-serif, system-ui, sans-serif)",
  mono: "var(--kaaru-font-mono, ui-monospace, SFMono-Regular, monospace)",
})

export const text = stylex.defineVars({
  xs: "11px",
  sm: "12px",
  md: "13px",
  lg: "15px",
  xl: "18px",
  x2: "24px",
  x3: "32px",
})

export const weight = stylex.defineVars({
  regular: "400",
  medium: "500",
  semibold: "600",
})

export const motion = stylex.defineVars({
  fast: "120ms",
  base: "180ms",
  ease: "cubic-bezier(0.2, 0, 0, 1)",
})
