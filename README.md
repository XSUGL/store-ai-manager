# [STORE_NAME] — Premium Product Store Template

A full-stack e-commerce store template with an Apple-level design aesthetic, AI shopping assistant powered by Claude, and a complete admin panel.

## Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + Framer Motion |
| State | Zustand |
| Database | PostgreSQL + Prisma ORM |
| Auth | NextAuth.js (admin only) |
| AI | Anthropic Claude API (streaming) |
| Storage | Cloudinary |

## Features

- **AI Shopping Assistant** — Left sidebar powered by Claude, with live product catalog injected into every request. Streams responses token-by-token. Detects user language automatically.
- **Admin Panel** — Full CRUD for products (drag-and-drop image upload, specs editor, color tags), order management with status controls, AI system prompt editor.
- **Store** — Product catalog with filtering + infinite scroll, product detail pages with parallax, cart drawer, multi-step checkout.
- **Design** — Dark luxury minimalism (#0a0a0a), Syne + DM Sans fonts, accent color from env var, Framer Motion animations throughout.

## Getting Started

### 1. Clone & install

```bash
git clone <your-repo>
cd store
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Fill in `.env`:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/store
NEXTAUTH_SECRET=your-random-secret
NEXTAUTH_URL=http://localhost:3000
ANTHROPIC_API_KEY=sk-ant-...
CLOUDINARY_CLOUD_NAME=your-cloud
CLOUDINARY_API_KEY=your-key
CLOUDINARY_API_SECRET=your-secret
STORE_NAME=My Store
STORE_ACCENT_COLOR=#00ff88
```

### 3. Set up database

```bash
npm run setup
# runs: prisma generate + prisma db push + seed
```

### 4. Start dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Default admin credentials

```
Email:    admin@store.com
Password: admin123
```

Change these immediately after first login via `/admin`.

## Project Structure

```
src/
├── app/
│   ├── page.tsx                   # Home (hero, featured, categories)
│   ├── products/page.tsx          # Catalog with filters
│   ├── products/[slug]/page.tsx   # Product detail
│   ├── checkout/page.tsx          # Multi-step checkout
│   ├── admin/                     # Protected admin panel
│   └── api/                       # API routes
├── components/
│   ├── ai/                        # ChatWindow, MessageBubble, TypingIndicator
│   ├── layout/                    # Sidebar, Navbar, Footer
│   ├── store/                     # ProductCard, ProductGrid, CartDrawer, FilterBar
│   └── admin/                     # ProductModal, SpecsEditor, ImageUploader, OrdersTable
├── lib/
│   ├── prisma.ts                  # Prisma client singleton
│   ├── auth.ts                    # NextAuth config
│   ├── cloudinary.ts              # Image upload
│   └── buildSystemPrompt.ts       # Injects live catalog into AI prompt
└── store/
    └── cartStore.ts               # Zustand cart state
```

## Database Schema

```prisma
Product      — id, name, slug, category, price, colors, specs (JSON), images, inStock, featured
Order        — id, items (JSON), total, status, email, address (JSON)
AdminUser    — id, email, password, role
SystemPrompt — editable AI base prompt (admin panel)
StoreConfig  — key/value store config
```

## Customization

| What | Where |
|------|-------|
| Brand name | `STORE_NAME` in `.env` |
| Accent color | `STORE_ACCENT_COLOR` in `.env` |
| AI personality | Admin panel → AI Prompt tab |
| Fonts | `globals.css` Google Fonts import |
| Store policies | `src/lib/buildSystemPrompt.ts` |

## npm Scripts

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run db:push      # Push Prisma schema to DB
npm run db:seed      # Seed default admin + sample products
npm run db:studio    # Open Prisma Studio
npm run setup        # Full first-time setup (generate + push + seed)
```

## Deployment

1. Provision a PostgreSQL database (Neon, Supabase, Railway, etc.)
2. Set all env vars on your hosting platform (Vercel recommended)
3. Run `npm run build`
4. The `postinstall` script auto-runs `prisma generate` on every deploy

## License

MIT
