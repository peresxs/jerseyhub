"use client"

import { useCart } from "@/components/cart/cart-provider"

export function CartBadge() {
  const { count } = useCart()
  if (count === 0) return null
  return (
    <span
      aria-hidden="true"
      className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold leading-none text-accent-foreground"
    >
      {count > 9 ? "9+" : count}
    </span>
  )
}
