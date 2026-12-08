"use client"

import { createContext, useContext, useMemo, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import type { CartItem, Size } from "@/lib/types"

type CartContextValue = {
  items: CartItem[]
  count: number
  add: (jerseyId: string, size: Size) => void
  change: (jerseyId: string, size: Size, quantity: number) => void
  remove: (jerseyId: string, size: Size) => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({
  children,
  userId,
  initialItems,
}: {
  children: React.ReactNode
  userId: string | null
  initialItems: CartItem[]
}) {
  const [items, setItems] = useState<CartItem[]>(initialItems)
  const supabase = useMemo(() => (userId ? createClient() : null), [userId])

  async function saveItem(jerseyId: string, size: Size, quantity: number) {
    if (!supabase || !userId) return
    const { error } = await supabase
      .from("cart_items")
      .upsert({ user_id: userId, jersey_id: jerseyId, size, quantity }, { onConflict: "user_id,jersey_id,size" })
    if (error) console.error("[cart] guardar item:", error.message)
  }

  async function deleteItem(jerseyId: string, size: Size) {
    if (!supabase || !userId) return
    const { error } = await supabase
      .from("cart_items")
      .delete()
      .eq("user_id", userId)
      .eq("jersey_id", jerseyId)
      .eq("size", size)
    if (error) console.error("[cart] remover item:", error.message)
  }

  function add(jerseyId: string, size: Size) {
    const found = items.find((item) => item.jerseyId === jerseyId && item.size === size)
    const quantity = found ? Math.min(found.quantity + 1, 10) : 1
    setItems(
      found
        ? items.map((item) => (item === found ? { ...item, quantity } : item))
        : [...items, { jerseyId, size, quantity: 1 }],
    )
    void saveItem(jerseyId, size, quantity)
  }

  function change(jerseyId: string, size: Size, quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) return
    setItems(items.map((item) => (item.jerseyId === jerseyId && item.size === size ? { ...item, quantity } : item)))
    void saveItem(jerseyId, size, quantity)
  }

  function remove(jerseyId: string, size: Size) {
    setItems(items.filter((item) => item.jerseyId !== jerseyId || item.size !== size))
    void deleteItem(jerseyId, size)
  }

  const count = items.reduce((sum, item) => sum + item.quantity, 0)

  return <CartContext.Provider value={{ items, count, add, change, remove }}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error("CartProvider em falta")
  return context
}
