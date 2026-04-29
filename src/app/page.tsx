import HomeClient from "./home-client";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "@/lib/mockData";

export const dynamic = "force-dynamic";

async function getData() {
  try {
    const { prisma } = await import("@/lib/prisma");
    const [featuredProducts, allProducts] = await Promise.all([
      prisma.product.findMany({
        where: { featured: true, inStock: true },
        take: 8,
        orderBy: { createdAt: "desc" },
      }),
      prisma.product.findMany({
        select: { category: true },
        distinct: ["category"],
      }),
    ]);
    return {
      featuredProducts: JSON.parse(JSON.stringify(featuredProducts)),
      categories: allProducts.map((p) => p.category),
    };
  } catch {
    return {
      featuredProducts: MOCK_PRODUCTS.filter((p) => p.featured),
      categories: MOCK_CATEGORIES,
    };
  }
}

export default async function HomePage() {
  const { featuredProducts, categories } = await getData();
  return <HomeClient featuredProducts={featuredProducts} categories={categories} />;
}
