import { ProductsManager } from "@/components/admin/products-manager";
import { prisma } from "@/lib/prisma";

export default async function AdminProductsPage() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      orderBy: { name: "asc" },
      include: { category: true },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Products</h1>
      <p className="mt-1 text-muted-foreground">Manage product catalog</p>
      <div className="mt-8">
        <ProductsManager products={products} categories={categories} />
      </div>
    </div>
  );
}
