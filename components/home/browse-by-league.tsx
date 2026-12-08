import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export function BrowseByLeague({ leagues }: { leagues: string[] }) {
  return (
    <section aria-labelledby="ligas" className="border-t bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14">
        <h2 id="ligas" className="font-display text-3xl font-extrabold uppercase md:text-4xl">
          Explorar por liga
        </h2>
        <ul className="flex flex-wrap gap-3">
          {leagues.map((league) => (
            <li key={league}>
              <Link
                href={`/catalogo?league=${encodeURIComponent(league)}`}
                className="inline-flex h-11 items-center gap-2 rounded-full border px-5 font-medium transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                {league}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
