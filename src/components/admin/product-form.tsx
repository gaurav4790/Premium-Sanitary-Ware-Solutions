"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createProduct, updateProduct } from "@/lib/admin-actions";

type Category = { id: string; name: string };

type Product = {
  id: string;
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
};

export function ProductForm({
  product,
  categories,
  onCancel,
}: {
  product?: Product;
  categories: Category[];
  onCancel: () => void;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [categoryId, setCategoryId] = useState(product?.categoryId || categories[0]?.id || "");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      slug: formData.get("slug") as string,
      description: formData.get("description") as string,
      shortDescription: formData.get("shortDescription") as string,
      categoryId,
      images: formData.get("images") as string,
      specifications: formData.get("specifications") as string,
      features: formData.get("features") as string,
      sku: formData.get("sku") as string,
      isFeatured: formData.get("isFeatured") === "on",
      isActive: formData.get("isActive") === "on",
    };

    const result = product
      ? await updateProduct(product.id, data)
      : await createProduct(data);

    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    router.refresh();
    onCancel();
  }

  const defaultImages = product?.images || '["https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&q=80"]';
  const defaultSpecs = product?.specifications || '{"Material": "Ceramic", "Finish": "White"}';
  const defaultFeatures = product?.features || '["Premium quality", "Easy installation"]';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" defaultValue={product?.name} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="slug">Slug</Label>
          <Input id="slug" name="slug" defaultValue={product?.slug} required />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="sku">SKU</Label>
          <Input id="sku" name="sku" defaultValue={product?.sku} required />
        </div>
        <div className="space-y-2">
          <Label>Category</Label>
          <Select value={categoryId} onValueChange={setCategoryId}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="shortDescription">Short Description</Label>
        <Input id="shortDescription" name="shortDescription" defaultValue={product?.shortDescription} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Full Description</Label>
        <Textarea id="description" name="description" rows={3} defaultValue={product?.description} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="images">Images (JSON array of URLs)</Label>
        <Textarea id="images" name="images" rows={2} defaultValue={defaultImages} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="specifications">Specifications (JSON object)</Label>
        <Textarea id="specifications" name="specifications" rows={3} defaultValue={defaultSpecs} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="features">Features (JSON array)</Label>
        <Textarea id="features" name="features" rows={2} defaultValue={defaultFeatures} required />
      </div>
      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="isFeatured" defaultChecked={product?.isFeatured} />
          Featured
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="isActive" defaultChecked={product?.isActive ?? true} />
          Active
        </label>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div className="flex gap-2">
        <Button type="submit" disabled={loading}>
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {product ? "Update" : "Create"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}
