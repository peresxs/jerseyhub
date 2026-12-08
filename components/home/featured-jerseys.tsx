import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { JerseyCard } from "@/components/jersey-card"
import type { Jersey } from "@/lib/types"

export function FeaturedJerseys({ jerseys }: { jerseys: Jersey[] }) {
  return (
    <section aria-labelledby="mais-vendidos" className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 md:py-14">
      <div className="flex items-end justify-between gap-4">
        <h2 id="mais-vendidos" className="text-2xl font-extrabold md:text-3xl">
          Mais Vendidos
        </h2>
        <Link
          href="/catalogo"
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-accent"
        >
          Ver todos
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {jerseys.slice(0, 4).map((jersey, index) => (
          <JerseyCard key={jersey.id} jersey={jersey} priority={index < 2} />
        ))}
      </div>
    </section>
  )
}
