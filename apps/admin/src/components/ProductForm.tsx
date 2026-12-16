"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ImageUploader, type UploadedImage } from "./ImageUploader";
import {
  createProduct,
  updateProduct,
  type ProductFormInput,
} from "@/actions/products";

type Category = { id: string; name: string };
type FlashSale = { id: string; name: string; isActive: boolean };

type Props = {
  categories: Category[];
  flashSales: FlashSale[];
  initial?: {
    id: string;
    name: string;
    brand: string | null;
    description: string;
    price: number;
    salePrice: number | null;
    stock: number;
    categoryId: string;
    isPublished: boolean;
    isFeatured: boolean;
    flashSaleId: string | null;
    images: UploadedImage[];
  };
};

export function ProductForm({ categories, flashSales, initial }: Props) {
  const router = useRouter();
  const [images, setImages] = useState<UploadedImage[]>(initial?.images ?? []);
  const [flashSaleId, setFlashSaleId] = useState<string>(
    initial?.flashSaleId ?? "",
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (images.length === 0) {
      setError("Add at least one photo before saving.");
      return;
    }

    const form = new FormData(event.currentTarget);
    const salePriceRaw = form.get("salePrice");

    const input: ProductFormInput = {
      name: String(form.get("name")),
      brand: String(form.get("brand") ?? ""),
      description: String(form.get("description")),
      price: Number(form.get("price")),
      salePrice: flashSaleId && salePriceRaw ? Number(salePriceRaw) : null,
      stock: Number(form.get("stock")),
      categoryId: String(form.get("categoryId")),
      isPublished: form.get("isPublished") === "on",
      isFeatured: form.get("isFeatured") === "on",
      flashSaleId: flashSaleId || null,
      images,
    };

    setSaving(true);
    try {
      if (initial) {
        await updateProduct(initial.id, input);
      } else {
        await createProduct(input);
      }
      router.push("/products");
      router.refresh();
    } catch (err) {
      setSaving(false);
      setError("Couldn't save the product. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl space-y-6">
      <div>
        <label className="field">Photos</label>
        <div className="mt-1.5">
          <ImageUploader images={images} onChange={setImages} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2">
        <label className="field">
          Product name
          <input
            name="name"
            required
            defaultValue={initial?.name}
            className="input"
          />
        </label>
        <label className="field">
          Brand (optional)
          <input
            name="brand"
            defaultValue={initial?.brand ?? ""}
            className="input"
          />
        </label>
      </div>

      <label className="field block">
        Description
        <textarea
          name="description"
          required
          rows={4}
          defaultValue={initial?.description}
          className="input"
        />
      </label>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <label className="field">
          Price (₦)
          <input
            name="price"
            type="number"
            min={0}
            required
            defaultValue={initial?.price}
            className="input"
          />
        </label>
        <label className="field">
          Stock quantity
          <input
            name="stock"
            type="number"
            min={0}
            required
            defaultValue={initial?.stock ?? 0}
            className="input"
          />
        </label>
        <label className="field">
          Category
          <select
            name="categoryId"
            required
            defaultValue={initial?.categoryId}
            className="input">
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="rounded-xl border border-line p-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-clay">
          Flash sale
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="field">
            Attach to sale
            <select
              className="input"
              value={flashSaleId}
              onChange={(event) => setFlashSaleId(event.target.value)}>
              <option value="">Not on sale</option>
              {flashSales.map((sale) => (
                <option key={sale.id} value={sale.id}>
                  {sale.name} {sale.isActive ? "(active)" : ""}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            Sale price (₦)
            <input
              name="salePrice"
              type="number"
              min={0}
              disabled={!flashSaleId}
              defaultValue={initial?.salePrice ?? ""}
              className="input disabled:opacity-50"
            />
          </label>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="isPublished"
            defaultChecked={initial?.isPublished ?? true}
            className="accent-clay"
          />
          Visible on storefront
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="isFeatured"
            defaultChecked={initial?.isFeatured ?? false}
            className="accent-clay"
          />
          Feature on homepage
        </label>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? "Saving…" : initial ? "Save changes" : "Publish product"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/products")}
          className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}
