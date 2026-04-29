import { prisma } from "@/lib/prisma";
import HomeClient from "./home-client";

export const dynamic = "force-dynamic";

export default async function HomePage() {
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

  const categories = allProducts.map((p) => p.category);

  return (
    <HomeClient
      featuredProducts={JSON.parse(JSON.stringify(featuredProducts))}
      categories={categories}
    />
  );
}
