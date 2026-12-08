"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Logo } from "@/components/logo"

export function MobileMenu({ leagues, seasons }: { leagues: string[]; seasons: string[] }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open])

  const sections = [
    {
      title: "Loja",
      links: [
        { href: "/", label: "Início" },
        { href: "/catalogo", label: "Catálogo" },
        { href: "/catalogo?teamType=clube", label: "Clubes" },
        { href: "/catalogo?teamType=selecao", label: "Seleções" },
      ],
    },
    {
      title: "Ligas",
      links: leagues.map((league) => ({ href: `/catalogo?league=${encodeURIComponent(league)}`, label: league })),
    },
    {
      title: "Épocas",
      links: seasons.map((season) => ({ href: `/catalogo?season=${encodeURIComponent(season)}`, label: season })),
    },
    {
      title: "Conta",
      links: [
        { href: "/conta", label: "A minha conta" },
        { href: "/carrinho", label: "Carrinho" },
      ],
    },
  ]

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Abrir menu"
        aria-expanded={open}
        className="flex size-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted lg:hidden"
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex flex-col bg-card lg:hidden">
          <div className="flex h-16 shrink-0 items-center justify-between border-b px-4">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              className="flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-muted"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Menu principal" className="flex-1 overflow-y-auto px-4 py-6">
            <div className="flex flex-col gap-7">
              {sections.map((section) => (
                <div key={section.title} className="flex flex-col gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{section.title}</p>
                  <ul className="flex flex-col">
                    {section.links.map((link) => (
                      <li key={link.href + link.label}>
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="block border-b border-border/70 py-2.5 text-base font-medium text-foreground transition-colors hover:text-primary"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
