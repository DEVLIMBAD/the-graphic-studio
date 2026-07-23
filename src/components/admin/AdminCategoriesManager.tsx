"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Loader2, Check, X } from "lucide-react";

interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  deliveryType: "physical" | "digital";
  sortOrder: number;
  isActive: boolean;
}

interface CategoryForm {
  name: string;
  slug: string;
  description: string;
  deliveryType: "physical" | "digital";
  sortOrder: string;
}

const emptyForm: CategoryForm = {
  name: "",
  slug: "",
  description: "",
  deliveryType: "physical",
  sortOrder: "0",
};

function slugify(name: string) {
  return name.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
}

export default function AdminCategoriesManager() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CategoryForm>(emptyForm);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function loadCategories() {
    setLoading(true);
    try {
      const res = await fetch("/api/categories");
      const data = await res.json();
      setCategories(data.categories ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadCategories(); }, []);

  function startAdd() {
    setForm(emptyForm);
    setSlugTouched(false);
    setEditingId(null);
    setError("");
    setShowForm(true);
  }

  function startEdit(cat: Category) {
    setForm({
      name: cat.name,
      slug: cat.slug,
      description: cat.description ?? "",
      deliveryType: cat.deliveryType,
      sortOrder: String(cat.sortOrder),
    });
    setSlugTouched(true);
    setEditingId(cat._id);
    setError("");
    setShowForm(true);
  }

  function handleNameChange(value: string) {
    setForm((prev) => ({ ...prev, name: value, slug: slugTouched ? prev.slug : slugify(value) }));
  }

  async function handleSave() {
    setError("");
    if (!form.name.trim() || !form.slug.trim()) {
      setError("Name and slug are required.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        slug: slugify(form.slug),
        description: form.description.trim(),
        deliveryType: form.deliveryType,
        sortOrder: parseInt(form.sortOrder) || 0,
      };
      const res = editingId
        ? await fetch(`/api/categories/${editingId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/categories", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to save category");
      }
      setShowForm(false);
      setEditingId(null);
      loadCategories();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Remove "${name}" from the shop?`)) return;
    setDeletingId(id);
    try {
      await fetch(`/api/categories/${id}`, { method: "DELETE" });
      loadCategories();
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-[var(--color-bronze)]">
          Categories appear as filters in your Shop.
        </p>
        <button
          onClick={startAdd}
          className="inline-flex items-center gap-2 bg-[var(--color-gold)] text-[var(--color-ink)] px-4 py-2.5 text-sm font-medium hover:bg-[var(--color-gold-light)] transition-colors flex-shrink-0 ml-4"
        >
          <Plus size={16} /> Add Category
        </button>
      </div>

      {showForm && (
        <div className="border border-[var(--color-gold)]/30 bg-[var(--color-surface)] p-6 mb-6 space-y-4">
          <p className="font-[var(--font-display)] text-lg mb-2">
            {editingId ? "Edit Category" : "New Category"}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-[var(--color-paper)]/85 mb-1.5">
                Name <span className="text-[var(--color-gold)]">*</span>
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Baby Shower Cards"
                className="w-full bg-[var(--color-ink)] border border-[var(--color-hairline)] px-3 py-2.5 text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-[var(--color-paper)]/85 mb-1.5">
                URL Slug <span className="text-[var(--color-gold)]">*</span>
              </label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => { setSlugTouched(true); setForm((p) => ({ ...p, slug: e.target.value })); }}
                placeholder="e.g. baby-shower-card"
                className="w-full bg-[var(--color-ink)] border border-[var(--color-hairline)] px-3 py-2.5 text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm text-[var(--color-paper)]/85 mb-1.5">Description</label>
            <input
              type="text"
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Short description"
              className="w-full bg-[var(--color-ink)] border border-[var(--color-hairline)] px-3 py-2.5 text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-[var(--color-paper)]/85 mb-1.5">Delivery Type</label>
              <select
                value={form.deliveryType}
                onChange={(e) => setForm((p) => ({ ...p, deliveryType: e.target.value as "physical" | "digital" }))}
                className="w-full bg-[var(--color-ink)] border border-[var(--color-hairline)] px-3 py-2.5 text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none appearance-none cursor-pointer"
              >
                <option value="physical">Physical (printed, shipped)</option>
                <option value="digital">Digital (file sent by email)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-[var(--color-paper)]/85 mb-1.5">Sort Order</label>
              <input
                type="number"
                value={form.sortOrder}
                onChange={(e) => setForm((p) => ({ ...p, sortOrder: e.target.value }))}
                placeholder="0"
                className="w-full bg-[var(--color-ink)] border border-[var(--color-hairline)] px-3 py-2.5 text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none"
              />
              <p className="text-xs text-[var(--color-bronze)] mt-1">Lower = appears first</p>
            </div>
          </div>
          {error && <p className="text-sm text-[var(--color-danger)]">{error}</p>}
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[var(--color-gold)] text-[var(--color-ink)] px-5 py-2.5 text-sm font-medium hover:bg-[var(--color-gold-light)] transition-colors disabled:opacity-50"
            >
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
              {editingId ? "Save Changes" : "Create Category"}
            </button>
            <button
              onClick={() => { setShowForm(false); setEditingId(null); }}
              className="inline-flex items-center gap-2 border border-[var(--color-hairline)] text-[var(--color-paper)]/70 px-5 py-2.5 text-sm hover:border-[var(--color-bronze)] transition-colors"
            >
              <X size={15} /> Cancel
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 size={22} className="animate-spin text-[var(--color-gold)]" />
        </div>
      ) : categories.length === 0 ? (
        <div className="border border-dashed border-[var(--color-hairline)] py-12 text-center">
          <p className="text-[var(--color-bronze)]">No categories yet.</p>
        </div>
      ) : (
        <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[var(--color-bronze)] text-xs border-b border-[var(--color-hairline)]">
                <th className="px-5 py-3 font-normal">Category</th>
                <th className="px-5 py-3 font-normal">Slug</th>
                <th className="px-5 py-3 font-normal">Delivery</th>
                <th className="px-5 py-3 font-normal">Order</th>
                <th className="px-5 py-3 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat._id} className="border-b border-[var(--color-hairline)] last:border-0 hover:bg-[var(--color-surface-2)] transition-colors">
                  <td className="px-5 py-3.5">
                    <p className="text-[var(--color-paper)]">{cat.name}</p>
                    {cat.description && (
                      <p className="text-xs text-[var(--color-bronze)] mt-0.5">{cat.description}</p>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-[var(--color-bronze)]">{cat.slug}</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${
                      cat.deliveryType === "digital"
                        ? "text-[var(--color-gold)] border-[var(--color-gold)]/40"
                        : "text-[var(--color-bronze)] border-[var(--color-hairline)]"
                    }`}>
                      {cat.deliveryType}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--color-bronze)]">{cat.sortOrder}</td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <button onClick={() => startEdit(cat)} className="text-[var(--color-paper)]/60 hover:text-[var(--color-gold)] transition-colors">
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(cat._id, cat.name)}
                        disabled={deletingId === cat._id}
                        className="text-[var(--color-paper)]/60 hover:text-[var(--color-danger)] transition-colors disabled:opacity-40"
                      >
                        {deletingId === cat._id ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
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
