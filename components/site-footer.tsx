import Link from "next/link"
import { Logo } from "@/components/logo"

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:justify-between">
        <div className="flex max-w-sm flex-col gap-3">
          <Logo inverted />
          <p className="text-sm leading-relaxed text-primary-foreground/75">
            Camisolas de seleções e clubes de todo o mundo, num só lugar. Projeto PAP 2026/2027.
          </p>
        </div>
        <nav aria-label="Rodapé" className="flex gap-12 text-sm">
          <div className="flex flex-col gap-2">
            <p className="font-display text-base font-bold uppercase tracking-wide text-accent">Loja</p>
            <Link href="/catalogo" className="text-primary-foreground/75 hover:text-primary-foreground">
              Catálogo
            </Link>
            <Link href="/catalogo?teamType=selecao" className="text-primary-foreground/75 hover:text-primary-foreground">
              Seleções
            </Link>
            <Link href="/catalogo?teamType=clube" className="text-primary-foreground/75 hover:text-primary-foreground">
              Clubes
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-display text-base font-bold uppercase tracking-wide text-accent">Conta</p>
            <Link href="/conta" className="text-primary-foreground/75 hover:text-primary-foreground">
              A minha conta
            </Link>
            <Link href="/carrinho" className="text-primary-foreground/75 hover:text-primary-foreground">
              Carrinho
            </Link>
          </div>
        </nav>
      </div>
      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-primary-foreground/60">
          {"© 2026 JerseyHub · Gustavo Peres Viana · Técnico de Informática e Gestão"}
        </p>
      </div>
    </footer>
  )
}
