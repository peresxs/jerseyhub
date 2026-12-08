import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronRight } from "lucide-react"
import { JerseyCard } from "@/components/jersey-card"
import { AddToCartForm } from "@/components/product/add-to-cart-form"
import { FavoriteButton } from "@/components/product/favorite-button"
import { getJerseyBySlug, getRelatedJerseys } from "@/lib/catalog"
import { getFavoriteState } from "@/lib/favorites"
import { formatPrice, kitLabels } from "@/lib/utils"

export async function generateMetadata({ params }: PageProps<"/camisola/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const jersey = await getJerseyBySlug(slug)
  if (!jersey) return { title: "Camisola não encontrada" }
  return { title: jersey.name, description: jersey.description }
}

export default async function JerseyPage({ params }: PageProps<"/camisola/[slug]">) {
  const { slug } = await params
  const jersey = await getJerseyBySlug(slug)
  if (!jersey) notFound()

  const [related, favorite] = await Promise.all([getRelatedJerseys(jersey), getFavoriteState(jersey.id)])
  const details = [
    { label: "Equipa", value: jersey.team },
    { label: "País", value: jersey.country },
    { label: "Liga", value: jersey.league },
    { label: "Época", value: jersey.season },
    { label: "Equipamento", value: kitLabels[jersey.kit] },
  ]

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-6 md:py-8">
      <nav aria-label="Caminho" className="flex items-center gap-1.5 text-xs text-muted-foreground md:text-sm">
        <Link href="/" className="transition-colors hover:text-primary">
          Início
        </Link>
        <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
        <Link href="/catalogo" className="transition-colors hover:text-primary">
          Catálogo
        </Link>
        <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate font-medium text-foreground">{jersey.name}</span>
      </nav>

      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <div className="relative aspect-square overflow-hidden rounded-2xl border bg-muted">
          <Image
            src={jersey.image || "/placeholder.svg"}
            alt={`Camisola ${jersey.name}`}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">
              {jersey.teamType === "selecao" ? "Seleção" : "Clube"} · {jersey.league}
            </p>
            <h1 className="text-balance text-2xl font-extrabold leading-tight md:text-4xl">{jersey.name}</h1>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-2xl font-bold text-primary md:text-3xl">{formatPrice(jersey.price)}</p>
              <FavoriteButton
                jerseyId={jersey.id}
                initialFavorite={favorite.isFavorite}
                isAuthenticated={favorite.isAuthenticated}
              />
            </div>
          </div>

          <p className="text-pretty leading-relaxed text-muted-foreground">{jersey.description}</p>

          <AddToCartForm jerseyId={jersey.id} sizes={jersey.sizes} />

          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 rounded-xl border bg-card p-4 text-sm">
            {details.map((detail) => (
              <div key={detail.label} className="flex flex-col gap-0.5">
                <dt className="text-muted-foreground">{detail.label}</dt>
                <dd className="font-medium">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="relacionadas" className="flex flex-col gap-5">
          <h2 id="relacionadas" className="text-2xl font-extrabold md:text-3xl">
            Também podes gostar
          </h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {related.map((item) => (
              <JerseyCard key={item.id} jersey={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
