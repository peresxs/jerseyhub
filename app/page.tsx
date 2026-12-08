import Link from "next/link"
import { getFeaturedJerseys } from "@/lib/catalog"

export default function HomePage() {
  const featured = getFeaturedJerseys()

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 p-6">
      <h1 className="text-3xl font-bold">JerseyHub</h1>
      <p>Loja online de camisolas de futebol de seleções e clubes de todo o mundo.</p>
      <ul className="flex flex-col gap-2">
        {featured.map((jersey) => (
          <li key={jersey.id}>
            <Link href={`/camisola/${jersey.slug}`} className="underline">
              {jersey.name}
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/catalogo" className="underline">
        Ver catálogo
      </Link>
    </main>
  )
}
