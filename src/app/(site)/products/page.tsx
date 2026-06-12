import { Suspense } from "react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ProductFilters } from "@/components/products/product-filters";
import { ProductGrid } from "@/components/products/product-grid";
import { getCategories, getProducts } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Product Catalog",
  description:
    "Browse Sagulware's complete range of sanitary ware products including toilets, basins, faucets, showers, bathtubs, and accessories.",
  path: "/products",
});

type SearchParams = Promise<{ category?: string; search?: string }>;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts({
      categorySlug: params.category,
      search: params.search,
    }),
  ]);

  return (
    <div className="container mx-auto px-4 py-10 md:px-6 md:py-14">
      <Breadcrumbs items={[{ label: "Products" }]} />
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold md:text-4xl">Product Catalog</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Explore our full collection of premium bathroom and sanitary products. Filter by category or search by name and SKU.
        </p>
      </div>
      <Suspense fallback={<div className="h-10 animate-pulse rounded-md bg-muted" />}>
        <ProductFilters categories={categories} />
      </Suspense>
      <div className="mt-8">
        <p className="mb-6 text-sm text-muted-foreground">
          Showing {products.length} product{products.length !== 1 ? "s" : ""}
        </p>
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
