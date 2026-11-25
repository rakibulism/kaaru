import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { DonutChart } from "./component"

export default function Example() {
  return (
    <div {...stylex.props(styles.aura)}>
      <DonutChart {...sample} />
    </div>
  )
}

const styles = stylex.create({
  aura: {
    padding: 16,
    backgroundColor: "#F4EAE5",
    backgroundImage: "radial-gradient(60% 80% at 10% 0%, #FF8A5Ccc, transparent 72%), radial-gradient(60% 80% at 100% 100%, #FFC24Bb3, transparent 70%)",
  },
})
