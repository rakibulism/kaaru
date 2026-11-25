const path = require("path")
const dev = process.env.NODE_ENV !== "production"

// StyleX compiles stylex.create() calls to atomic class names at build time.
// rootDir is the repo root so files in packages/* hash the same way here
// as they will in any app that installs them.
module.exports = {
  presets: ["next/babel"],
  plugins: [
    [
      "@stylexjs/babel-plugin",
      {
        dev,
        runtimeInjection: false,
        enableInlinedConditionalMerge: true,
        treeshakeCompensation: true,
        aliases: { "@/*": [path.join(__dirname, "*")] },
        unstable_moduleResolution: { type: "commonJS", rootDir: path.join(__dirname, "..", "..") },
      },
    ],
  ],
}
