import { prisma } from "@/lib/prisma";

export type ParsedProduct = {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  categoryId: string;
  images: string[];
  specifications: Record<string, string>;
  features: string[];
  sku: string;
  isFeatured: boolean;
  isActive: boolean;
  category: {
    name: string;
    slug: string;
  };
};

function parseProduct(
  product: Awaited<ReturnType<typeof prisma.product.findFirst>> & {
    category: { name: string; slug: string };
  }
): ParsedProduct {
  return {
    id: product!.id,
    name: product!.name,
    slug: product!.slug,
    description: product!.description,
    shortDescription: product!.shortDescription,
    categoryId: product!.categoryId,
    images: JSON.parse(product!.images) as string[],
    specifications: JSON.parse(product!.specifications) as Record<string, string>,
    features: JSON.parse(product!.features) as string[],
    sku: product!.sku,
    isFeatured: product!.isFeatured,
    isActive: product!.isActive,
    category: product!.category,
  };
}

export async function getCategories() {
  return prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      _count: { select: { products: { where: { isActive: true } } } },
    },
  });
}

export async function getCategoryBySlug(slug: string) {
  return prisma.category.findUnique({
    where: { slug },
    include: {
      products: {
        where: { isActive: true },
        include: { category: true },
        orderBy: { name: "asc" },
      },
    },
  });
}

export async function getProducts(filters?: {
  categorySlug?: string;
  search?: string;
  featured?: boolean;
}) {
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      ...(filters?.featured ? { isFeatured: true } : {}),
      ...(filters?.categorySlug
        ? { category: { slug: filters.categorySlug } }
        : {}),
      ...(filters?.search
        ? {
            OR: [
              { name: { contains: filters.search } },
              { shortDescription: { contains: filters.search } },
              { sku: { contains: filters.search } },
            ],
          }
        : {}),
    },
    include: { category: true },
    orderBy: { name: "asc" },
  });

  return products.map((p) => parseProduct(p));
}

export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug, isActive: true },
    include: { category: true },
  });

  if (!product) return null;
  return parseProduct(product);
}

export async function getFeaturedProducts(limit = 4) {
  return getProducts({ featured: true }).then((products) => products.slice(0, limit));
}

export async function getAllProductSlugs() {
  return prisma.product.findMany({
    where: { isActive: true },
    select: { slug: true },
  });
}

export async function getAllCategorySlugs() {
  return prisma.category.findMany({
    select: { slug: true },
  });
}
