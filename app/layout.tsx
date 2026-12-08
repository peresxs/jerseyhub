import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "JerseyHub",
  description: "Loja online de camisolas de futebol de seleções e clubes de todo o mundo.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT" className="bg-background">
      <body>{children}</body>
    </html>
  )
}
