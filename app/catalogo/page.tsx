import type { Metadata } from "next"
import Link from "next/link"
import { JerseyCard } from "@/components/jersey-card"
import { CatalogFilters } from "@/components/catalog/catalog-filters"
import { getFilterOptions, searchJerseys } from "@/lib/catalog"
import type { CatalogFilters as Filters, TeamType } from "@/lib/types"

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Pesquisa camisolas de futebol por equipa, país, liga ou época.",
}

const sortValues = ["relevancia", "preco-asc", "preco-desc", "nome"] as const
const teamTypes: TeamType[] = ["selecao", "clube"]

const pick = (value: string | string[] | undefined) => (typeof value === "string" && value ? value : undefined)

export default async function CatalogPage({ searchParams }: PageProps<"/catalogo">) {
  const params = await searchParams
  const options = await getFilterOptions()

  const teamType = pick(params.teamType)
  const sort = pick(params.sort)
  const country = pick(params.country)
  const league = pick(params.league)
  const season = pick(params.season)

  const filters: Filters = {
    q: pick(params.q)?.slice(0, 80),
    teamType: teamTypes.includes(teamType as TeamType) ? (teamType as TeamType) : undefined,
    country: country && options.countries.includes(country) ? country : undefined,
    league: league && options.leagues.includes(league) ? league : undefined,
    season: season && options.seasons.includes(season) ? season : undefined,
    sort: sortValues.includes(sort as Filters["sort"] & string) ? (sort as Filters["sort"]) : "relevancia",
  }

  const results = await searchJerseys(filters)

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-4xl font-extrabold uppercase md:text-5xl">Catálogo</h1>
        <p className="text-muted-foreground">Pesquisa por equipa, país, liga ou época.</p>
      </div>

      <CatalogFilters filters={filters} options={options} />

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {results.length === 1 ? "1 camisola encontrada" : `${results.length} camisolas encontradas`}
      </p>

      {results.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {results.map((jersey, index) => (
            <JerseyCard key={jersey.id} jersey={jersey} priority={index < 4} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-lg border bg-card px-6 py-16 text-center">
          <p className="font-display text-2xl font-bold uppercase">Nenhuma camisola encontrada</p>
          <p className="text-muted-foreground">Experimenta outra pesquisa ou limpa os filtros.</p>
          <Link href="/catalogo" className="mt-2 font-semibold underline underline-offset-4">
            Limpar filtros
          </Link>
        </div>
      )}
    </main>
  )
}
