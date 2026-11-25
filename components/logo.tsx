import * as stylex from "@stylexjs/stylex"

/**
 * Kaaru's mark: a K pieced together like patchwork. The stem and upper arm
 * take the text color; the lower arm is the swapped-in piece, in thread red.
 */
export function KaaruMark({ size = 22 }: { size?: number }) {
  return (
    <svg viewBox="7.2 6 19.4 20" width={size * 0.97} height={size} aria-hidden {...stylex.props(styles.mark)}>
      <g transform="translate(-0.4 0)">
        <rect x="8" y="7" width="5.2" height="18" rx="1.3" fill="currentColor" />
        <path d="M14.6 15.1 20.4 7h5.4l-7.4 9.9z" fill="currentColor" />
        <path d="M14.6 16.9h3.8l7.4 8.1h-5.4z" fill="#e0603f" />
      </g>
    </svg>
  )
}

export function KaaruLogo({ size = 22 }: { size?: number }) {
  return (
    <span {...stylex.props(styles.logo)}>
      <KaaruMark size={size} />
      <span {...stylex.props(styles.word)} style={{ fontSize: size * 1.05 }}>
        Kaaru
      </span>
    </span>
  )
}

const styles = stylex.create({
  mark: { display: "block", flexShrink: 0 },
  logo: { display: "inline-flex", alignItems: "center", gap: 8 },
  word: { fontWeight: 400, letterSpacing: "-0.04em", lineHeight: 1 },
})
