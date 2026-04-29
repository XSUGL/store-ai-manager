"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { Product } from "@/lib/types";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  initialProducts: Product[];
  category?: string;
  searchQuery?: string;
  priceRange?: [number, number];
  inStockOnly?: boolean;
}

const PAGE_SIZE = 12;

export default function ProductGrid({
  initialProducts,
  category,
  searchQuery,
  priceRange,
  inStockOnly,
}: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialProducts.length >= PAGE_SIZE);
  const [loading, setLoading] = useState(false);
  const observerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setProducts(initialProducts);
    setPage(1);
    setHasMore(initialProducts.length >= PAGE_SIZE);
  }, [initialProducts]);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);

    const params = new URLSearchParams({
      page: String(page + 1),
      limit: String(PAGE_SIZE),
    });
    if (category) params.set("category", category);
    if (searchQuery) params.set("search", searchQuery);
    if (priceRange) {
      params.set("minPrice", String(priceRange[0]));
      params.set("maxPrice", String(priceRange[1]));
    }
    if (inStockOnly) params.set("inStock", "true");

    try {
      const res = await fetch(`/api/products?${params}`);
      const data = await res.json();
      if (data.length < PAGE_SIZE) setHasMore(false);
      setProducts((prev) => [...prev, ...data]);
      setPage((p) => p + 1);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, page, category, searchQuery, priceRange, inStockOnly]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { threshold: 0.1 }
    );

    if (observerRef.current) observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.05, 0.3) }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>

      {hasMore && (
        <div ref={observerRef} className="flex justify-center py-8">
          {loading && (
            <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
          )}
        </div>
      )}

      {products.length === 0 && (
        <div className="text-center py-20">
          <p className="text-muted-foreground">No products found</p>
        </div>
      )}
    </div>
  );
}
