import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HomeHero() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 md:items-center md:py-20">
        <div className="flex flex-col gap-6">
          <p className="animate-rise font-display text-sm font-bold uppercase tracking-widest text-accent">
            Seleções · Clubes · Retro
          </p>
          <h1
            className="animate-rise text-balance font-display text-5xl font-extrabold uppercase leading-none md:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            Veste a tua equipa. <span className="text-accent">Qualquer equipa.</span>
          </h1>
          <p
            className="animate-rise max-w-md text-pretty leading-relaxed text-primary-foreground/80"
            style={{ animationDelay: "160ms" }}
          >
            Camisolas de futebol de seleções e clubes de todo o mundo. Pesquisa por equipa, país, liga ou época e
            encontra a tua em segundos.
          </p>
          <div className="animate-rise flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
            <Link
              href="/catalogo"
              className="inline-flex h-12 items-center gap-2 rounded-md bg-accent px-6 font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              Ver catálogo
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/catalogo?teamType=selecao"
              className="inline-flex h-12 items-center rounded-md border border-primary-foreground/30 px-6 font-semibold transition-colors hover:bg-primary-foreground/10"
            >
              Seleções
            </Link>
          </div>
        </div>
        <div className="animate-rise relative aspect-[4/3] overflow-hidden rounded-lg" style={{ animationDelay: "200ms" }}>
          <Image
            src="/hero-kitroom.png"
            alt="Camisolas de várias equipas penduradas num balneário"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
