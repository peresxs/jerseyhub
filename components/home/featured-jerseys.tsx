import Link from "next/link"
import { JerseyCard } from "@/components/jersey-card"
import type { Jersey } from "@/lib/types"

export function FeaturedJerseys({ jerseys }: { jerseys: Jersey[] }) {
  return (
    <section aria-labelledby="destaques" className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14">
      <div className="flex items-end justify-between gap-4">
        <h2 id="destaques" className="font-display text-3xl font-extrabold uppercase md:text-4xl">
          Em destaque
        </h2>
        <Link href="/catalogo" className="text-sm font-semibold underline underline-offset-4">
          Ver todas
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {jerseys.slice(0, 4).map((jersey, index) => (
          <JerseyCard key={jersey.id} jersey={jersey} priority={index < 2} />
        ))}
      </div>
    </section>
  )
}
