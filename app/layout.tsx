import type { Metadata, Viewport } from "next"
import { Barlow_Condensed, Inter } from "next/font/google"
import { SiteHeader } from "@/components/site-header"
import { CartProvider } from "@/components/cart/cart-provider"
import { SiteFooter } from "@/components/site-footer"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
})

export const metadata: Metadata = {
  title: {
    default: "JerseyHub — Camisolas de futebol de todo o mundo",
    template: "%s | JerseyHub",
  },
  description:
    "Loja online de camisolas de futebol de seleções e clubes de todo o mundo. Pesquisa por equipa, país, liga ou época.",
}

export const viewport: Viewport = {
  themeColor: "#0b1b3a",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT" className={`${inter.variable} ${barlow.variable} bg-background`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <CartProvider>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  )
}
