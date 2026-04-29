import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as { role?: string })?.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const prompt = await prisma.systemPrompt.findFirst({
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json(prompt);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as { role?: string })?.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { content } = await req.json();

  const existing = await prisma.systemPrompt.findFirst();
  let prompt;

  if (existing) {
    prompt = await prisma.systemPrompt.update({
      where: { id: existing.id },
      data: { content },
    });
  } else {
    prompt = await prisma.systemPrompt.create({
      data: { content },
    });
  }

  return NextResponse.json(prompt);
}
