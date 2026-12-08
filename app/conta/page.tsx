import Link from "next/link"
import { redirect } from "next/navigation"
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
  if (!user) return <main className="mx-auto flex min-h-[60vh] max-w-md flex-col justify-center gap-4 px-4 py-12"><h1 className="font-display text-4xl font-extrabold uppercase">A tua conta</h1><p className="text-muted-foreground">Entra ou cria uma conta para começar.</p><Link className="w-fit rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground" href="/entrar">Entrar</Link><Link className="w-fit font-semibold underline" href="/registar">Criar conta</Link></main>
  return <main className="mx-auto flex min-h-[60vh] max-w-md flex-col justify-center gap-4 px-4 py-12"><h1 className="font-display text-4xl font-extrabold uppercase">A tua conta</h1><p className="text-muted-foreground">Sessão iniciada como <strong className="text-foreground">{user.email}</strong>.</p><form action={signOut}><button className="rounded-md border bg-card px-6 py-3 font-semibold">Terminar sessão</button></form></main>
}
