# BIOINFO '26 ARCHIVE — FOLDER STRUCTURE & TECH STACK
### Document 4 of 7
### For: Antigravity Backend Development

---

## COMPLETE NEXT.JS PROJECT STRUCTURE

```
bioinfo26/
│
├── app/                          ← Next.js App Router
│   ├── (public)/                 ← Public-facing pages
│   │   ├── page.tsx              ← Home page (/)
│   │   ├── layout.tsx            ← Root layout
│   │   ├── meet-the-class/
│   │   │   └── page.tsx          ← /meet-the-class
│   │   ├── student/
│   │   │   └── [slug]/
│   │   │       └── page.tsx      ← /student/ahmed-khan
│   │   ├── memories/
│   │   │   └── page.tsx          ← /memories
│   │   ├── gallery/
│   │   │   └── page.tsx          ← /gallery
│   │   ├── thoughts-wall/
│   │   │   └── page.tsx          ← /thoughts-wall
│   │   ├── guestbook/
│   │   │   └── page.tsx          ← /guestbook
│   │   └── timeline/
│   │       └── page.tsx          ← /timeline
│   │
│   ├── (admin)/                  ← Admin-only pages
│   │   └── admin/
│   │       ├── login/
│   │       │   └── page.tsx      ← /admin/login
│   │       ├── dashboard/
│   │       │   └── page.tsx      ← /admin/dashboard
│   │       ├── students/
│   │       │   ├── page.tsx      ← /admin/students (list)
│   │       │   ├── new/
│   │       │   │   └── page.tsx  ← /admin/students/new
│   │       │   └── [id]/
│   │       │       └── page.tsx  ← /admin/students/edit
│   │       ├── memories/
│   │       │   └── page.tsx      ← /admin/memories
│   │       ├── gallery/
│   │       │   └── page.tsx      ← /admin/gallery
│   │       ├── thoughts/
│   │       │   └── page.tsx      ← /admin/thoughts
│   │       ├── guestbook/
│   │       │   └── page.tsx      ← /admin/guestbook
│   │       ├── timeline/
│   │       │   └── page.tsx      ← /admin/timeline
│   │       └── timecapsules/
│   │           └── page.tsx      ← /admin/timecapsules
│   │
│   └── api/                      ← API Routes
│       ├── students/
│       │   ├── route.ts          ← GET all, POST new
│       │   └── [slug]/
│       │       └── route.ts      ← GET one, PUT update
│       ├── memories/
│       │   ├── route.ts
│       │   └── [id]/
│       │       └── route.ts
│       ├── gallery/
│       │   └── route.ts
│       ├── thoughts/
│       │   └── route.ts
│       ├── guestbook/
│       │   └── route.ts
│       ├── timeline/
│       │   └── route.ts
│       ├── timecapsule/
│       │   └── route.ts
│       └── admin/
│           ├── login/
│           │   └── route.ts
│           ├── dashboard/
│           │   └── route.ts
│           ├── pending/
│           │   └── route.ts
│           ├── approve/
│           │   └── route.ts
│           └── upload/
│               └── route.ts
│
├── components/                   ← React components
│   ├── ui/                       ← Base UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Modal.tsx
│   ├── students/
│   │   ├── StudentCard.tsx       ← Card for Meet the Class grid
│   │   └── StudentProfile.tsx    ← Full profile display
│   ├── memories/
│   │   └── MemoryCard.tsx        ← Masonry card
│   ├── gallery/
│   │   ├── GalleryGrid.tsx       ← Masonry grid
│   │   └── Lightbox.tsx          ← Fullscreen image modal
│   ├── thoughts/
│   │   ├── ThoughtCard.tsx       ← Sticky note card
│   │   └── ThoughtForm.tsx       ← Submission form
│   ├── guestbook/
│   │   ├── GuestCard.tsx         ← Postcard
│   │   └── GuestForm.tsx         ← Submission form
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── admin/
│       ├── AdminNav.tsx
│       ├── PendingQueue.tsx
│       ├── ApproveButton.tsx
│       └── ImageUploader.tsx
│
├── lib/                          ← Utilities and helpers
│   ├── prisma.ts                 ← Prisma client singleton
│   ├── cloudinary.ts             ← Cloudinary config and helpers
│   ├── auth.ts                   ← Admin auth helpers
│   ├── rateLimit.ts              ← Rate limiting logic
│   ├── validators/               ← Zod schemas
│   │   ├── student.ts
│   │   ├── memory.ts
│   │   ├── thought.ts
│   │   └── guestbook.ts
│   └── utils/
│       ├── slugify.ts            ← Generate URL slugs
│       ├── imageHelpers.ts       ← Cloudinary URL helpers
│       └── dateHelpers.ts
│
├── prisma/
│   ├── schema.prisma             ← Full database schema (see Doc 2)
│   ├── migrations/               ← Auto-generated migrations
│   └── seed.ts                   ← Seed 36 student stubs
│
├── public/
│   ├── images/
│   │   └── placeholder.jpg       ← Fallback image
│   └── fonts/
│
├── types/                        ← TypeScript interfaces
│   ├── student.ts
│   ├── memory.ts
│   ├── guestbook.ts
│   └── api.ts
│
├── .env.local                    ← Environment variables
├── .env.example                  ← Template (commit this)
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## TECH STACK DECISIONS

### Framework: Next.js 14+ (App Router)
**Why:** Full-stack React, API routes, server components, edge functions, Vercel deployment. Perfect match.

### Database: PostgreSQL
**Why:** Relational data, complex queries, proven reliability, alumni updates need joins.

**Hosting options (pick one):**
- Supabase (free tier, easy setup, has built-in dashboard)
- Railway (simple, $5/month)
- Neon (serverless PostgreSQL, generous free tier)

**Recommendation: Supabase** — free, dashboard for viewing data, easy setup.

### ORM: Prisma
**Why:** Type-safe queries, auto-generated migrations, works perfectly with Next.js.

### Storage: Cloudinary
**Why:** Free tier includes 25GB, auto image optimization, responsive URLs, organized folders.

### Validation: Zod
**Why:** Runtime type checking + TypeScript type inference. One schema = validation + types.

### Auth: Custom JWT (Phase 1 admin) + NextAuth (Phase 2 students)
- Phase 1: Simple JWT token for admin panel only
- Phase 2: NextAuth with credentials provider for students

### Email: Resend
**Why:** Modern email API, generous free tier (3000/month), great for Time Capsule unlock emails.

---

## ENVIRONMENT VARIABLES

```bash
# .env.local (NEVER commit this file)

# Database
DATABASE_URL="postgresql://..."

# Cloudinary
CLOUDINARY_CLOUD_NAME="bioinfo26"
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="bioinfo26"

# Admin Auth
ADMIN_JWT_SECRET="your-very-long-random-secret-here"
ADMIN_EMAIL="cr@bioinfo26.com"

# Email (for Time Capsule and notifications)
RESEND_API_KEY="re_..."

# App
NEXT_PUBLIC_APP_URL="https://bioinfo26.vercel.app"
NODE_ENV="production"
```

---

## PACKAGE.JSON DEPENDENCIES

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "@prisma/client": "^5.0.0",
    "cloudinary": "^1.41.0",
    "zod": "^3.22.0",
    "jose": "^5.0.0",
    "bcryptjs": "^2.4.3",
    "resend": "^2.0.0",
    "react-hot-toast": "^2.4.0",
    "swr": "^2.2.0"
  },
  "devDependencies": {
    "prisma": "^5.0.0",
    "typescript": "^5.0.0",
    "@types/node": "^20.0.0",
    "@types/bcryptjs": "^2.4.6",
    "tailwindcss": "^3.4.0"
  }
}
```

---

## DEPLOYMENT CONFIGURATION

### Vercel Configuration (vercel.json)
```json
{
  "buildCommand": "npx prisma generate && next build",
  "env": {
    "DATABASE_URL": "@database_url"
  },
  "functions": {
    "app/api/**": {
      "memory": 256,
      "maxDuration": 30
    }
  }
}
```

### Next.js Configuration (next.config.js)
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['res.cloudinary.com'],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client']
  }
}

module.exports = nextConfig
```

---

## PRISMA CLIENT SINGLETON

```typescript
// lib/prisma.ts
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error'] : ['error'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

---

## CLOUDINARY CONFIGURATION

```typescript
// lib/cloudinary.ts
import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
})

export const uploadToCloudinary = async (
  file: Buffer | string,
  folder: string,
  fileName: string
) => {
  const result = await cloudinary.uploader.upload(file as string, {
    folder: `bioinfo26/${folder}`,
    public_id: fileName,
    resource_type: 'auto',
    transformation: [
      { quality: 'auto:best' },
      { fetch_format: 'auto' }
    ]
  })
  return result.secure_url
}

export const deleteFromCloudinary = async (publicId: string) => {
  await cloudinary.uploader.destroy(publicId)
}

export const getOptimizedUrl = (
  cloudinaryUrl: string,
  width?: number,
  height?: number
) => {
  // Returns responsive URL with auto format/quality
  return cloudinary.url(cloudinaryUrl, {
    width,
    height,
    crop: 'fill',
    quality: 'auto',
    fetch_format: 'auto'
  })
}
```
