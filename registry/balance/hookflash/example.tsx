import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Balance } from "./component"

export default function Example() {
  return (
    <div {...stylex.props(styles.aura)}>
      <Balance {...sample} />
    </div>
  )
}

const styles = stylex.create({
  aura: {
    padding: 16,
    backgroundColor: "#F4EAE5",
    backgroundImage: "radial-gradient(70% 50% at 20% 0%, #FF8A5Ccc, transparent 72%), radial-gradient(60% 50% at 100% 60%, #FFC24Bb3, transparent 70%), radial-gradient(60% 40% at 70% 110%, #F0508A8c, transparent 72%)",
  },
})
