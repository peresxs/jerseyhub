import { AuthForm } from "@/components/auth/auth-form"
export default async function LoginPage({ searchParams }: PageProps<"/entrar">) {
  const params = await searchParams
  return <><div role="status" className="mx-auto max-w-md px-4 pt-6 text-sm text-destructive">{params.erro === "confirmacao" ? "Não foi possível confirmar a conta. Verifica o link recebido ou tenta novamente." : null}</div><AuthForm mode="entrar" /></>
}
