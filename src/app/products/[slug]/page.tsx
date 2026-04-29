import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ProductDetailClient from "./product-detail-client";

export const dynamic = "force-dynamic";

interface Props {
  params: { slug: string };
}

export default async function ProductPage({ params }: Props) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
  });

  if (!product) notFound();

  const related = await prisma.product.findMany({
    where: {
      category: product.category,
      id: { not: product.id },
      inStock: true,
    },
    take: 4,
  });

  return (
    <ProductDetailClient
      product={JSON.parse(JSON.stringify(product))}
      relatedProducts={JSON.parse(JSON.stringify(related))}
    />
  );
}
