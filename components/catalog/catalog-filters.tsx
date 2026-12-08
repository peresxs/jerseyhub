"use client"

import { useRef } from "react"
import Link from "next/link"
import { Search } from "lucide-react"
import type { CatalogFilters as Filters } from "@/lib/types"

interface Options {
  countries: string[]
  leagues: string[]
  seasons: string[]
}

const selectClass =
  "h-11 w-full rounded-lg border border-input bg-card px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring"

export function CatalogFilters({ filters, options }: { filters: Filters; options: Options }) {
  const formRef = useRef<HTMLFormElement>(null)
  const submit = () => formRef.current?.requestSubmit()
  const hasFilters = Boolean(filters.q || filters.teamType || filters.country || filters.league || filters.season)

  return (
    <form
      ref={formRef}
      action="/catalogo"
      role="search"
      key={JSON.stringify(filters)}
      className="flex flex-col gap-4 rounded-xl border bg-card p-4"
    >
      <div className="flex gap-2">
        <label htmlFor="q" className="sr-only">
          Pesquisar
        </label>
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={filters.q}
            maxLength={80}
            placeholder="Ex.: Benfica, Brasil, Serie A, 2024/25"
            className="h-11 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm"
          />
        </div>
        <button
          type="submit"
          className="h-11 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Pesquisar
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <div className="flex flex-col gap-1">
          <label htmlFor="teamType" className="text-xs font-semibold text-muted-foreground">
            Tipo
          </label>
          <select id="teamType" name="teamType" defaultValue={filters.teamType ?? ""} onChange={submit} className={selectClass}>
            <option value="">Todos</option>
            <option value="selecao">Seleções</option>
            <option value="clube">Clubes</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="country" className="text-xs font-semibold text-muted-foreground">
            País
          </label>
          <select id="country" name="country" defaultValue={filters.country ?? ""} onChange={submit} className={selectClass}>
            <option value="">Todos</option>
            {options.countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="league" className="text-xs font-semibold text-muted-foreground">
            Liga
          </label>
          <select id="league" name="league" defaultValue={filters.league ?? ""} onChange={submit} className={selectClass}>
            <option value="">Todas</option>
            {options.leagues.map((league) => (
              <option key={league} value={league}>
                {league}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="season" className="text-xs font-semibold text-muted-foreground">
            Época
          </label>
          <select id="season" name="season" defaultValue={filters.season ?? ""} onChange={submit} className={selectClass}>
            <option value="">Todas</option>
            {options.seasons.map((season) => (
              <option key={season} value={season}>
                {season}
              </option>
            ))}
          </select>
        </div>
        <div className="col-span-2 flex flex-col gap-1 md:col-span-1">
          <label htmlFor="sort" className="text-xs font-semibold text-muted-foreground">
            Ordenar
          </label>
          <select id="sort" name="sort" defaultValue={filters.sort ?? "relevancia"} onChange={submit} className={selectClass}>
            <option value="relevancia">Relevância</option>
            <option value="preco-asc">Preço: mais baixo</option>
            <option value="preco-desc">Preço: mais alto</option>
            <option value="nome">Nome (A–Z)</option>
          </select>
        </div>
      </div>

      {hasFilters && (
        <Link href="/catalogo" className="w-fit text-sm font-semibold text-primary underline underline-offset-4">
          Limpar filtros
        </Link>
      )}
    </form>
  )
}
