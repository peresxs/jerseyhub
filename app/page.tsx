import { HomeHero } from "@/components/home/home-hero"
import { CategoryCards } from "@/components/home/category-cards"
import { FeaturedJerseys } from "@/components/home/featured-jerseys"
import { PromoBanner } from "@/components/home/promo-banner"
import { BrowseByLeague } from "@/components/home/browse-by-league"
import { Newsletter } from "@/components/home/newsletter"
import { getFeaturedJerseys, getFilterOptions } from "@/lib/catalog"

export default async function HomePage() {
  const [featured, { leagues }] = await Promise.all([getFeaturedJerseys(), getFilterOptions()])

  return (
    <main>
      <HomeHero />
      <CategoryCards />
      <FeaturedJerseys jerseys={featured} />
      <PromoBanner />
      <BrowseByLeague leagues={leagues} />
      <Newsletter />
    </main>
  )
}
