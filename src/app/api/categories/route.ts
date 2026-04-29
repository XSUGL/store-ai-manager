import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const products = await prisma.product.findMany({
    select: { category: true },
    distinct: ["category"],
  });

  const categories = products.map((p) => p.category);
  return NextResponse.json(categories);
}
