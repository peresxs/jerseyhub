import { jerseyImageUrl } from "@/lib/catalog"
import { createClient } from "@/lib/supabase/server"
import type { Jersey, KitType, Size, TeamType } from "@/lib/types"

type FavoriteRow = {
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

export async function getFavoriteJerseys(): Promise<Jersey[]> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data: favorites, error } = await supabase
    .from("favorites")
    .select("jersey_id")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("[favorites] getFavoriteJerseys:", error.message)
    return []
  }

  const ids = (favorites as { jersey_id: string }[]).map((row) => row.jersey_id)
  if (ids.length === 0) return []

  const { data, error: jerseysError } = await supabase
    .from("catalog_jerseys")
    .select("id, slug, name, season, kit, price_cents, description, featured, is_new, team, team_kind, country, league, image_path, sizes")
    .in("id", ids)

  if (jerseysError) {
    console.error("[favorites] getFavoriteJerseys:", jerseysError.message)
    return []
  }

  const byId = new Map((data as FavoriteRow[]).map((row) => [row.id, row]))
  return ids.flatMap((id) => {
    const row = byId.get(id)
    if (!row) return []
    return [{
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
    }]
  })
}

export async function getFavoriteState(jerseyId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { isAuthenticated: false, isFavorite: false }

  const { data, error } = await supabase
    .from("favorites")
    .select("jersey_id")
    .eq("user_id", user.id)
    .eq("jersey_id", jerseyId)
    .maybeSingle()

  if (error) {
    console.error("[favorites] getFavoriteState:", error.message)
    return { isAuthenticated: true, isFavorite: false }
  }
  return { isAuthenticated: true, isFavorite: Boolean(data) }
}
