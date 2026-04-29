"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/lib/types";
import SpecsEditor from "./SpecsEditor";
import ImageUploader from "./ImageUploader";
import slugify from "slugify";

interface ProductModalProps {
  product?: Product | null;
  categories: string[];
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Partial<Product>) => Promise<void>;
}

const emptyProduct = {
  name: "",
  slug: "",
  description: "",
  category: "",
  price: 0,
  colors: [] as string[],
  specs: {} as Record<string, string>,
  images: [] as string[],
  inStock: true,
  featured: false,
};

export default function ProductModal({
  product,
  categories,
  isOpen,
  onClose,
  onSave,
}: ProductModalProps) {
  const [form, setForm] = useState(emptyProduct);
  const [colorInput, setColorInput] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        slug: product.slug,
        description: product.description,
        category: product.category,
        price: product.price,
        colors: product.colors,
        specs: product.specs as Record<string, string>,
        images: product.images,
        inStock: product.inStock,
        featured: product.featured,
      });
    } else {
      setForm(emptyProduct);
    }
  }, [product, isOpen]);

  const handleNameChange = (name: string) => {
    setForm((prev) => ({
      ...prev,
      name,
      slug: product ? prev.slug : slugify(name, { lower: true, strict: true }),
    }));
  };

  const addColor = () => {
    const c = colorInput.trim();
    if (c && !form.colors.includes(c)) {
      setForm((prev) => ({ ...prev, colors: [...prev.colors, c] }));
      setColorInput("");
    }
  };

  const removeColor = (color: string) => {
    setForm((prev) => ({ ...prev, colors: prev.colors.filter((c) => c !== color) }));
  };

  const handleSubmit = async () => {
    setSaving(true);
    try {
      const category = newCategory.trim() || form.category;
      await onSave({ ...form, category, id: product?.id });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-x-auto md:inset-y-8 md:w-[640px] md:mx-auto bg-card border border-border rounded-card z-50 flex flex-col overflow-hidden"
          >
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="font-heading font-bold text-lg">
                {product ? "Edit Product" : "New Product"}
              </h2>
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div>
                <label className="text-sm text-muted-foreground">Name</label>
                <input
                  value={form.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="w-full mt-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Slug: {form.slug || "auto-generated"}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                    className="w-full mt-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <input
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="Or create new..."
                    className="w-full mt-2 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Price ($)</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm((prev) => ({ ...prev, price: Number(e.target.value) }))}
                    className="w-full mt-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-muted-foreground">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full mt-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent resize-none"
                />
              </div>

              <div>
                <label className="text-sm text-muted-foreground">Colors</label>
                <div className="flex gap-2 mt-1">
                  <input
                    value={colorInput}
                    onChange={(e) => setColorInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addColor())}
                    placeholder="Add color..."
                    className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
                  />
                  <button onClick={addColor} className="text-sm text-accent hover:underline px-2">
                    Add
                  </button>
                </div>
                {form.colors.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {form.colors.map((color) => (
                      <span
                        key={color}
                        className="inline-flex items-center gap-1 bg-muted px-2.5 py-1 rounded-full text-xs"
                      >
                        {color}
                        <button onClick={() => removeColor(color)} className="hover:text-red-400">
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <SpecsEditor specs={form.specs} onChange={(specs) => setForm((prev) => ({ ...prev, specs }))} />

              <ImageUploader images={form.images} onChange={(images) => setForm((prev) => ({ ...prev, images }))} />

              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                    className="accent-[var(--accent-color)]"
                  />
                  <span className="text-sm">Featured</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.inStock}
                    onChange={(e) => setForm((prev) => ({ ...prev, inStock: e.target.checked }))}
                    className="accent-[var(--accent-color)]"
                  />
                  <span className="text-sm">In Stock</span>
                </label>
              </div>
            </div>

            <div className="p-6 border-t border-border flex justify-end gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-button text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={saving || !form.name.trim()}
                className="bg-accent text-background px-6 py-2 rounded-button text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-30"
              >
                {saving ? "Saving..." : "Save Product"}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
