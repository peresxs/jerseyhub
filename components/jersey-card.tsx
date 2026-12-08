import Image from "next/image"
import Link from "next/link"
import type { Jersey } from "@/lib/types"
import { formatPrice, kitLabels } from "@/lib/utils"

export function JerseyCard({ jersey, priority = false }: { jersey: Jersey; priority?: boolean }) {
  const badge = jersey.isNew ? "Novo" : jersey.featured ? "Mais vendido" : null

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={jersey.image || "/placeholder.svg"}
          alt={`Camisola ${jersey.name}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {badge && (
          <span className="absolute left-2 top-2 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-accent-foreground md:text-xs">
            {badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3 md:p-4">
        <h3 className="text-pretty text-sm font-semibold leading-snug md:text-base">
          <Link href={`/camisola/${jersey.slug}`} className="after:absolute after:inset-0">
            {jersey.name}
          </Link>
        </h3>
        <p className="text-xs text-muted-foreground">
          {jersey.league} · {kitLabels[jersey.kit]}
        </p>
        <p className="mt-auto pt-2 text-base font-bold text-primary md:text-lg">{formatPrice(jersey.price)}</p>
      </div>
    </article>
  )
}
