import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Header } from "./component"

export default function Example() {
  return (
    <div {...stylex.props(styles.aura)}>
      <Header {...sample} />
    </div>
  )
}

const styles = stylex.create({
  aura: {
    padding: 24,
    backgroundColor: "#F4EAE5",
    backgroundImage: "radial-gradient(50% 90% at 30% 0%, #FF8A5Ccc, transparent 72%), radial-gradient(45% 90% at 90% 60%, #FFC24Bb3, transparent 70%)",
  },
})
