# BIOINFO '26 ARCHIVE — ADMIN PANEL & CONTENT MODERATION
### Document 5 of 7
### For: Antigravity Backend Development

---

## ADMIN PANEL OVERVIEW

The admin panel is accessible at `/admin` and is the CR's control center for everything.
Only ONE admin exists (you, the CR).
No admin registration — admin account is seeded directly in database.

---

## ADMIN AUTHENTICATION

### How it works:
1. Admin goes to `/admin/login`
2. Enters email + password
3. Server verifies against database (bcrypt hash)
4. Server issues JWT token (httpOnly cookie, 7-day expiry)
5. All admin routes check for valid JWT before responding

### Admin Auth Implementation:

```typescript
// lib/auth.ts

import { SignJWT, jwtVerify } from 'jose'
import bcrypt from 'bcryptjs'
import { cookies } from 'next/headers'

const JWT_SECRET = new TextEncoder().encode(process.env.ADMIN_JWT_SECRET)

export async function createAdminSession(adminId: string) {
  const token = await new SignJWT({ adminId, role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET)
  
  cookies().set('admin_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7
  })
  
  return token
}

export async function verifyAdminSession() {
  const token = cookies().get('admin_token')?.value
  if (!token) return null
  
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload
  } catch {
    return null
  }
}

export async function requireAdmin() {
  const session = await verifyAdminSession()
  if (!session) {
    throw new Error('UNAUTHORIZED')
  }
  return session
}
```

### Admin Middleware:
```typescript
// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Protect all /admin routes except /admin/login
  if (request.nextUrl.pathname.startsWith('/admin') && 
      !request.nextUrl.pathname.startsWith('/admin/login')) {
    
    const token = request.cookies.get('admin_token')
    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*']
}
```

---

## ADMIN DASHBOARD FEATURES

### Dashboard Home (`/admin/dashboard`)
Shows:
- Total students (should be 36)
- Pending approvals count (broken down by type)
- Recently added content
- Quick action buttons

```
┌─────────────────────────────────────────────────┐
│  BIOINFO '26 ADMIN PANEL                        │
├─────────────────────────────────────────────────┤
│  Pending Approvals                              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐        │
│  │Memories  │ │Thoughts  │ │Guestbook │        │
│  │  3 items │ │  7 items │ │  2 items │        │
│  └──────────┘ └──────────┘ └──────────┘        │
│                                                 │
│  Quick Stats                                    │
│  Students: 36/36 profiles filled                │
│  Memories: 24 approved                          │
│  Gallery: 128 photos                            │
│  Thoughts: 45 messages                          │
│  Guestbook: 12 entries                          │
└─────────────────────────────────────────────────┘
```

---

## STUDENT MANAGEMENT

### Student List (`/admin/students`)
- Table view of all 36 students
- Columns: Photo, Name, RegNo, Profile Complete %, Last Updated
- Actions: Edit, View Profile, Upload Photo

### Add/Edit Student (`/admin/students/new` or `/admin/students/[id]`)

Form fields (all optional except name and regNo):
```
BASIC INFO
├── Full Name *
├── Registration Number * (BINF22-001 format)
├── Slug (auto-generated from name, editable)
├── Display Order (1-36 for grid ordering)
└── Is Active (toggle)

PHOTOS
├── Profile Photo (upload → Cloudinary)
└── Cover Photo (upload → Cloudinary)

BIOGRAPHY
├── Short Bio (1-2 lines for card)
└── Full Bio (rich text, for profile page)

PERSONALITY (The gold fields)
├── Favorite Memory
├── Most Embarrassing Moment
├── Most Used Phrase
├── Advice to Juniors
├── Message to Future Self
└── Best Friend Tag (dropdown of other students)

GOALS
├── Future Goal
└── Skills (add/remove tags)

ACHIEVEMENTS
└── Achievement tags (add/remove)

SOCIAL LINKS
├── LinkedIn URL
├── GitHub URL
├── Email
└── Instagram URL
```

---

## CONTENT MODERATION WORKFLOW

### The Approval Queue (`/admin/pending`)

This is the most important admin feature. Shows everything waiting for approval in one unified view.

**How it works:**
1. User/visitor submits content (thought, guestbook entry)
2. Content is saved with `status: PENDING`
3. Admin sees it in the pending queue
4. Admin reads it carefully
5. Admin clicks APPROVE or REJECT
6. If REJECT, admin writes reason
7. Content either appears publicly or is archived

### Approval UI:

```
PENDING QUEUE (12 items)
━━━━━━━━━━━━━━━━━━━━━━━━

[THOUGHT] From: Ali Khan → To: Ahmed Khan
Submitted: 2 hours ago
"You are the most hardworking person in our batch..."

[APPROVE ✓]  [REJECT ✗]  [PREVIEW 👁]

━━━━━━━━━━━━━━━━━━━━━━━━

[GUESTBOOK] Dr. Fatima Malik (TEACHER)
Submitted: 1 day ago  
"This batch has exceeded all my expectations..."

[APPROVE ✓]  [REJECT ✗]  [PREVIEW 👁]
```

### Batch Approval:
Admin can select multiple items and approve/reject all at once.

---

## MEDIA UPLOAD SYSTEM

### How Admin Uploads Content:

**For Student Photos:**
1. Go to `/admin/students/[id]/edit`
2. Click "Upload Profile Photo"
3. Select image from computer
4. Preview shown
5. Click Save → uploads to `bioinfo26/students/profile/[slug].jpg`
6. Prisma updates student record with Cloudinary URL

**For Memory Photos:**
1. Go to `/admin/memories/new` or edit existing
2. Add cover image + additional images
3. Each uploads to `bioinfo26/memories/[year]/[memory-slug].jpg`

**For Gallery Photos:**
1. Go to `/admin/gallery`
2. Bulk upload supported (select multiple files)
3. Each photo gets: year, category, optional caption
4. All go to `bioinfo26/gallery/[category]/[filename].jpg`
5. Default status: APPROVED (admin is uploading directly)

### File Validation Rules:
```typescript
// Applied before any upload
const validateUpload = (file: File) => {
  const allowed = ['image/jpeg', 'image/png', 'image/webp']
  const maxSize = 10 * 1024 * 1024 // 10MB for admin uploads
  
  if (!allowed.includes(file.type)) {
    throw new Error('Only JPG, PNG and WebP images allowed')
  }
  if (file.size > maxSize) {
    throw new Error('File must be under 10MB')
  }
}
```

---

## COMPLETE ADMIN API ROUTES

### Student APIs
```
GET    /api/admin/students          → list all with full details
POST   /api/admin/students          → create new student
GET    /api/admin/students/[id]     → get one student (full)
PUT    /api/admin/students/[id]     → update student
DELETE /api/admin/students/[id]     → soft delete (isActive = false)
```

### Memory APIs
```
GET    /api/admin/memories          → list all (any status)
POST   /api/admin/memories          → create memory
PUT    /api/admin/memories/[id]     → update memory
DELETE /api/admin/memories/[id]     → delete memory
POST   /api/admin/memories/[id]/approve  → approve
POST   /api/admin/memories/[id]/reject   → reject with reason
```

### Thoughts APIs
```
GET    /api/admin/thoughts          → list all (including sender info)
PUT    /api/admin/thoughts/[id]     → edit
DELETE /api/admin/thoughts/[id]     → delete
POST   /api/admin/thoughts/[id]/approve  → approve
POST   /api/admin/thoughts/[id]/reject   → reject
```

### Guestbook APIs
```
GET    /api/admin/guestbook         → list all entries
DELETE /api/admin/guestbook/[id]    → delete
POST   /api/admin/guestbook/[id]/approve  → approve
POST   /api/admin/guestbook/[id]/reject   → reject
```

### Timeline APIs
```
GET    /api/admin/timeline          → list all events
POST   /api/admin/timeline          → create event
PUT    /api/admin/timeline/[id]     → update
DELETE /api/admin/timeline/[id]     → delete
```

### Gallery APIs
```
GET    /api/admin/gallery           → list all photos
POST   /api/admin/gallery           → add photo(s)
PUT    /api/admin/gallery/[id]      → update caption/category
DELETE /api/admin/gallery/[id]      → delete
```

### Upload API
```
POST   /api/admin/upload            → upload file to Cloudinary
Body: FormData with file + folder + fileName
```

---

## TIME CAPSULE MANAGEMENT

### Admin View (`/admin/timecapsules`)
- See how many students have submitted capsules (count only, not content)
- Cannot read capsule content until June 2031
- Can send test reminder emails
- Can see unlock date
- Can manually unlock individual capsules if needed (emergency only)

### Auto-Unlock System:
This runs as a cron job (Vercel Cron or external):

```typescript
// app/api/cron/check-capsules/route.ts

export async function GET(request: Request) {
  // Verify this is called by Vercel Cron (check auth header)
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response('Unauthorized', { status: 401 })
  }
  
  const now = new Date()
  
  // Find capsules ready to unlock
  const capsulesToUnlock = await prisma.timeCapsule.findMany({
    where: {
      unlockDate: { lte: now },
      isUnlocked: false
    },
    include: { student: true }
  })
  
  for (const capsule of capsulesToUnlock) {
    // Mark as unlocked
    await prisma.timeCapsule.update({
      where: { id: capsule.id },
      data: { isUnlocked: true, unlockedAt: now }
    })
    
    // Send email to student
    if (capsule.student.email) {
      await sendCapsuleUnlockEmail(capsule.student)
    }
  }
  
  return Response.json({ unlocked: capsulesToUnlock.length })
}
```

---

## SECURITY IMPLEMENTATION

### SQL Injection Prevention
- Prisma ORM handles all queries — no raw SQL
- All input sanitized through Zod before touching database

### XSS Prevention
- All user content HTML-escaped before storage
- React escapes output by default
- No `dangerouslySetInnerHTML` used anywhere

### CSRF Protection
- Next.js built-in CSRF tokens for form submissions
- SameSite=Strict cookie for admin token

### Upload Security
- File type validated by MIME type (not extension)
- Max file size enforced
- Uploaded to Cloudinary (not stored on server)
- No executable files ever accepted

### Rate Limiting Implementation:
```typescript
// lib/rateLimit.ts
const rateLimitMap = new Map()

export function rateLimit(ip: string, action: string, limit: number, windowMs: number) {
  const key = `${ip}:${action}`
  const now = Date.now()
  
  if (!rateLimitMap.has(key)) {
    rateLimitMap.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true }
  }
  
  const data = rateLimitMap.get(key)
  
  if (now > data.resetAt) {
    rateLimitMap.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true }
  }
  
  if (data.count >= limit) {
    return { allowed: false, resetAt: data.resetAt }
  }
  
  data.count++
  return { allowed: true }
}
```
