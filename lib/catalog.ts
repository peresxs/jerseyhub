import { createClient } from "@/lib/supabase/server"
import type { CartCatalogItem, CatalogFilters, Jersey, KitType, Size, TeamType } from "@/lib/types"

const BUCKET = "jerseys"

export function jerseyImageUrl(path: string) {
  if (!path) return "/placeholder.svg"
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`
}

type CatalogRow = {
  id: string
  slug: string
  name: string
  season: string
  kit: KitType
  price_cents: number
  description: string
  featured: boolean
  is_new: boolean
  team: string
  team_kind: TeamType
  country: string
  league: string | null
  image_path: string
  sizes: Size[] | null
}

const COLUMNS = "id, slug, name, season, kit, price_cents, description, featured, is_new, team, team_kind, country, league, image_path, sizes"

function toJersey(row: CatalogRow): Jersey {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    team: row.team,
    teamType: row.team_kind,
    country: row.country,
    league: row.league ?? "Sem liga",
    season: row.season,
    kit: row.kit,
    price: row.price_cents / 100,
    sizes: row.sizes ?? [],
    image: jerseyImageUrl(row.image_path),
    description: row.description,
    featured: row.featured,
    isNew: row.is_new,
  }
}

export async function searchJerseys(filters: CatalogFilters): Promise<Jersey[]> {
  const supabase = await createClient()
  const { data, error } = await supabase.rpc("search_jerseys", {
    p_q: filters.q ?? null,
    p_team_kind: filters.teamType ?? null,
    p_country: filters.country ?? null,
    p_league: filters.league ?? null,
    p_season: filters.season ?? null,
    p_sort: filters.sort ?? "relevancia",
  })

  if (error) {
    console.error("[catalog] search_jerseys:", error.message)
    return []
  }
  return (data as CatalogRow[]).map(toJersey)
}

export async function getFeaturedJerseys(limit = 4): Promise<Jersey[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("catalog_jerseys")
    .select(COLUMNS)
    .eq("featured", true)
    .order("name")
    .limit(limit)

  if (error) {
    console.error("[catalog] getFeaturedJerseys:", error.message)
    return []
  }
  return (data as CatalogRow[]).map(toJersey)
}

export async function getJerseyBySlug(slug: string): Promise<Jersey | undefined> {
  const supabase = await createClient()
  const { data, error } = await supabase.from("catalog_jerseys").select(COLUMNS).eq("slug", slug).maybeSingle()

  if (error) {
    console.error("[catalog] getJerseyBySlug:", error.message)
    return undefined
  }
  return data ? toJersey(data as CatalogRow) : undefined
}

export async function getRelatedJerseys(jersey: Jersey, limit = 4): Promise<Jersey[]> {
  const supabase = await createClient()
  const [byLeague, byCountry] = await Promise.all([
    supabase.from("catalog_jerseys").select(COLUMNS).eq("league", jersey.league).neq("id", jersey.id).limit(limit),
    supabase.from("catalog_jerseys").select(COLUMNS).eq("country", jersey.country).neq("id", jersey.id).limit(limit),
  ])

  if (byLeague.error) console.error("[catalog] getRelatedJerseys:", byLeague.error.message)
  if (byCountry.error) console.error("[catalog] getRelatedJerseys:", byCountry.error.message)

  const seen = new Set<string>()
  const related: Jersey[] = []
  for (const row of [...(byLeague.data ?? []), ...(byCountry.data ?? [])] as CatalogRow[]) {
    if (seen.has(row.id)) continue
    seen.add(row.id)
    related.push(toJersey(row))
    if (related.length === limit) break
  }
  return related
}

export async function getFilterOptions() {
  const supabase = await createClient()
  const { data, error } = await supabase.rpc("catalog_filter_options")

  if (error) {
    console.error("[catalog] catalog_filter_options:", error.message)
    return { countries: [], leagues: [], seasons: [] }
  }

  const row = (data as { countries: string[]; leagues: string[]; seasons: string[] }[] | null)?.[0]
  return {
    countries: row?.countries ?? [],
    leagues: row?.leagues ?? [],
    seasons: row?.seasons ?? [],
  }
}

export async function getCartCatalog(): Promise<CartCatalogItem[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("catalog_jerseys")
    .select("id, slug, name, price_cents, image_path")
    .order("name")

  if (error) {
    console.error("[catalog] getCartCatalog:", error.message)
    return []
  }
  return (data as { id: string; slug: string; name: string; price_cents: number; image_path: string }[]).map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    price: row.price_cents / 100,
    image: jerseyImageUrl(row.image_path),
  }))
}
