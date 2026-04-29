"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface CategoryGridProps {
  categories: string[];
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {categories.map((category, i) => (
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <Link href={`/products?category=${encodeURIComponent(category)}`}>
            <div className="group relative bg-card border border-border rounded-card p-8 text-center hover:border-accent/30 transition-all overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="font-heading font-semibold text-sm relative z-10">
                {category}
              </h3>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
