"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

function message(error: { code?: string; status?: number }) {
  if (error.code === "email_not_confirmed") return "Confirma primeiro o teu email através da mensagem recebida."
  if (error.status === 429 || error.code?.includes("rate_limit")) return "Demasiadas tentativas. Aguarda um momento e tenta novamente."
  if (error.code === "weak_password") return "Escolhe uma palavra-passe mais forte."
  if (error.code === "invalid_credentials") return "Email ou palavra-passe inválidos."
  return "Não foi possível concluir o pedido. Tenta novamente."
}

const inputClass = "h-11 rounded-lg border border-input bg-background px-3 font-normal"

export function AuthForm({ mode }: { mode: "entrar" | "registar" }) {
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setLoading(true)
    const data = new FormData(event.currentTarget)
    const email = String(data.get("email") || "").trim()
    const password = String(data.get("password") || "")
    try {
      const supabase = createClient()
      if (mode === "registar") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo:
              process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${window.location.origin}/auth/callback`,
          },
        })
        if (error) throw error
        if (data.session) {
          router.push("/conta")
          router.refresh()
        } else {
          setSuccess(true)
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        router.push("/conta")
        router.refresh()
      }
    } catch (err) {
      setError(message(err as { code?: string; status?: number }))
    } finally {
      setLoading(false)
    }
  }

  const register = mode === "registar"

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-md flex-col justify-center gap-6 px-4 py-12">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold md:text-4xl">{register ? "Criar conta" : "Entrar"}</h1>
        <p className="text-muted-foreground">
          {register ? "Cria a tua conta JerseyHub." : "Bem-vindo de volta ao JerseyHub."}
        </p>
      </div>

      {success ? (
        <div role="status" className="rounded-xl border bg-card p-5 leading-relaxed">
          Se o registo puder ser concluído, receberás um email de confirmação. Verifica a tua caixa de entrada.{" "}
          <Link className="font-semibold text-primary underline" href="/entrar">
            Ir para entrar
          </Link>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-4 rounded-xl border bg-card p-6">
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Email
            <input name="email" type="email" autoComplete="email" required maxLength={254} className={inputClass} />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Palavra-passe
            <input
              name="password"
              type="password"
              autoComplete={register ? "new-password" : "current-password"}
              required
              minLength={register ? 6 : undefined}
              maxLength={72}
              className={inputClass}
            />
          </label>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <button
            disabled={loading}
            className="h-11 rounded-lg bg-primary font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? "Aguarda..." : register ? "Criar conta" : "Entrar"}
          </button>
          <p className="text-sm text-muted-foreground">
            {register ? "Já tens conta? " : "Ainda não tens conta? "}
            <Link className="font-semibold text-primary underline" href={register ? "/entrar" : "/registar"}>
              {register ? "Entrar" : "Registar"}
            </Link>
          </p>
        </form>
      )}
    </main>
  )
}
