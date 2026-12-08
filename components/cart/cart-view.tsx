"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingBag, Trash2 } from "lucide-react"
import { useCart } from "@/components/cart/cart-provider"
import type { CartCatalogItem } from "@/lib/types"
import { formatPrice } from "@/lib/utils"

export function CartView({ catalog, isAuthenticated }: { catalog: CartCatalogItem[]; isAuthenticated: boolean }) {
  const { items, change, remove } = useCart()
  const byId = new Map(catalog.map((jersey) => [jersey.id, jersey]))
  const lines = items.flatMap((item) => {
    const jersey = byId.get(item.jerseyId)
    return jersey ? [{ ...item, jersey }] : []
  })
  const total = lines.reduce((sum, line) => sum + line.jersey.price * line.quantity, 0)

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-4xl font-extrabold uppercase">O teu carrinho</h1>
        <p className="text-sm text-muted-foreground">
          {isAuthenticated
            ? "O carrinho fica guardado na tua conta e sincroniza entre dispositivos."
            : "Sem sessão iniciada o carrinho é temporário. Entra na conta para o guardar."}
        </p>
      </div>

      {lines.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-lg border bg-card px-6 py-16 text-center">
          <ShoppingBag className="size-9" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold uppercase">O carrinho está vazio</h2>
          <p className="text-muted-foreground">Encontra a tua próxima camisola no catálogo.</p>
          <Link href="/catalogo" className="rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground">
            Explorar catálogo
          </Link>
        </div>
      ) : (
        <div className="grid items-start gap-6 md:grid-cols-[2fr_1fr]">
          <ul className="flex flex-col gap-3">
            {lines.map(({ jersey, size, quantity }) => (
              <li key={`${jersey.id}-${size}`} className="flex gap-4 rounded-lg border bg-card p-4">
                <Link
                  href={`/camisola/${jersey.slug}`}
                  className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-md bg-muted"
                >
                  <Image src={jersey.image} alt={`Camisola ${jersey.name}`} fill sizes="96px" className="object-cover" />
                </Link>
                <div className="flex flex-1 flex-col gap-2">
                  <Link href={`/camisola/${jersey.slug}`} className="font-display text-lg font-bold uppercase">
                    {jersey.name}
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    Tamanho {size} · {formatPrice(jersey.price)}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label className="flex items-center gap-2 text-sm">
                      Quantidade
                      <select
                        value={quantity}
                        onChange={(event) => change(jersey.id, size, Number(event.target.value))}
                        className="rounded-md border bg-card p-2"
                      >
                        {Array.from({ length: 10 }, (_, index) => (
                          <option key={index + 1}>{index + 1}</option>
                        ))}
                      </select>
                    </label>
                    <button
                      type="button"
                      onClick={() => remove(jersey.id, size)}
                      className="inline-flex items-center gap-1 text-sm font-semibold underline"
                      aria-label={`Remover ${jersey.name}, tamanho ${size}`}
                    >
                      <Trash2 className="size-4" aria-hidden="true" /> Remover
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="flex flex-col gap-4 rounded-lg border bg-card p-6">
            <h2 className="font-display text-2xl font-bold uppercase">Resumo</h2>
            <div className="flex justify-between border-t pt-4 font-semibold">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Valores ilustrativos. O pagamento e as encomendas não estão disponíveis neste protótipo.
            </p>
            <Link href="/catalogo" className="text-sm font-semibold underline underline-offset-4">
              Continuar a explorar
            </Link>
          </aside>
        </div>
      )}
    </main>
  )
}
