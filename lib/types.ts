export type TeamType = "selecao" | "clube"

export type KitType = "principal" | "alternativo" | "terceiro" | "retro"

export type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL"

export interface Jersey {
  id: string
  slug: string
  name: string
  team: string
  teamType: TeamType
  country: string
  league: string
  season: string
  kit: KitType
  price: number
  sizes: Size[]
  image: string
  description: string
  featured?: boolean
  isNew?: boolean
}

export interface CatalogFilters {
  q?: string
  teamType?: TeamType
  country?: string
  league?: string
  season?: string
  sort?: "relevancia" | "preco-asc" | "preco-desc" | "nome"
}

export interface CartItem {
  jerseyId: string
  size: Size
  quantity: number
}

export type CartCatalogItem = Pick<Jersey, "id" | "slug" | "name" | "price" | "image">
