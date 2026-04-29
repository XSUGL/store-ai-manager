"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Product } from "@/lib/types";
import ProductCard from "@/components/store/ProductCard";
import CategoryGrid from "@/components/store/CategoryGrid";
import Footer from "@/components/layout/Footer";

interface HomeClientProps {
  featuredProducts: Product[];
  categories: string[];
}

export default function HomeClient({ featuredProducts, categories }: HomeClientProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "[STORE_NAME]";

  return (
    <div>
      {/* Hero */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 gradient-mesh" />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading font-extrabold text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight"
          >
            <span className="text-gradient">{storeName}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto"
          >
            Premium products, curated for those who appreciate exceptional quality
            and timeless design.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-10 flex items-center justify-center gap-4"
          >
            <Link
              href="/products"
              className="bg-accent text-background px-8 py-3.5 rounded-button font-medium hover:opacity-90 transition-opacity"
            >
              Shop Now
            </Link>
            <Link
              href="/products"
              className="border border-border px-8 py-3.5 rounded-button font-medium hover:bg-muted transition-colors"
            >
              Explore
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
        >
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-between mb-10"
            >
              <h2 className="font-heading font-bold text-3xl md:text-4xl">Featured</h2>
              <Link href="/products?featured=true" className="text-sm text-accent hover:underline">
                View all
              </Link>
            </motion.div>

            <div className="overflow-x-auto pb-4 -mx-6 px-6">
              <div className="flex gap-6" style={{ minWidth: "max-content" }}>
                {featuredProducts.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="w-[280px] flex-shrink-0"
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="py-20 px-6 border-t border-border">
          <div className="max-w-7xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-heading font-bold text-3xl md:text-4xl mb-10"
            >
              Categories
            </motion.h2>
            <CategoryGrid categories={categories} />
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
