import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 12);
  await prisma.adminUser.upsert({
    where: { email: "admin@store.com" },
    update: {},
    create: {
      email: "admin@store.com",
      password: hashedPassword,
      role: "admin",
    },
  });

  await prisma.systemPrompt.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      content:
        "You are the AI shopping assistant for our store. Help customers find the perfect product. Be concise, friendly, and knowledgeable. You speak the customer's language.",
    },
  });

  const existingProducts = await prisma.product.count();
  if (existingProducts === 0) {
    await prisma.product.createMany({
      data: [
        {
          name: "Obsidian Pro Headphones",
          slug: "obsidian-pro-headphones",
          description:
            "Premium wireless headphones with active noise cancellation, 40-hour battery life, and studio-grade sound quality. Crafted with aerospace-grade aluminum and memory foam cushions.",
          category: "Audio",
          price: 349,
          colors: ["Matte Black", "Lunar Silver", "Midnight Blue"],
          specs: {
            Driver: "40mm Dynamic",
            "Frequency Response": "4Hz - 40kHz",
            "Battery Life": "40 hours",
            "Noise Cancellation": "Adaptive ANC",
            Weight: "250g",
            Connectivity: "Bluetooth 5.3",
          },
          images: [],
          inStock: true,
          featured: true,
        },
        {
          name: "Titanium Smartwatch Ultra",
          slug: "titanium-smartwatch-ultra",
          description:
            "Professional-grade smartwatch with titanium case, sapphire crystal display, and 14-day battery life. Tracks 100+ workout modes with medical-grade heart rate monitoring.",
          category: "Wearables",
          price: 599,
          colors: ["Natural Titanium", "Graphite", "Gold"],
          specs: {
            Display: "1.9\" AMOLED 326ppi",
            Case: "Grade 5 Titanium",
            "Water Resistance": "100m",
            Battery: "14 days",
            Sensors: "HR, SpO2, ECG, Temp",
            OS: "WearOS 4",
          },
          images: [],
          inStock: true,
          featured: true,
        },
        {
          name: "Carbon Fiber Laptop Stand",
          slug: "carbon-fiber-laptop-stand",
          description:
            "Ultra-lightweight laptop stand made from genuine carbon fiber. Adjustable angles, integrated cable management, and heat-dissipating design.",
          category: "Accessories",
          price: 189,
          colors: ["Carbon Black"],
          specs: {
            Material: "3K Carbon Fiber Weave",
            "Max Load": "8kg",
            Weight: "340g",
            Angles: "15° / 25° / 35°",
            Compatibility: "11\" - 17\" laptops",
          },
          images: [],
          inStock: true,
          featured: true,
        },
        {
          name: "Ceramic Desk Lamp",
          slug: "ceramic-desk-lamp",
          description:
            "Handcrafted ceramic desk lamp with adjustable warm-to-cool LED, wireless charging base, and touch-sensitive controls. Each piece is uniquely glazed.",
          category: "Home",
          price: 245,
          colors: ["Cloud White", "Charcoal", "Sage"],
          specs: {
            "Light Output": "800 lumens",
            "Color Temp": "2700K - 6500K",
            "Wireless Charging": "15W Qi",
            Material: "Hand-thrown ceramic",
            Height: "42cm",
          },
          images: [],
          inStock: true,
          featured: true,
        },
        {
          name: "Merino Wool Tech Backpack",
          slug: "merino-wool-tech-backpack",
          description:
            "Premium backpack combining Italian merino wool exterior with a fully padded tech compartment. Fits 16\" laptops with hidden anti-theft pocket.",
          category: "Bags",
          price: 295,
          colors: ["Heather Grey", "Navy", "Camel"],
          specs: {
            Material: "Italian Merino Wool + Leather",
            Capacity: "22L",
            Laptop: "Up to 16\"",
            Weight: "1.1kg",
            "Water Resistance": "DWR Coated",
          },
          images: [],
          inStock: true,
          featured: false,
        },
        {
          name: "Precision Mechanical Keyboard",
          slug: "precision-mechanical-keyboard",
          description:
            "Compact 75% mechanical keyboard with hot-swappable switches, per-key RGB, and CNC aluminum case. Includes sound-dampening foam and premium PBT keycaps.",
          category: "Peripherals",
          price: 199,
          colors: ["Space Grey", "Silver", "Black"],
          specs: {
            Layout: "75% (84 keys)",
            Switches: "Hot-swappable (MX compatible)",
            Keycaps: "Double-shot PBT",
            Case: "CNC Aluminum",
            Connectivity: "USB-C / Bluetooth 5.0",
            Battery: "4000mAh",
          },
          images: [],
          inStock: true,
          featured: true,
        },
      ],
    });
  }

  console.log("Seed complete");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
