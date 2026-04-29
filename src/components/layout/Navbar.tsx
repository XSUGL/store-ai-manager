"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { motion } from "framer-motion";

export default function Navbar() {
  const itemCount = useCartStore((s) => s.itemCount);
  const toggleCart = useCartStore((s) => s.toggleCart);
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "[STORE_NAME]";

  return (
    <nav className="fixed top-0 right-0 left-0 md:left-[280px] z-40 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-heading font-bold text-xl tracking-tight">
          {storeName}
        </Link>

        <div className="flex items-center gap-8">
          <Link
            href="/products"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Products
          </Link>

          <button
            onClick={toggleCart}
            className="relative text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Cart
            {itemCount() > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-4 bg-accent text-background text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center"
              >
                {itemCount()}
              </motion.span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
