"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { cn } from "@/lib/utils"

export function FavoriteButton({
  jerseyId,
  initialFavorite,
  isAuthenticated,
}: {
  jerseyId: string
  initialFavorite: boolean
  isAuthenticated: boolean
}) {
  const [favorite, setFavorite] = useState(initialFavorite)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")

  if (!isAuthenticated) {
    return (
      <Link
        href="/entrar"
        className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg border bg-card px-4 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
      >
        <Heart className="size-4" aria-hidden="true" />
        Entrar para guardar
      </Link>
    )
  }

  async function toggle() {
    setPending(true)
    setError("")
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setError("A sessão expirou. Entra novamente.")
      setPending(false)
      return
    }

    const next = !favorite
    const { error: writeError } = next
      ? await supabase.from("favorites").insert({ user_id: user.id, jersey_id: jerseyId })
      : await supabase.from("favorites").delete().eq("user_id", user.id).eq("jersey_id", jerseyId)

    if (writeError) setError("Não foi possível atualizar os favoritos.")
    else setFavorite(next)
    setPending(false)
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={toggle}
        disabled={pending}
        aria-pressed={favorite}
        className={cn(
          "inline-flex h-11 shrink-0 items-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-colors disabled:opacity-60",
          favorite ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary",
        )}
      >
        <Heart className={cn("size-4", favorite && "fill-current")} aria-hidden="true" />
        {favorite ? "Guardada" : "Guardar"}
      </button>
      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
