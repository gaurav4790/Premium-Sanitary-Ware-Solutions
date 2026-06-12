"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { categorySchema, productSchema } from "@/lib/validations";

export async function createCategory(data: {
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  sortOrder: number;
}) {
  const parsed = categorySchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message || "Invalid data" };
  }

  try {
    await prisma.category.create({ data: parsed.data });
    revalidatePath("/");
    revalidatePath("/products");
    return { success: true };
  } catch {
    return { error: "Failed to create category. Slug may already exist." };
  }
}

export async function updateCategory(
  id: string,
  data: {
    name: string;
    slug: string;
    description: string;
    imageUrl: string;
    sortOrder: number;
  }
) {
  const parsed = categorySchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message || "Invalid data" };
  }

  try {
    await prisma.category.update({ where: { id }, data: parsed.data });
    revalidatePath("/");
    revalidatePath("/products");
    return { success: true };
  } catch {
    return { error: "Failed to update category" };
  }
}

export async function deleteCategory(id: string) {
  try {
    await prisma.category.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/products");
    return { success: true };
  } catch {
    return { error: "Failed to delete category. Remove products first." };
  }
}

export async function createProduct(data: {
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  categoryId: string;
  images: string;
  specifications: string;
  features: string;
  sku: string;
  isFeatured: boolean;
  isActive: boolean;
}) {
  const parsed = productSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message || "Invalid data" };
  }

  try {
    JSON.parse(parsed.data.images);
    JSON.parse(parsed.data.specifications);
    JSON.parse(parsed.data.features);
  } catch {
    return { error: "Images, specifications, and features must be valid JSON" };
  }

  try {
    await prisma.product.create({ data: parsed.data });
    revalidatePath("/");
    revalidatePath("/products");
    return { success: true };
  } catch {
    return { error: "Failed to create product. Slug or SKU may already exist." };
  }
}

export async function updateProduct(
  id: string,
  data: {
    name: string;
    slug: string;
    description: string;
    shortDescription: string;
    categoryId: string;
    images: string;
    specifications: string;
    features: string;
    sku: string;
    isFeatured: boolean;
    isActive: boolean;
  }
) {
  const parsed = productSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message || "Invalid data" };
  }

  try {
    JSON.parse(parsed.data.images);
    JSON.parse(parsed.data.specifications);
    JSON.parse(parsed.data.features);
  } catch {
    return { error: "Images, specifications, and features must be valid JSON" };
  }

  try {
    await prisma.product.update({ where: { id }, data: parsed.data });
    revalidatePath("/");
    revalidatePath("/products");
    return { success: true };
  } catch {
    return { error: "Failed to update product" };
  }
}

export async function deleteProduct(id: string) {
  try {
    await prisma.product.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/products");
    return { success: true };
  } catch {
    return { error: "Failed to delete product" };
  }
}

export async function markInquiryRead(id: string) {
  try {
    await prisma.inquiry.update({
      where: { id },
      data: { isRead: true },
    });
    return { success: true };
  } catch {
    return { error: "Failed to update inquiry" };
  }
}
