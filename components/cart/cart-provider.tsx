"use client"

import { createContext, useContext, useState } from "react"
import type { CartItem, Size } from "@/lib/types"

type CartContextValue = {
  items: CartItem[]
  add: (jerseyId: string, size: Size) => void
  change: (jerseyId: string, size: Size, quantity: number) => void
  remove: (jerseyId: string, size: Size) => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  function add(jerseyId: string, size: Size) {
    setItems((current) => {
      const found = current.find((item) => item.jerseyId === jerseyId && item.size === size)
      return found
        ? current.map((item) => item === found ? { ...item, quantity: Math.min(item.quantity + 1, 10) } : item)
        : [...current, { jerseyId, size, quantity: 1 }]
    })
  }
  function change(jerseyId: string, size: Size, quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) return
    setItems((current) => current.map((item) => item.jerseyId === jerseyId && item.size === size ? { ...item, quantity } : item))
  }
  function remove(jerseyId: string, size: Size) {
    setItems((current) => current.filter((item) => item.jerseyId !== jerseyId || item.size !== size))
  }
  return <CartContext.Provider value={{ items, add, change, remove }}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error("CartProvider em falta")
  return context
}
