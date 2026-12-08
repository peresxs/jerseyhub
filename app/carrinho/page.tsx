import type { Metadata } from "next"
import { CartView } from "@/components/cart/cart-view"
import { getCartCatalog } from "@/lib/catalog"
import { createClient } from "@/lib/supabase/server"

export const metadata: Metadata = { title: "Carrinho" }

export default async function CartPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const catalog = await getCartCatalog()

  return <CartView catalog={catalog} isAuthenticated={Boolean(user)} />
}
