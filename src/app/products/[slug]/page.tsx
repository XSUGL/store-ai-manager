import { notFound } from "next/navigation";
import ProductDetailClient from "./product-detail-client";
import { MOCK_PRODUCTS } from "@/lib/mockData";

export const dynamic = "force-dynamic";

interface Props {
  params: { slug: string };
}

async function getData(slug: string) {
  try {
    const { prisma } = await import("@/lib/prisma");
    const product = await prisma.product.findUnique({ where: { slug } });
    if (!product) return { product: null, related: [] };
    const related = await prisma.product.findMany({
      where: { category: product.category, id: { not: product.id }, inStock: true },
      take: 4,
    });
    return {
      product: JSON.parse(JSON.stringify(product)),
      related: JSON.parse(JSON.stringify(related)),
    };
  } catch {
    const product = MOCK_PRODUCTS.find((p) => p.slug === slug) ?? null;
    const related = product
      ? MOCK_PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
      : [];
    return { product, related };
  }
}

export default async function ProductPage({ params }: Props) {
  const { product, related } = await getData(params.slug);
  if (!product) notFound();
  return <ProductDetailClient product={product} relatedProducts={related} />;
}
