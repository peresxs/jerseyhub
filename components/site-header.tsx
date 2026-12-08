import Link from "next/link"
import { Search, ShoppingBag, User } from "lucide-react"
import { Logo } from "@/components/logo"
import { CartBadge } from "@/components/cart/cart-badge"

const navLinks = [
  { href: "/catalogo", label: "Catálogo" },
  { href: "/catalogo?teamType=selecao", label: "Seleções" },
  { href: "/catalogo?teamType=clube", label: "Clubes" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
      <p className="bg-primary px-4 py-2 text-center text-xs text-primary-foreground">Protótipo académico · Imagens e preços ilustrativos · Sem vendas reais</p>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Logo />
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <Link
            href="/catalogo"
            className="flex size-10 items-center justify-center rounded-md hover:bg-muted"
            aria-label="Pesquisar camisolas"
          >
            <Search className="size-5" aria-hidden="true" />
          </Link>
          <Link
            href="/conta"
            className="flex size-10 items-center justify-center rounded-md hover:bg-muted"
            aria-label="A minha conta"
          >
            <User className="size-5" aria-hidden="true" />
          </Link>
          <Link
            href="/carrinho"
            className="relative flex size-10 items-center justify-center rounded-md hover:bg-muted"
            aria-label="Carrinho"
          >
            <ShoppingBag className="size-5" aria-hidden="true" />
            <CartBadge />
          </Link>
        </div>
      </div>
      <nav aria-label="Secções" className="border-t md:hidden">
        <ul className="mx-auto flex max-w-6xl items-center gap-5 overflow-x-auto px-4 py-2 text-sm font-medium">
          {navLinks.map((link) => (
            <li key={link.href} className="shrink-0">
              <Link href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
