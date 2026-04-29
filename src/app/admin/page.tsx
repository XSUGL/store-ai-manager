"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";

interface Stats {
  productsCount: number;
  ordersCount: number;
  revenue: number;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/login");
  }, [status, router]);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then(setStats)
      .catch(() => {});
  }, []);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!session) return null;

  const cards = [
    {
      label: "Products",
      value: stats?.productsCount ?? "—",
      href: "/admin/products",
    },
    {
      label: "Orders",
      value: stats?.ordersCount ?? "—",
      href: "/admin/orders",
    },
    {
      label: "Revenue",
      value: stats ? `$${stats.revenue.toLocaleString()}` : "—",
      href: "/admin/orders",
    },
  ];

  return (
    <div className="min-h-screen p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h1 className="font-heading font-bold text-3xl">Dashboard</h1>
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to Store
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {cards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={card.href}>
                <div className="bg-card border border-border rounded-card p-6 hover:border-accent/20 transition-colors">
                  <p className="text-sm text-muted-foreground mb-1">{card.label}</p>
                  <p className="font-heading font-bold text-3xl">{card.value}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Manage Products", href: "/admin/products" },
            { label: "View Orders", href: "/admin/orders" },
            { label: "AI Prompt", href: "/admin/prompt" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="bg-card border border-border rounded-card p-4 text-center text-sm font-medium hover:border-accent/20 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
