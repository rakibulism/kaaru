import type { Metadata, Viewport } from "next"
import * as stylex from "@stylexjs/stylex"
import { color, font } from "@kaaru/tokens/tokens.stylex"

import "./globals.css"
import "./stylex.css"
import { site } from "./content"

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3272"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `Overview | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, title: `${site.name}: ${site.pitch}`, description: site.description },
  twitter: { card: "summary_large_image", title: `${site.name}: ${site.pitch}`, description: site.description },
  authors: [{ name: "Rakibul Islam", url: "https://rakibulism.space" }],
  creator: "Rakibul Islam",
  publisher: "Rakibul Islam",
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body {...stylex.props(styles.body)}>{children}</body>
    </html>
  )
}

const styles = stylex.create({
  body: {
    backgroundColor: color.canvas,
    color: color.text,
    fontFamily: font.sans,
    minHeight: "100dvh",
  },
})
