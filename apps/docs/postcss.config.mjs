// StyleX collects every stylex.create() rule, in this app and in the
// built @kaaru packages, at the @stylex directive in app/stylex.css.
const config = {
  plugins: {
    "@stylexjs/postcss-plugin": {
      include: ["app/**/*.{ts,tsx}", "../../packages/*/dist/**/*.js"],
      useCSSLayers: true,
    },
  },
}

export default config
