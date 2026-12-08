import type { Metadata, Viewport } from "next"
import { Barlow_Condensed, Inter } from "next/font/google"
import { SiteHeader } from "@/components/site-header"
import { CartProvider } from "@/components/cart/cart-provider"
import { SiteFooter } from "@/components/site-footer"
import { getCartItems } from "@/lib/cart"
import { createClient } from "@/lib/supabase/server"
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

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const initialItems = await getCartItems(user?.id ?? null)

  return (
    <html lang="pt-PT" className={`${inter.variable} ${barlow.variable} bg-background`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <CartProvider key={user?.id ?? "visitante"} userId={user?.id ?? null} initialItems={initialItems}>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  )
}
