import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { TopBar } from "./component"

export default function Example() {
  return (
    <div {...stylex.props(styles.aura)}>
      <TopBar {...sample} />
    </div>
  )
}

const styles = stylex.create({
  aura: {
    paddingInline: 16,
    backgroundColor: "#F4EAE5",
    backgroundImage: "radial-gradient(40% 160% at 30% 0%, #FF8A5Ccc, transparent 72%), radial-gradient(40% 160% at 85% 100%, #FFC24Bb3, transparent 70%)",
  },
})
