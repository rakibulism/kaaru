import * as stylex from "@stylexjs/stylex"

import { sample } from "../_contract"
import { Table } from "./component"

export default function Example() {
  return (
    <div {...stylex.props(styles.aura)}>
      <Table {...sample} />
    </div>
  )
}

const styles = stylex.create({
  aura: {
    padding: 16,
    backgroundColor: "#F4EAE5",
    backgroundImage: "radial-gradient(60% 60% at 10% 0%, #FF8A5Ccc, transparent 72%), radial-gradient(60% 60% at 100% 60%, #FFC24Bb3, transparent 70%), radial-gradient(50% 50% at 60% 110%, #F0508A8c, transparent 72%)",
  },
})
