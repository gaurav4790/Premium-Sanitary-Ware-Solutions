import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();
const siteName = "Sagulware";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Premium Sanitary Ware Solutions`,
    template: `%s | ${siteName}`,
  },
  description:
    "Sagulware offers premium bathroom and sanitary ware products including toilets, basins, faucets, showers, and accessories for residential and commercial projects.",
  keywords: [
    "sanitary ware",
    "bathroom products",
    "toilets",
    "basins",
    "faucets",
    "showers",
    "Sagulware",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName,
    title: `${siteName} | Premium Sanitary Ware Solutions`,
    description:
      "Discover premium sanitary ware for modern bathrooms. Quality products for homes, hotels, and commercial spaces.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Premium Sanitary Ware Solutions`,
    description:
      "Discover premium sanitary ware for modern bathrooms. Quality products for homes, hotels, and commercial spaces.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export function createPageMetadata({
  title,
  description,
  path = "",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${siteUrl}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
    },
    twitter: {
      title,
      description,
    },
  };
}

export function productJsonLd(product: {
  name: string;
  description: string;
  sku: string;
  images: string[];
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.sku,
    image: product.images,
    url: `${siteUrl}/products/${product.slug}`,
    brand: {
      "@type": "Brand",
      name: siteName,
    },
  };
}
