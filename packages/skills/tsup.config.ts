import { defineConfig } from "tsup"

// bundle: false keeps one output file per source file, so StyleX files
// keep their *.stylex.js names and consuming apps can compile them.
export default defineConfig({
  entry: ["src/**/*.ts", "src/**/*.tsx"],
  format: ["esm"],
  dts: true,
  bundle: false,
  clean: true,
})
