import type { Metadata } from "next"
import Link from "next/link"
import { JerseyCard } from "@/components/jersey-card"
import { CatalogFilters } from "@/components/catalog/catalog-filters"
import { getFilterOptions, searchJerseys } from "@/lib/catalog"
import type { CatalogFilters as Filters, TeamType } from "@/lib/types"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Pesquisa camisolas de futebol por equipa, país, liga ou época.",
}

const sortValues = ["relevancia", "preco-asc", "preco-desc", "nome"] as const
const teamTypes: TeamType[] = ["selecao", "clube"]

const pick = (value: string | string[] | undefined) => (typeof value === "string" && value ? value : undefined)

const chips = [
  { href: "/catalogo", label: "Todas", value: undefined },
  { href: "/catalogo?teamType=clube", label: "Clubes", value: "clube" },
  { href: "/catalogo?teamType=selecao", label: "Seleções", value: "selecao" },
] as const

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
    <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:py-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold md:text-4xl">Catálogo</h1>
        <p className="text-sm text-muted-foreground md:text-base">Pesquisa por equipa, país, liga ou época.</p>
      </div>

      <ul className="flex flex-wrap gap-2">
        {chips.map((chip) => {
          const active = filters.teamType === chip.value
          return (
            <li key={chip.label}>
              <Link
                href={chip.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 items-center rounded-full border px-4 text-sm font-medium transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground/80 hover:border-primary hover:text-primary",
                )}
              >
                {chip.label}
              </Link>
            </li>
          )
        })}
      </ul>

      <CatalogFilters filters={filters} options={options} />

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {results.length === 1 ? "1 camisola encontrada" : `${results.length} camisolas encontradas`}
      </p>

      {results.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {results.map((jersey, index) => (
            <JerseyCard key={jersey.id} jersey={jersey} priority={index < 4} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-xl border bg-card px-6 py-16 text-center">
          <p className="text-xl font-bold">Nenhuma camisola encontrada</p>
          <p className="text-muted-foreground">Experimenta outra pesquisa ou limpa os filtros.</p>
          <Link href="/catalogo" className="mt-2 font-semibold text-primary underline underline-offset-4">
            Limpar filtros
          </Link>
        </div>
      )}
    </main>
  )
}
