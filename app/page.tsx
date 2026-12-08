import { HomeHero } from "@/components/home/home-hero"
import { FeaturedJerseys } from "@/components/home/featured-jerseys"
import { BrowseByLeague } from "@/components/home/browse-by-league"
import { getFeaturedJerseys, getFilterOptions } from "@/lib/catalog"

export default function HomePage() {
  const featured = getFeaturedJerseys()
  const { leagues } = getFilterOptions()

  return (
    <main>
      <HomeHero />
      <FeaturedJerseys jerseys={featured} />
      <BrowseByLeague leagues={leagues} />
    </main>
  )
}
