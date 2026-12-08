import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export function BrowseByLeague({ leagues }: { leagues: string[] }) {
  return (
    <section aria-labelledby="ligas" className="bg-muted">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 md:py-14">
        <h2 id="ligas" className="text-2xl font-extrabold md:text-3xl">
          Explorar por liga
        </h2>
        <ul className="flex flex-wrap gap-2">
          {leagues.map((league) => (
            <li key={league}>
              <Link
                href={`/catalogo?league=${encodeURIComponent(league)}`}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-primary/15 bg-card px-4 text-sm font-medium transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                {league}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
