"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Heart, Home, Search, ShoppingBag, User } from "lucide-react"
import { useCart } from "@/components/cart/cart-provider"
import { cn } from "@/lib/utils"

const items = [
  { href: "/", label: "Início", icon: Home },
  { href: "/catalogo", label: "Pesquisar", icon: Search },
  { href: "/conta", label: "Favoritos", icon: Heart },
  { href: "/carrinho", label: "Carrinho", icon: ShoppingBag },
  { href: "/conta", label: "Perfil", icon: User },
]

export function MobileTabBar() {
  const pathname = usePathname()
  const { count } = useCart()
  const activeIndex = items.findIndex((item) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
  )

  return (
    <nav
      aria-label="Navegação rápida"
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-card pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="flex items-stretch">
        {items.map((item, index) => {
          const active = index === activeIndex
          const Icon = item.icon
          return (
            <li key={item.label} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                <span className="relative">
                  <Icon className={cn("size-5", active && "stroke-[2.5]")} aria-hidden="true" />
                  {item.label === "Carrinho" && count > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute -right-2 -top-1.5 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold leading-none text-accent-foreground"
                    >
                      {count > 9 ? "9+" : count}
                    </span>
                  )}
                </span>
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
