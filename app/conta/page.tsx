import Link from "next/link"
import { redirect } from "next/navigation"
import { Heart } from "lucide-react"
import { JerseyCard } from "@/components/jersey-card"
import { getFavoriteJerseys } from "@/lib/favorites"
import { createClient } from "@/lib/supabase/server"

async function signOut() {
  "use server"
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect("/entrar")
}

export default async function AccountPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-md flex-col justify-center gap-4 px-4 py-12">
        <h1 className="font-display text-4xl font-extrabold uppercase">A tua conta</h1>
        <p className="text-muted-foreground">Entra ou cria uma conta para começar.</p>
        <Link className="w-fit rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground" href="/entrar">
          Entrar
        </Link>
        <Link className="w-fit font-semibold underline" href="/registar">
          Criar conta
        </Link>
      </main>
    )
  }

  const favorites = await getFavoriteJerseys()

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12">
      <div className="flex flex-col gap-4">
        <h1 className="font-display text-4xl font-extrabold uppercase">A tua conta</h1>
        <p className="text-muted-foreground">
          Sessão iniciada como <strong className="text-foreground">{user.email}</strong>.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/carrinho" className="rounded-md border bg-card px-5 py-3 font-semibold">
            Ver carrinho
          </Link>
          <form action={signOut}>
            <button className="rounded-md border bg-card px-5 py-3 font-semibold">Terminar sessão</button>
          </form>
        </div>
      </div>

      <section aria-labelledby="favoritos" className="flex flex-col gap-6">
        <div className="flex items-end justify-between gap-4">
          <h2 id="favoritos" className="font-display text-3xl font-extrabold uppercase">
            Favoritos
          </h2>
          <span className="text-sm text-muted-foreground">
            {favorites.length === 1 ? "1 camisola" : `${favorites.length} camisolas`}
          </span>
        </div>

        {favorites.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {favorites.map((jersey) => (
              <JerseyCard key={jersey.id} jersey={jersey} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-lg border bg-card px-6 py-14 text-center">
            <Heart className="size-8" aria-hidden="true" />
            <p className="font-display text-2xl font-bold uppercase">Ainda sem favoritos</p>
            <p className="text-muted-foreground">Guarda camisolas a partir da página de cada produto.</p>
            <Link href="/catalogo" className="mt-2 font-semibold underline underline-offset-4">
              Explorar catálogo
            </Link>
          </div>
        )}
      </section>
    </main>
  )
}
