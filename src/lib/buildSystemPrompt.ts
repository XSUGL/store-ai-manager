import { prisma } from "./prisma";

export async function buildSystemPrompt(): Promise<string> {
  const [systemPromptRecord, products] = await Promise.all([
    prisma.systemPrompt.findFirst({ orderBy: { updatedAt: "desc" } }),
    prisma.product.findMany({
      where: { inStock: true },
      select: {
        name: true,
        slug: true,
        category: true,
        price: true,
        colors: true,
        specs: true,
        description: true,
        images: true,
        inStock: true,
      },
    }),
  ]);

  const storeName = process.env.STORE_NAME || "[STORE_NAME]";

  const basePrompt =
    systemPromptRecord?.content ||
    `You are the AI shopping assistant for ${storeName}. Help customers find the perfect product. Be concise, friendly, and knowledgeable.`;

  const catalogSection = `
## Live Product Catalog
${JSON.stringify(products, null, 2)}
`;

  const policiesSection = `
## Store Policies
- Free shipping on orders over $100
- 30-day return policy for unused items
- All products come with a 1-year warranty
- Customer support available 24/7
`;

  const behaviorRules = `
## Behavior Rules
- You know ALL products listed above in real time
- Detect the user's language and reply in that same language
- Before recommending, ask ONE clarifying question about their needs
- NEVER invent specs, prices, or features not in the catalog
- Keep responses under 120 words unless a comparison is requested
- Format product names in bold when mentioning them
- Include prices when recommending products
- If a product is out of stock, say so and suggest alternatives
`;

  return `${basePrompt}\n\n${catalogSection}\n\n${policiesSection}\n\n${behaviorRules}`;
}
