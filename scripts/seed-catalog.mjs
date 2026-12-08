import { readFile } from "node:fs/promises"
import path from "node:path"
import { createClient } from "@supabase/supabase-js"
import { jerseys } from "../lib/data/jerseys.ts"

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!url || !serviceKey) {
  throw new Error("Faltam NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no ambiente.")
}

const supabase = createClient(url, serviceKey, { auth: { persistSession: false } })
const BUCKET = "jerseys"

const slugify = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

const leagueCountry = (league, country) => (league === "Seleções" ? "Internacional" : country)

async function upsertLeague(name, country) {
  const { data, error } = await supabase
    .from("leagues")
    .upsert({ slug: slugify(name), name, country: leagueCountry(name, country) }, { onConflict: "slug" })
    .select("id")
    .single()
  if (error) throw new Error(`Liga ${name}: ${error.message}`)
  return data.id
}

async function upsertTeam(jersey, leagueId) {
  const { data, error } = await supabase
    .from("teams")
    .upsert(
      {
        slug: slugify(jersey.team),
        name: jersey.team,
        kind: jersey.teamType,
        country: jersey.country,
        league_id: leagueId,
      },
      { onConflict: "slug" },
    )
    .select("id")
    .single()
  if (error) throw new Error(`Equipa ${jersey.team}: ${error.message}`)
  return data.id
}

async function uploadImage(jersey) {
  const fileName = jersey.image.split("/").pop()
  const filePath = path.join(process.cwd(), "public", "jerseys", fileName)
  const body = await readFile(filePath)
  const storagePath = `catalog/${jersey.slug}.png`
  const { error } = await supabase.storage.from(BUCKET).upload(storagePath, body, {
    contentType: "image/png",
    upsert: true,
  })
  if (error) throw new Error(`Imagem ${fileName}: ${error.message}`)
  return storagePath
}

const stockFor = (jersey, size) => {
  if (jersey.kit === "retro" && size === "XL") return 0
  return 6 + ((jersey.slug.length + size.length) % 7)
}

for (const [index, jersey] of jerseys.entries()) {
  const leagueId = await upsertLeague(jersey.league, jersey.country)
  const teamId = await upsertTeam(jersey, leagueId)

  const { data: row, error } = await supabase
    .from("jerseys")
    .upsert(
      {
        slug: jersey.slug,
        name: jersey.name,
        team_id: teamId,
        season: jersey.season,
        kit: jersey.kit,
        price_cents: Math.round(jersey.price * 100),
        description: jersey.description,
        featured: Boolean(jersey.featured),
        is_new: Boolean(jersey.isNew),
        active: true,
      },
      { onConflict: "slug" },
    )
    .select("id")
    .single()
  if (error) throw new Error(`Camisola ${jersey.slug}: ${error.message}`)

  const { error: sizesError } = await supabase.from("jersey_sizes").upsert(
    jersey.sizes.map((size) => ({ jersey_id: row.id, size, stock: stockFor(jersey, size) })),
    { onConflict: "jersey_id,size" },
  )
  if (sizesError) throw new Error(`Tamanhos ${jersey.slug}: ${sizesError.message}`)

  const storagePath = await uploadImage(jersey)
  const { error: imageError } = await supabase.from("jersey_images").upsert(
    { jersey_id: row.id, storage_path: storagePath, alt: `Camisola ${jersey.name}`, position: 0 },
    { onConflict: "jersey_id,position" },
  )
  if (imageError) throw new Error(`Imagem ${jersey.slug}: ${imageError.message}`)

  console.log(`[seed] ${index + 1}/${jerseys.length} ${jersey.slug}`)
}

console.log("[seed] catálogo sincronizado com o Supabase")
