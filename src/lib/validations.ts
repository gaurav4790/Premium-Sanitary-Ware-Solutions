import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  type: z.enum(["contact", "product", "quote"]),
  productId: z.string().optional(),
});

export type InquiryFormData = z.infer<typeof inquirySchema>;

export const categorySchema = z.object({
  name: z.string().min(2, "Name is required"),
  slug: z.string().min(2, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug must be lowercase with hyphens"),
  description: z.string().min(10, "Description is required"),
  imageUrl: z.string().url("Must be a valid URL"),
  sortOrder: z.coerce.number().int().min(0),
});

export type CategoryFormData = z.infer<typeof categorySchema>;

export const productSchema = z.object({
  name: z.string().min(2, "Name is required"),
  slug: z.string().min(2, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug must be lowercase with hyphens"),
  description: z.string().min(20, "Description is required"),
  shortDescription: z.string().min(10, "Short description is required"),
  categoryId: z.string().min(1, "Category is required"),
  images: z.string().min(1, "At least one image URL is required"),
  specifications: z.string().min(2, "Specifications are required"),
  features: z.string().min(2, "Features are required"),
  sku: z.string().min(2, "SKU is required"),
  isFeatured: z.boolean(),
  isActive: z.boolean(),
});

export type ProductFormData = z.infer<typeof productSchema>;
