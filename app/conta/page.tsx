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
        <h1 className="text-3xl font-extrabold md:text-4xl">A tua conta</h1>
        <p className="text-muted-foreground">Entra ou cria uma conta para começar.</p>
        <Link
          className="inline-flex h-11 w-fit items-center rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          href="/entrar"
        >
          Entrar
        </Link>
        <Link className="w-fit font-semibold text-primary underline underline-offset-4" href="/registar">
          Criar conta
        </Link>
      </main>
    )
  }

  const favorites = await getFavoriteJerseys()

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 md:py-10">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-extrabold md:text-4xl">A tua conta</h1>
        <p className="text-muted-foreground">
          Sessão iniciada como <strong className="text-foreground">{user.email}</strong>.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/carrinho"
            className="inline-flex h-11 items-center rounded-lg border bg-card px-5 font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            Ver carrinho
          </Link>
          <form action={signOut}>
            <button className="inline-flex h-11 items-center rounded-lg border bg-card px-5 font-semibold transition-colors hover:border-primary hover:text-primary">
              Terminar sessão
            </button>
          </form>
        </div>
      </div>

      <section aria-labelledby="favoritos" className="flex flex-col gap-5">
        <div className="flex items-end justify-between gap-4">
          <h2 id="favoritos" className="text-2xl font-extrabold md:text-3xl">
            Favoritos
          </h2>
          <span className="text-sm text-muted-foreground">
            {favorites.length === 1 ? "1 camisola" : `${favorites.length} camisolas`}
          </span>
        </div>

        {favorites.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {favorites.map((jersey) => (
              <JerseyCard key={jersey.id} jersey={jersey} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-xl border bg-card px-6 py-14 text-center">
            <Heart className="size-8 text-muted-foreground" aria-hidden="true" />
            <p className="text-xl font-bold">Ainda sem favoritos</p>
            <p className="text-muted-foreground">Guarda camisolas a partir da página de cada produto.</p>
            <Link href="/catalogo" className="mt-2 font-semibold text-primary underline underline-offset-4">
              Explorar catálogo
            </Link>
          </div>
        )}
      </section>
    </main>
  )
}
