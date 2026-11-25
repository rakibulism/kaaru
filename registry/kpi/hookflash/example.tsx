import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Kpi } from "./component"

export default function Example() {
  return (
    <div {...stylex.props(styles.aura)}>
      <Kpi {...sample} />
    </div>
  )
}

const styles = stylex.create({
  aura: {
    padding: 16,
    backgroundColor: "#F4EAE5",
    backgroundImage: "radial-gradient(70% 80% at 20% 0%, #FF8A5Ccc, transparent 72%), radial-gradient(70% 80% at 100% 100%, #FFC24Bb3, transparent 70%)",
  },
})
