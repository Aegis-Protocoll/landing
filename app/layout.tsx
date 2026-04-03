import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Aegis Protocol — AI-Powered Risk & Compliance for HashKey Chain",
  description: "The AI-powered on-chain risk & compliance layer for HashKey Chain. Any DeFi protocol integrates in 2 lines of Solidity.",
  icons: { icon: "/favicon.png" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
