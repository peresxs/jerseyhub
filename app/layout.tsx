import type { Metadata, Viewport } from "next"
import { Montserrat } from "next/font/google"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { MobileTabBar } from "@/components/mobile-tab-bar"
import { CartProvider } from "@/components/cart/cart-provider"
import { getCartItems } from "@/lib/cart"
import { createClient } from "@/lib/supabase/server"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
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
  themeColor: "#116845",
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const initialItems = await getCartItems(user?.id ?? null)

  return (
    <html lang="pt-PT" className={`${montserrat.variable} bg-background`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <CartProvider key={user?.id ?? "visitante"} userId={user?.id ?? null} initialItems={initialItems}>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
          <MobileTabBar />
        </CartProvider>
      </body>
    </html>
  )
}
