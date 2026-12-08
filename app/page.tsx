import { HomeHero } from "@/components/home/home-hero"
import { FeaturedJerseys } from "@/components/home/featured-jerseys"
import { BrowseByLeague } from "@/components/home/browse-by-league"
import { getFeaturedJerseys, getFilterOptions } from "@/lib/catalog"

export default async function HomePage() {
  const [featured, { leagues }] = await Promise.all([getFeaturedJerseys(), getFilterOptions()])

  return (
    <main>
      <HomeHero />
      <FeaturedJerseys jerseys={featured} />
      <BrowseByLeague leagues={leagues} />
    </main>
  )
}
