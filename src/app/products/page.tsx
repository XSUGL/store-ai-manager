import { prisma } from "@/lib/prisma";
import ProductsClient from "./products-client";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const [products, allProducts] = await Promise.all([
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      take: 12,
    }),
    prisma.product.findMany({
      select: { category: true },
      distinct: ["category"],
    }),
  ]);

  const categories = allProducts.map((p) => p.category);

  return (
    <ProductsClient
      initialProducts={JSON.parse(JSON.stringify(products))}
      categories={categories}
    />
  );
}
