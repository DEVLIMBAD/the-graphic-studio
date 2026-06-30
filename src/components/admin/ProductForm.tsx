"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { TextField, TextAreaField, SelectField } from "@/components/ui/FormField";
import ImageUploadField from "./ImageUploadField";
import PersonalizationFieldsEditor from "./PersonalizationFieldsEditor";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import type { Product, PersonalizationField } from "@/types";

function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

interface ProductFormState {
  name: string;
  slug: string;
  category: string;
  description: string;
  price: string;
  compareAtPrice: string;
  images: string[];
  personalizationFields: PersonalizationField[];
  tags: string;
  stockStatus: string;
  status: string;
}

function toFormState(product?: Product): ProductFormState {
  return {
    name: product?.name ?? "",
    slug: product?.slug ?? "",
    category: product?.category ?? "kankotri",
    description: product?.description ?? "",
    price: product ? String(product.price) : "",
    compareAtPrice: product?.compareAtPrice ? String(product.compareAtPrice) : "",
    images: product?.images ?? [],
    personalizationFields: product?.personalizationFields ?? [],
    tags: product?.tags?.join(", ") ?? "",
    stockStatus: product?.stockStatus ?? "made-to-order",
    status: product?.status ?? "draft",
  };
}

export default function ProductForm({
  product,
}: {
  product?: Product;
}) {
  const router = useRouter();
  const isEditing = Boolean(product);

  const [form, setForm] = useState<ProductFormState>(toFormState(product));
  const [slugTouched, setSlugTouched] = useState(isEditing);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function update<K extends keyof ProductFormState>(key: K, value: ProductFormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key as string]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as string];
        return next;
      });
    }
  }

  function handleNameChange(value: string) {
    update("name", value);
    if (!slugTouched) {
      update("slug", slugify(value));
    }
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Product name is required";
    if (!form.slug.trim()) newErrors.slug = "URL slug is required";
    if (!form.price || Number(form.price) <= 0) newErrors.price = "Enter a valid price";
    if (form.images.length === 0) newErrors.images = "Add at least one image";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent, publishNow?: boolean) {
    e.preventDefault();
    setSubmitError("");
    if (!validate()) return;

    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        slug: slugify(form.slug),
        category: form.category,
        description: form.description.trim(),
        price: Number(form.price),
        compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
        images: form.images,
        personalizationFields: form.personalizationFields.filter((f) => f.label.trim()),
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
        stockStatus: form.stockStatus,
        status: publishNow ? "active" : form.status,
      };

      const url = isEditing ? `/api/products/${product!._id}` : "/api/products";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to save product");
      }

      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={(e) => handleSubmit(e)} className="space-y-8 max-w-3xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <TextField
          label="Product Name"
          required
          value={form.name}
          onChange={(e) => handleNameChange(e.target.value)}
          error={errors.name}
        />
        <TextField
          label="URL Slug"
          required
          value={form.slug}
          onChange={(e) => {
            setSlugTouched(true);
            update("slug", e.target.value);
          }}
          error={errors.slug}
        />
      </div>

      <SelectField
        label="Category"
        value={form.category}
        onChange={(e) => update("category", e.target.value)}
      >
        {PRODUCT_CATEGORIES.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.label}
          </option>
        ))}
      </SelectField>

      <TextAreaField
        label="Description"
        rows={4}
        value={form.description}
        onChange={(e) => update("description", e.target.value)}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <TextField
          label="Price (₹)"
          required
          type="number"
          min="0"
          value={form.price}
          onChange={(e) => update("price", e.target.value)}
          error={errors.price}
        />
        <TextField
          label="Compare-at Price (₹, optional)"
          type="number"
          min="0"
          value={form.compareAtPrice}
          onChange={(e) => update("compareAtPrice", e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm text-[var(--color-paper)]/85 mb-2">
          Product Images <span className="text-[var(--color-gold)]">*</span>
        </label>
        <ImageUploadField
          images={form.images}
          onChange={(images) => update("images", images)}
        />
        {errors.images && (
          <p className="text-xs text-[var(--color-danger)] mt-1.5">{errors.images}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-[var(--color-paper)]/85 mb-2">
          Personalization Fields
        </label>
        <PersonalizationFieldsEditor
          fields={form.personalizationFields}
          onChange={(fields) => update("personalizationFields", fields)}
        />
      </div>

      <TextField
        label="Tags (comma-separated)"
        placeholder="e.g. peacock, traditional, gold foil"
        value={form.tags}
        onChange={(e) => update("tags", e.target.value)}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <SelectField
          label="Stock Status"
          value={form.stockStatus}
          onChange={(e) => update("stockStatus", e.target.value)}
        >
          <option value="in-stock">In Stock</option>
          <option value="made-to-order">Made to Order</option>
          <option value="out-of-stock">Out of Stock</option>
        </SelectField>
        <SelectField
          label="Visibility"
          value={form.status}
          onChange={(e) => update("status", e.target.value)}
        >
          <option value="draft">Draft (hidden from shop)</option>
          <option value="active">Active (visible in shop)</option>
        </SelectField>
      </div>

      {submitError && <p className="text-sm text-[var(--color-danger)]">{submitError}</p>}

      <div className="flex gap-4 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-[var(--color-gold)] text-[var(--color-ink)] px-6 py-3 text-sm font-medium hover:bg-[var(--color-gold-light)] transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {saving && <Loader2 size={15} className="animate-spin" />}
          {isEditing ? "Save Changes" : "Save Product"}
        </button>
        {form.status !== "active" && (
          <button
            type="button"
            disabled={saving}
            onClick={(e) => handleSubmit(e, true)}
            className="border border-[var(--color-gold)]/50 text-[var(--color-gold)] px-6 py-3 text-sm hover:bg-[var(--color-gold)]/10 transition-colors disabled:opacity-50"
          >
            Save & Publish
          </button>
        )}
      </div>
    </form>
  );
}
