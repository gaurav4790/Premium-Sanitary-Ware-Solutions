import { Hero } from "@/components/home/hero";
import { CategoryShowcase } from "@/components/home/category-showcase";
import { FeaturedProducts } from "@/components/home/featured-products";
import { ValueProps } from "@/components/home/value-props";
import { StatsStrip } from "@/components/home/stats-strip";
import { CtaBanner } from "@/components/home/cta-banner";
import { getCategories, getFeaturedProducts } from "@/lib/data";

export default async function HomePage() {
  const [categories, featuredProducts] = await Promise.all([
    getCategories(),
    getFeaturedProducts(4),
  ]);

  return (
    <>
      <Hero />
      <CategoryShowcase categories={categories} />
      <FeaturedProducts products={featuredProducts} />
      <ValueProps />
      <StatsStrip />
      <CtaBanner />
    </>
  );
}
