"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Product } from "@/lib/types";
import ProductGrid from "@/components/store/ProductGrid";
import FilterBar from "@/components/store/FilterBar";
import Footer from "@/components/layout/Footer";

interface ProductsClientProps {
  initialProducts: Product[];
  categories: string[];
}

export default function ProductsClient({ initialProducts, categories }: ProductsClientProps) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(initialProducts);

  const fetchFiltered = useCallback(async () => {
    const params = new URLSearchParams({ limit: "12" });
    if (selectedCategory) params.set("category", selectedCategory);
    if (priceRange[1] < 10000) {
      params.set("minPrice", String(priceRange[0]));
      params.set("maxPrice", String(priceRange[1]));
    }
    if (inStockOnly) params.set("inStock", "true");

    const res = await fetch(`/api/products?${params}`);
    const data = await res.json();
    setFilteredProducts(data);
  }, [selectedCategory, priceRange, inStockOnly]);

  useEffect(() => {
    fetchFiltered();
  }, [fetchFiltered]);

  return (
    <div>
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading font-bold text-4xl md:text-5xl mb-8"
          >
            All Products
          </motion.h1>

          <FilterBar
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            inStockOnly={inStockOnly}
            onInStockChange={setInStockOnly}
          />

          <ProductGrid
            initialProducts={filteredProducts}
            category={selectedCategory}
            priceRange={priceRange}
            inStockOnly={inStockOnly}
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
