"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import { useCart } from "@/components/cart/cart-provider"
import type { CartCatalogItem } from "@/lib/types"
import { formatPrice } from "@/lib/utils"

const SHIPPING = 3.99
const FREE_SHIPPING_FROM = 50

export function CartView({ catalog, isAuthenticated }: { catalog: CartCatalogItem[]; isAuthenticated: boolean }) {
  const { items, change, remove } = useCart()
  const byId = new Map(catalog.map((jersey) => [jersey.id, jersey]))
  const lines = items.flatMap((item) => {
    const jersey = byId.get(item.jerseyId)
    return jersey ? [{ ...item, jersey }] : []
  })
  const subtotal = lines.reduce((sum, line) => sum + line.jersey.price * line.quantity, 0)
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING
  const total = subtotal + shipping

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:py-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold md:text-4xl">O teu carrinho</h1>
        <p className="text-sm text-muted-foreground">
          {isAuthenticated
            ? "O carrinho fica guardado na tua conta e sincroniza entre dispositivos."
            : "Sem sessão iniciada o carrinho é temporário. Entra na conta para o guardar."}
        </p>
      </div>

      {lines.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-xl border bg-card px-6 py-16 text-center">
          <ShoppingBag className="size-9 text-muted-foreground" aria-hidden="true" />
          <h2 className="text-xl font-bold">O carrinho está vazio</h2>
          <p className="text-muted-foreground">Encontra a tua próxima camisola no catálogo.</p>
          <Link
            href="/catalogo"
            className="mt-2 inline-flex h-11 items-center rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Explorar catálogo
          </Link>
        </div>
      ) : (
        <div className="grid items-start gap-5 md:grid-cols-[1.6fr_1fr]">
          <ul className="flex flex-col gap-3">
            {lines.map(({ jersey, size, quantity }) => (
              <li key={`${jersey.id}-${size}`} className="flex gap-3 rounded-xl border bg-card p-3 md:gap-4 md:p-4">
                <Link
                  href={`/camisola/${jersey.slug}`}
                  className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-lg bg-muted md:w-24"
                >
                  <Image src={jersey.image} alt={`Camisola ${jersey.name}`} fill sizes="96px" className="object-cover" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <Link href={`/camisola/${jersey.slug}`} className="text-sm font-semibold leading-snug md:text-base">
                    {jersey.name}
                  </Link>
                  <p className="text-xs text-muted-foreground md:text-sm">
                    Tamanho {size} · {formatPrice(jersey.price)}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center rounded-lg border">
                      <button
                        type="button"
                        onClick={() => change(jersey.id, size, quantity - 1)}
                        disabled={quantity <= 1}
                        aria-label={`Diminuir quantidade de ${jersey.name}`}
                        className="flex size-9 items-center justify-center rounded-l-lg transition-colors hover:bg-muted disabled:opacity-40"
                      >
                        <Minus className="size-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold" aria-live="polite">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => change(jersey.id, size, quantity + 1)}
                        disabled={quantity >= 10}
                        aria-label={`Aumentar quantidade de ${jersey.name}`}
                        className="flex size-9 items-center justify-center rounded-r-lg transition-colors hover:bg-muted disabled:opacity-40"
                      >
                        <Plus className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(jersey.id, size)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-destructive md:text-sm"
                      aria-label={`Remover ${jersey.name}, tamanho ${size}`}
                    >
                      <Trash2 className="size-4" aria-hidden="true" /> Remover
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="flex flex-col gap-3 rounded-xl border bg-card p-5 md:sticky md:top-40">
            <h2 className="text-lg font-bold">Resumo da encomenda</h2>
            <dl className="flex flex-col gap-2 border-t pt-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="font-medium">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Envio</dt>
                <dd className="font-medium">{shipping === 0 ? "Grátis" : formatPrice(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t pt-3 text-base font-bold">
                <dt>Total</dt>
                <dd className="text-primary">{formatPrice(total)}</dd>
              </div>
            </dl>
            <button
              type="button"
              disabled
              className="mt-1 h-11 rounded-lg bg-primary font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
            >
              Finalizar compra
            </button>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Protótipo académico: o pagamento e as encomendas não estão disponíveis. Valores ilustrativos.
            </p>
            <Link href="/catalogo" className="text-sm font-semibold text-primary underline underline-offset-4">
              Continuar a explorar
            </Link>
          </aside>
        </div>
      )}
    </main>
  )
}
