import { notFound } from "next/navigation";
import Image from "next/image";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ProductGrid } from "@/components/products/product-grid";
import { getCategoryBySlug, getAllCategorySlugs } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";
import type { ParsedProduct } from "@/lib/data";

export const revalidate = 3600;

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const slugs = await getAllCategorySlugs();
  return slugs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return {};

  return createPageMetadata({
    title: `${category.name} - Sanitary Products`,
    description: category.description,
    path: `/categories/${slug}`,
  });
}

function parseProducts(
  products: NonNullable<Awaited<ReturnType<typeof getCategoryBySlug>>>["products"]
): ParsedProduct[] {
  return products.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    shortDescription: p.shortDescription,
    categoryId: p.categoryId,
    images: JSON.parse(p.images) as string[],
    specifications: JSON.parse(p.specifications) as Record<string, string>,
    features: JSON.parse(p.features) as string[],
    sku: p.sku,
    isFeatured: p.isFeatured,
    isActive: p.isActive,
    category: p.category,
  }));
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) notFound();

  const products = parseProducts(category.products);

  return (
    <div className="container mx-auto px-4 py-10 md:px-6 md:py-14">
      <Breadcrumbs
        items={[
          { label: "Products", href: "/products" },
          { label: category.name },
        ]}
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-center">
        <div>
          <h1 className="font-display text-3xl font-bold md:text-4xl">{category.name}</h1>
          <p className="mt-4 text-muted-foreground">{category.description}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {products.length} product{products.length !== 1 ? "s" : ""} available
          </p>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
          <Image
            src={category.imageUrl}
            alt={category.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
      <div className="mt-12">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
