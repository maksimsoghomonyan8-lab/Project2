import { HeroSection } from "@/components/home/hero-section"
import { CategoriesSection } from "@/components/home/categories-section"
import { PopularProducts } from "@/components/home/popular-products"
import { PromosSection } from "@/components/home/promos-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <PopularProducts />
      <PromosSection />
    </>
  )
}
