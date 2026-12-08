import { jerseys } from "@/lib/data/jerseys"
import type { CatalogFilters, Jersey } from "@/lib/types"

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")

export function getAllJerseys(): Jersey[] {
  return jerseys
}

export function getFeaturedJerseys(): Jersey[] {
  return jerseys.filter((jersey) => jersey.featured)
}

export function getJerseyBySlug(slug: string): Jersey | undefined {
  return jerseys.find((jersey) => jersey.slug === slug)
}

export function getJerseyById(id: string): Jersey | undefined {
  return jerseys.find((jersey) => jersey.id === id)
}

export function getRelatedJerseys(jersey: Jersey, limit = 4): Jersey[] {
  return jerseys
    .filter((item) => item.id !== jersey.id && (item.league === jersey.league || item.country === jersey.country))
    .slice(0, limit)
}

export function searchJerseys(filters: CatalogFilters): Jersey[] {
  const query = filters.q ? normalize(filters.q.trim()) : ""

  const result = jerseys.filter((jersey) => {
    if (filters.teamType && jersey.teamType !== filters.teamType) return false
    if (filters.country && jersey.country !== filters.country) return false
    if (filters.league && jersey.league !== filters.league) return false
    if (filters.season && jersey.season !== filters.season) return false
    if (query) {
      const haystack = normalize([jersey.name, jersey.team, jersey.country, jersey.league, jersey.season].join(" "))
      return query.split(/\s+/).every((term) => haystack.includes(term))
    }
    return true
  })

  switch (filters.sort) {
    case "preco-asc":
      return [...result].sort((a, b) => a.price - b.price)
    case "preco-desc":
      return [...result].sort((a, b) => b.price - a.price)
    case "nome":
      return [...result].sort((a, b) => a.name.localeCompare(b.name, "pt"))
    default:
      return result
  }
}

const unique = (values: string[]) => Array.from(new Set(values)).sort((a, b) => a.localeCompare(b, "pt"))

export function getFilterOptions() {
  return {
    countries: unique(jerseys.map((jersey) => jersey.country)),
    leagues: unique(jerseys.map((jersey) => jersey.league)),
    seasons: unique(jerseys.map((jersey) => jersey.season)).reverse(),
  }
}
