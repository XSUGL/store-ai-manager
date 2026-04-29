"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Product } from "@/lib/types";
import { useCartStore } from "@/store/cartStore";
import ProductCard from "@/components/store/ProductCard";
import Footer from "@/components/layout/Footer";

interface Props {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({ product, relatedProducts }: Props) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || "");
  const [selectedImage, setSelectedImage] = useState(0);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const handleAddToCart = () => {
    addItem(product, selectedColor || undefined);
    openCart();
  };

  const specs = product.specs as Record<string, string>;

  return (
    <div>
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <div ref={imageRef} className="relative">
              <motion.div
                style={{ y: imageY }}
                className="relative aspect-square rounded-card overflow-hidden bg-muted"
              >
                {product.images[selectedImage] ? (
                  <Image
                    src={product.images[selectedImage]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                    No image
                  </div>
                )}
              </motion.div>

              {product.images.length > 1 && (
                <div className="flex gap-2 mt-4">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                        i === selectedImage ? "border-accent" : "border-border"
                      }`}
                    >
                      <Image src={img} alt="" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-sm text-accent mb-2">{product.category}</p>
              <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">
                {product.name}
              </h1>
              <p className="text-3xl font-heading font-bold text-accent mb-6">
                ${product.price.toLocaleString()}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Colors */}
              {product.colors.length > 0 && (
                <div className="mb-8">
                  <p className="text-sm text-muted-foreground mb-3">Color</p>
                  <div className="flex gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 rounded-button border text-sm transition-colors ${
                          selectedColor === color
                            ? "border-accent text-accent"
                            : "border-border text-muted-foreground hover:border-foreground"
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="w-full bg-accent text-background py-4 rounded-button font-medium text-lg hover:opacity-90 transition-opacity disabled:opacity-30 disabled:cursor-not-allowed mb-8"
              >
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </button>

              {/* Specs */}
              {Object.keys(specs).length > 0 && (
                <div>
                  <h3 className="font-heading font-semibold text-lg mb-4">Specifications</h3>
                  <div className="space-y-3">
                    {Object.entries(specs).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex justify-between py-2 border-b border-border"
                      >
                        <span className="text-muted-foreground text-sm">{key}</span>
                        <span className="text-sm font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related */}
      {relatedProducts.length > 0 && (
        <section className="py-20 px-6 border-t border-border">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-heading font-bold text-2xl mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
