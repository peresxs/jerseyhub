import { createClient } from "@/lib/supabase/server"
import type { CartItem, Size } from "@/lib/types"

export async function getCartItems(userId: string | null): Promise<CartItem[]> {
  if (!userId) return []

  const supabase = await createClient()
  const { data, error } = await supabase
    .from("cart_items")
    .select("jersey_id, size, quantity")
    .eq("user_id", userId)
    .order("updated_at")

  if (error) {
    console.error("[cart] getCartItems:", error.message)
    return []
  }
  return (data as { jersey_id: string; size: Size; quantity: number }[]).map((row) => ({
    jerseyId: row.jersey_id,
    size: row.size,
    quantity: row.quantity,
  }))
}
