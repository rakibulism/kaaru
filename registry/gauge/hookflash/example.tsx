import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Gauge } from "./component"

export default function Example() {
  return (
    <div {...stylex.props(styles.aura)}>
      <Gauge {...sample} />
    </div>
  )
}

const styles = stylex.create({
  aura: {
    padding: 16,
    backgroundColor: "#F4EAE5",
    backgroundImage: "radial-gradient(70% 60% at 20% 0%, #FF8A5Ccc, transparent 72%), radial-gradient(60% 60% at 100% 70%, #FFC24Bb3, transparent 70%), radial-gradient(60% 50% at 70% 110%, #F0508A8c, transparent 72%)",
  },
})
