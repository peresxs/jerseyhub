import Link from "next/link"
import { ChevronDown, Globe, Headphones, Heart, Search, ShieldCheck, ShoppingBag, User } from "lucide-react"
import { Logo } from "@/components/logo"
import { CartBadge } from "@/components/cart/cart-badge"
import { AnnouncementBar } from "@/components/announcement-bar"
import { MobileMenu } from "@/components/mobile-menu"
import { getFilterOptions } from "@/lib/catalog"

const clubs = [
  "SL Benfica",
  "FC Porto",
  "Sporting CP",
  "FC Barcelona",
  "Real Madrid",
  "Juventus",
  "Bayern Munique",
  "Manchester United",
]

const nations = ["Portugal", "Brasil", "Argentina", "Japão", "Holanda"]

const trust = [
  { icon: Globe, label: "Envio para todo o país" },
  { icon: ShieldCheck, label: "Compra segura" },
  { icon: Headphones, label: "Suporte 24/7" },
]

function NavDropdown({
  label,
  href,
  items,
}: {
  label: string
  href: string
  items: { href: string; label: string }[]
}) {
  return (
    <li className="group relative">
      <Link
        href={href}
        className="flex items-center gap-1 py-3 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
      >
        {label}
        <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" aria-hidden="true" />
      </Link>
      <div className="invisible absolute left-0 top-full z-50 w-56 pt-1 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <ul className="rounded-xl border bg-card p-2 shadow-lg">
          {items.map((item) => (
            <li key={item.href + item.label}>
              <Link
                href={item.href}
                className="block rounded-lg px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-muted hover:text-primary"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export async function SiteHeader() {
  const { leagues, seasons } = await getFilterOptions()

  return (
    <>
      <div className="hidden bg-primary text-primary-foreground lg:block">
        <div className="mx-auto flex max-w-7xl items-center gap-5 px-4 py-3">
          <Logo inverted />
          <span className="h-9 w-px bg-primary-foreground/25" aria-hidden="true" />
          <p className="text-sm text-primary-foreground/85">Camisolas de futebol de todo o mundo.</p>
          <ul className="ml-auto flex items-center gap-6 text-xs font-medium">
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-primary-foreground/85">
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <header className="sticky top-0 z-50 shadow-sm">
        <AnnouncementBar />

        <div className="border-b bg-card">
          <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4">
            <MobileMenu leagues={leagues} seasons={seasons} />
            <Logo className="shrink-0" />

            <form action="/catalogo" role="search" className="ml-3 hidden flex-1 md:block">
              <div className="relative max-w-md">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  name="q"
                  type="search"
                  maxLength={80}
                  placeholder="Pesquisar equipa, clube ou camisola..."
                  aria-label="Pesquisar equipa, clube ou camisola"
                  className="h-10 w-full rounded-full border border-input bg-background pl-9 pr-3 text-sm"
                />
              </div>
            </form>

            <div className="ml-auto flex items-center gap-0.5">
              <Link
                href="/catalogo"
                className="flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-muted md:hidden"
                aria-label="Pesquisar camisolas"
              >
                <Search className="size-5" aria-hidden="true" />
              </Link>
              <Link
                href="/conta"
                className="hidden size-10 items-center justify-center rounded-lg transition-colors hover:bg-muted md:flex"
                aria-label="A minha conta"
              >
                <User className="size-5" aria-hidden="true" />
              </Link>
              <Link
                href="/conta"
                className="flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-muted"
                aria-label="Favoritos"
              >
                <Heart className="size-5" aria-hidden="true" />
              </Link>
              <Link
                href="/carrinho"
                className="relative flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-muted"
                aria-label="Carrinho"
              >
                <ShoppingBag className="size-5" aria-hidden="true" />
                <CartBadge />
              </Link>
            </div>
          </div>
        </div>

        <nav aria-label="Principal" className="hidden border-b bg-card lg:block">
          <ul className="mx-auto flex max-w-7xl items-center gap-7 px-4">
            <li>
              <Link
                href="/"
                className="flex items-center py-3 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                Início
              </Link>
            </li>
            <NavDropdown
              label="Clubes"
              href="/catalogo?teamType=clube"
              items={clubs.map((club) => ({ href: `/catalogo?q=${encodeURIComponent(club)}`, label: club }))}
            />
            <NavDropdown
              label="Seleções"
              href="/catalogo?teamType=selecao"
              items={nations.map((nation) => ({ href: `/catalogo?q=${encodeURIComponent(nation)}`, label: nation }))}
            />
            <NavDropdown
              label="Ligas"
              href="/catalogo"
              items={leagues.map((league) => ({ href: `/catalogo?league=${encodeURIComponent(league)}`, label: league }))}
            />
            <NavDropdown
              label="Épocas"
              href="/catalogo"
              items={seasons.map((season) => ({ href: `/catalogo?season=${encodeURIComponent(season)}`, label: season }))}
            />
          </ul>
        </nav>
      </header>
    </>
  )
}
