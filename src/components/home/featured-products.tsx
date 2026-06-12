import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/products/product-grid";
import type { ParsedProduct } from "@/lib/data";

export function FeaturedProducts({ products }: { products: ParsedProduct[] }) {
  return (
    <section className="bg-muted/50 py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Featured Products</h2>
            <p className="mt-2 text-muted-foreground">
              Handpicked bestsellers trusted by architects and contractors.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/products">
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-10">
          <ProductGrid products={products} />
        </div>
      </div>
    </section>
  );
}
