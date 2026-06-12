import { PackageOpen } from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import type { ParsedProduct } from "@/lib/data";

export function ProductGrid({ products }: { products: ParsedProduct[] }) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
        <PackageOpen className="h-12 w-12 text-muted-foreground" aria-hidden="true" />
        <h3 className="mt-4 font-display text-lg font-semibold">No products found</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Try adjusting your search or filter to find what you are looking for.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
