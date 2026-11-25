import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { MobileHeader } from "./component"

export default function Example() {
  return (
    <div {...stylex.props(styles.aura)}>
      <MobileHeader {...sample} />
    </div>
  )
}

const styles = stylex.create({
  aura: {
    backgroundColor: "#F4EAE5",
    backgroundImage: "radial-gradient(90% 90% at 30% 0%, #FF8A5Cc7, transparent 72%), radial-gradient(80% 80% at 90% 60%, #FFC24Ba6, transparent 70%)",
  },
})
