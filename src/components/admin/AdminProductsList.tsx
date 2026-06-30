"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import type { Product } from "@/types";

export default function AdminProductsList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState("");

  async function loadProducts() {
    setLoading(true);
    try {
      const url = categoryFilter
        ? `/api/products?category=${categoryFilter}&limit=500`
        : "/api/products?limit=500";
      const res = await fetch(url);
      const data = await res.json();
      setProducts(data.products ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryFilter]);

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p._id !== id));
      } else {
        alert("Failed to delete product.");
      }
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setCategoryFilter("")}
            className={`px-3 py-1.5 text-xs border transition-colors ${
              !categoryFilter
                ? "border-[var(--color-gold)] text-[var(--color-gold)]"
                : "border-[var(--color-hairline)] text-[var(--color-paper)]/60"
            }`}
          >
            All
          </button>
          {PRODUCT_CATEGORIES.map((c) => (
            <button
              key={c.slug}
              onClick={() => setCategoryFilter(c.slug)}
              className={`px-3 py-1.5 text-xs border transition-colors ${
                categoryFilter === c.slug
                  ? "border-[var(--color-gold)] text-[var(--color-gold)]"
                  : "border-[var(--color-hairline)] text-[var(--color-paper)]/60"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 bg-[var(--color-gold)] text-[var(--color-ink)] px-4 py-2.5 text-sm font-medium hover:bg-[var(--color-gold-light)] transition-colors"
        >
          <Plus size={16} /> Add Product
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 size={24} className="animate-spin text-[var(--color-gold)]" />
        </div>
      ) : products.length === 0 ? (
        <div className="border border-dashed border-[var(--color-hairline)] py-16 text-center">
          <p className="text-[var(--color-bronze)] mb-4">No products yet.</p>
          <Link
            href="/admin/products/new"
            className="text-[var(--color-gold)] hover:underline text-sm"
          >
            Add your first product →
          </Link>
        </div>
      ) : (
        <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[var(--color-bronze)] text-xs border-b border-[var(--color-hairline)]">
                <th className="px-5 py-3 font-normal">Product</th>
                <th className="px-5 py-3 font-normal">Category</th>
                <th className="px-5 py-3 font-normal">Price</th>
                <th className="px-5 py-3 font-normal">Status</th>
                <th className="px-5 py-3 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product._id}
                  className="border-b border-[var(--color-hairline)] last:border-0 hover:bg-[var(--color-surface-2)] transition-colors"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-12 bg-[var(--color-ink)] flex-shrink-0 overflow-hidden">
                        {product.images[0] && (
                          <Image
                            src={product.images[0]}
                            alt=""
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        )}
                      </div>
                      <span className="text-[var(--color-paper)]">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-[var(--color-paper)]/60 capitalize">
                    {product.category.replace("-", " ")}
                  </td>
                  <td className="px-5 py-3">₹{product.price.toLocaleString("en-IN")}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full border ${
                        product.status === "active"
                          ? "text-[var(--color-success)] border-[var(--color-success)]/40"
                          : "text-[var(--color-bronze)] border-[var(--color-hairline)]"
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/admin/products/${product._id}`}
                        className="text-[var(--color-paper)]/60 hover:text-[var(--color-gold)] transition-colors"
                        aria-label={`Edit ${product.name}`}
                      >
                        <Pencil size={15} />
                      </Link>
                      <button
                        onClick={() => handleDelete(product._id, product.name)}
                        disabled={deletingId === product._id}
                        className="text-[var(--color-paper)]/60 hover:text-[var(--color-danger)] transition-colors disabled:opacity-40"
                        aria-label={`Delete ${product.name}`}
                      >
                        {deletingId === product._id ? (
                          <Loader2 size={15} className="animate-spin" />
                        ) : (
                          <Trash2 size={15} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
