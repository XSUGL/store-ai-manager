"use client";

import { useState } from "react";

interface FilterBarProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  inStockOnly: boolean;
  onInStockChange: (value: boolean) => void;
}

export default function FilterBar({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  inStockOnly,
  onInStockChange,
}: FilterBarProps) {
  const [maxPrice, setMaxPrice] = useState(priceRange[1]);

  return (
    <div className="flex flex-wrap items-center gap-4 mb-8 pb-6 border-b border-border">
      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="bg-muted border border-border rounded-button px-4 py-2 text-sm focus:outline-none focus:border-accent transition-colors appearance-none cursor-pointer"
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">Max price:</span>
        <input
          type="range"
          min={0}
          max={10000}
          step={100}
          value={maxPrice}
          onChange={(e) => {
            const val = Number(e.target.value);
            setMaxPrice(val);
            onPriceRangeChange([0, val]);
          }}
          className="w-24 accent-[var(--accent-color)]"
        />
        <span className="text-xs text-muted-foreground w-16">
          ${maxPrice.toLocaleString()}
        </span>
      </div>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => onInStockChange(e.target.checked)}
          className="accent-[var(--accent-color)]"
        />
        <span className="text-sm text-muted-foreground">In stock only</span>
      </label>
    </div>
  );
}
