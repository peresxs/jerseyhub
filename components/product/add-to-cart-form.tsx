"use client"

import { useState } from "react"
import { ShoppingBag } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/components/cart/cart-provider"
import type { Size } from "@/lib/types"
import { cn } from "@/lib/utils"

export function AddToCartForm({ jerseyId, sizes }: { jerseyId: string; sizes: Size[] }) {
  const [size, setSize] = useState<Size | null>(null)
  const [added, setAdded] = useState(false)
  const { add } = useCart()

  return (
    <form className="flex flex-col gap-4" data-jersey-id={jerseyId} onSubmit={(event) => { event.preventDefault(); if (size) { add(jerseyId, size); setAdded(true) } }}>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-semibold">Tamanho</legend>
        <div className="flex flex-wrap gap-2">
          {sizes.map((option) => (
            <label
              key={option}
              className={cn(
                "flex h-11 min-w-12 cursor-pointer items-center justify-center rounded-md border bg-card px-3 text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                size === option ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary",
              )}
            >
              <input
                type="radio"
                name="size"
                value={option}
                checked={size === option}
                onChange={() => setSize(option)}
                className="sr-only"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
      <button
        type="submit"
        disabled={!size}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <ShoppingBag className="size-4" aria-hidden="true" />
        {size ? "Adicionar ao carrinho" : "Escolhe um tamanho"}
      </button>
      {added && <p role="status" className="text-sm">Adicionada ao carrinho. <Link href="/carrinho" className="font-semibold underline">Ver carrinho</Link></p>}
    </form>
  )
}
