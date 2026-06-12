import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getProductBySlug, getAllProductSlugs } from "@/lib/data";
import { createPageMetadata, productJsonLd } from "@/lib/seo";

export const revalidate = 3600;

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  return createPageMetadata({
    title: product.name,
    description: product.shortDescription,
    path: `/products/${slug}`,
  });
}

export default async function ProductDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const jsonLd = productJsonLd(product);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-4 py-10 md:px-6 md:py-14">
        <Breadcrumbs
          items={[
            { label: "Products", href: "/products" },
            { label: product.category.name, href: `/categories/${product.category.slug}` },
            { label: product.name },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
                priority
              />
            </div>
            {product.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {product.images.slice(1).map((img, i) => (
                  <div key={i} className="relative aspect-square overflow-hidden rounded-lg">
                    <Image
                      src={img}
                      alt={`${product.name} view ${i + 2}`}
                      fill
                      sizes="150px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="secondary">{product.category.name}</Badge>
                {product.isFeatured && <Badge variant="accent">Featured</Badge>}
                <span className="text-sm text-muted-foreground">SKU: {product.sku}</span>
              </div>
              <h1 className="mt-4 font-display text-3xl font-bold md:text-4xl">{product.name}</h1>
              <p className="mt-4 leading-relaxed text-muted-foreground">{product.description}</p>
            </div>

            <div className="mt-8">
              <h2 className="font-display text-xl font-semibold">Key Features</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h2 className="font-display text-xl font-semibold">Specifications</h2>
              <div className="mt-4 overflow-hidden rounded-xl border">
                <table className="w-full text-sm">
                  <tbody>
                    {Object.entries(product.specifications).map(([key, value], i) => (
                      <tr key={key} className={i % 2 === 0 ? "bg-muted/50" : ""}>
                        <td className="px-4 py-3 font-medium">{key}</td>
                        <td className="px-4 py-3 text-muted-foreground">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <Card>
              <CardHeader>
                <CardTitle className="font-display text-lg">Request a Quote</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Interested in {product.name}? Send us your requirements and our team will respond promptly.
                </p>
              </CardHeader>
              <CardContent>
                <InquiryForm
                  type="product"
                  productId={product.id}
                  productName={product.name}
                  submitLabel="Request Quote"
                />
              </CardContent>
            </Card>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Or browse more in{" "}
              <Link href={`/categories/${product.category.slug}`} className="text-accent hover:underline">
                {product.category.name}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
