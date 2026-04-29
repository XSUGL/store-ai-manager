import ProductsClient from "./products-client";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "@/lib/mockData";

export const dynamic = "force-dynamic";

async function getData() {
  try {
    const { prisma } = await import("@/lib/prisma");
    const [products, allProducts] = await Promise.all([
      prisma.product.findMany({ orderBy: { createdAt: "desc" }, take: 12 }),
      prisma.product.findMany({ select: { category: true }, distinct: ["category"] }),
    ]);
    return {
      products: JSON.parse(JSON.stringify(products)),
      categories: allProducts.map((p) => p.category),
    };
  } catch {
    return { products: MOCK_PRODUCTS, categories: MOCK_CATEGORIES };
  }
}

export default async function ProductsPage() {
  const { products, categories } = await getData();
  return <ProductsClient initialProducts={products} categories={categories} />;
}
