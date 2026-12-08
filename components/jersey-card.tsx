import Image from "next/image"
import Link from "next/link"
import type { Jersey } from "@/lib/types"
import { formatPrice, kitLabels } from "@/lib/utils"

export function JerseyCard({ jersey, priority = false }: { jersey: Jersey; priority?: boolean }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg border bg-card">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={jersey.image || "/placeholder.svg"}
          alt={`Camisola ${jersey.name}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {jersey.isNew && (
          <span className="absolute left-3 top-3 rounded-sm bg-accent px-2 py-1 font-display text-xs font-bold uppercase tracking-wide text-accent-foreground">
            Novidade
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {jersey.league} · {kitLabels[jersey.kit]}
        </p>
        <h3 className="text-pretty font-display text-lg font-bold uppercase leading-tight">
          <Link href={`/camisola/${jersey.slug}`} className="after:absolute after:inset-0">
            {jersey.name}
          </Link>
        </h3>
        <p className="mt-auto pt-2 font-semibold">{formatPrice(jersey.price)}</p>
      </div>
    </article>
  )
}
