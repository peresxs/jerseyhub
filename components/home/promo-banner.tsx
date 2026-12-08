import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function PromoBanner() {
  return (
    <section aria-labelledby="retro" className="mx-auto max-w-7xl px-4 pb-2">
      <div className="relative overflow-hidden rounded-2xl">
        <Image
          src="/promo-retro.png"
          alt="Camisolas retro penduradas num balneário de madeira"
          fill
          sizes="(min-width: 1280px) 1216px, 100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/10"
          aria-hidden="true"
        />
        <div className="relative flex flex-col items-start gap-3 px-6 py-10 md:max-w-lg md:px-10 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Coleção retro</p>
          <h2 id="retro" className="text-balance text-2xl font-extrabold text-primary-foreground md:text-4xl">
            Camisolas que fizeram história.
          </h2>
          <p className="text-sm leading-relaxed text-primary-foreground/80">
            Modelos clássicos dos anos 80 e 90, outra vez disponíveis.
          </p>
          <Link
            href="/catalogo?q=Retro"
            className="mt-2 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
          >
            Ver retro
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
