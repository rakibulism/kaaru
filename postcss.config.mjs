// StyleX collects every stylex.create() rule, in the catalog and in every
// registry variant, at the @stylex directive in app/stylex.css.
const config = {
  plugins: {
    "@stylexjs/postcss-plugin": {
      include: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}", "registry/**/*.{ts,tsx}", "lib/**/*.{ts,tsx}"],
      useCSSLayers: true,
    },
  },
}

export default config
