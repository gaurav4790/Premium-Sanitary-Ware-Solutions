import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type Category = {
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  _count: { products: number };
};

export function CategoryShowcase({ categories }: { categories: Category[] }) {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Shop by Category</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Explore our comprehensive range of bathroom and sanitary products for every project need.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link key={category.slug} href={`/categories/${category.slug}`}>
              <Card className="group h-full overflow-hidden transition-shadow hover:shadow-lg">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={category.imageUrl}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-5">
                  <h3 className="font-display text-xl font-semibold group-hover:text-primary">
                    {category.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {category.description}
                  </p>
                  <p className="mt-3 flex items-center gap-1 text-sm font-medium text-accent">
                    {category._count.products} products
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
