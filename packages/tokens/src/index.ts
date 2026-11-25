// StyleX vars must be imported from the .stylex file itself:
//   import { color, space } from "@kaaru/tokens/tokens.stylex"
export const tokenGroups = ["color", "space", "radius", "font", "text", "weight", "motion"] as const
export type TokenGroup = (typeof tokenGroups)[number]
