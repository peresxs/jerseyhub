import Link from "next/link"
import { Globe, Shirt, Trophy } from "lucide-react"

const categories = [
  {
    href: "/catalogo?teamType=clube",
    icon: Shirt,
    title: "Clubes",
    description: "Descobre as camisolas dos teus clubes favoritos.",
  },
  {
    href: "/catalogo?teamType=selecao",
    icon: Globe,
    title: "Seleções",
    description: "Representa o teu país.",
  },
  {
    href: "/catalogo",
    icon: Trophy,
    title: "Ligas",
    description: "Todas as competições.",
  },
]

export function CategoryCards() {
  return (
    <section aria-label="Explorar por categoria" className="relative z-10 mx-auto -mt-6 max-w-7xl px-4 md:-mt-8">
      <ul className="grid grid-cols-3 gap-2 md:gap-4">
        {categories.map(({ href, icon: Icon, title, description }) => (
          <li key={title}>
            <Link
              href={href}
              className="flex h-full flex-col items-center gap-2 rounded-xl border bg-card p-3 text-center shadow-sm transition-shadow hover:shadow-md md:flex-row md:gap-4 md:p-5 md:text-left"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-primary md:size-12">
                <Icon className="size-5 md:size-6" aria-hidden="true" />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-bold md:text-base">{title}</span>
                <span className="hidden text-xs leading-snug text-muted-foreground md:block">{description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
