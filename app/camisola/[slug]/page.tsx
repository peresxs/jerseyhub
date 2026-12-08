import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronLeft } from "lucide-react"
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
    <main className="mx-auto flex max-w-6xl flex-col gap-14 px-4 py-8">
      <Link href="/catalogo" className="inline-flex w-fit items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ChevronLeft className="size-4" aria-hidden="true" />
        Voltar ao catálogo
      </Link>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-lg border bg-muted">
          <Image
            src={jersey.image || "/placeholder.svg"}
            alt={`Camisola ${jersey.name}`}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              {jersey.teamType === "selecao" ? "Seleção" : "Clube"} · {jersey.league}
            </p>
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-balance font-display text-4xl font-extrabold uppercase leading-none md:text-5xl">
                {jersey.name}
              </h1>
              <FavoriteButton
                jerseyId={jersey.id}
                initialFavorite={favorite.isFavorite}
                isAuthenticated={favorite.isAuthenticated}
              />
            </div>
            <p className="text-2xl font-semibold">{formatPrice(jersey.price)}</p>
          </div>
          <p className="text-pretty leading-relaxed text-muted-foreground">{jersey.description}</p>
          <AddToCartForm jerseyId={jersey.id} sizes={jersey.sizes} />
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-t pt-6 text-sm">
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
        <section aria-labelledby="relacionadas" className="flex flex-col gap-6">
          <h2 id="relacionadas" className="font-display text-3xl font-extrabold uppercase">
            Também podes gostar
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((item) => (
              <JerseyCard key={item.id} jersey={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
