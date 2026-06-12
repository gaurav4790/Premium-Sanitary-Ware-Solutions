import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ParsedProduct } from "@/lib/data";

export function ProductCard({ product }: { product: ParsedProduct }) {
  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
      <Link href={`/products/${product.slug}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {product.isFeatured && (
            <Badge variant="accent" className="absolute left-3 top-3">
              Featured
            </Badge>
          )}
        </div>
        <CardContent className="p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-accent">
            {product.category.name}
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold text-foreground group-hover:text-primary">
            {product.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
            {product.shortDescription}
          </p>
          <p className="mt-3 text-xs text-muted-foreground">SKU: {product.sku}</p>
        </CardContent>
      </Link>
    </Card>
  );
}
