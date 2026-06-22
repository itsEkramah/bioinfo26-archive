# BIOINFO '26 ARCHIVE — ANTIGRAVITY PROMPTS (ALL PHASES)
### Document 8 of 8
### Use these prompts IN ORDER with Antigravity
### Each prompt builds on the previous one

---

## HOW TO USE THESE PROMPTS

1. Upload Documents 1-7 (DOC_01 through DOC_07) to Antigravity first
2. Also upload ALL HTML files (home, meet-the-class, student-profile, memories, gallery, thoughts-wall, guestbook)
3. Run prompts IN ORDER — do not skip
4. After each prompt, verify the output before going to next
5. If something is wrong, fix it before proceeding

---

# ═══════════════════════════════════════════
# PROMPT 1 — PROJECT INITIALIZATION
# ═══════════════════════════════════════════

**Paste this as your first message:**

```
I am building a digital yearbook/memory archive for my BS Bioinformatics graduating class (Batch 2022-2026, 36 students). The frontend HTML/Tailwind CSS has already been built and I have uploaded all HTML files and design screenshots. You DO NOT need to redesign or modify the frontend UI.

Your task is to set up the complete Next.js + TypeScript + PostgreSQL + Prisma + Cloudinary backend for this project.

I have uploaded 7 reference documents that explain everything:
- DOC_01: Project Overview
- DOC_02: Complete Database Schema (Prisma)
- DOC_03: API Architecture
- DOC_04: Folder Structure and Tech Stack
- DOC_05: Admin Panel Specifications
- DOC_06: Special Features (Time Capsule, Alumni, etc.)
- DOC_07: Seed Data Guide

For this first prompt, please:

1. Initialize a new Next.js 14 project with TypeScript and App Router
2. Install ALL dependencies listed in DOC_04
3. Create the complete folder structure exactly as shown in DOC_04
4. Create the .env.example file with all variables from DOC_04
5. Set up next.config.js with image domains for Cloudinary
6. Set up tailwind.config.js preserving the EXACT color palette from the HTML files (do not change any colors)
7. Import Syne and Plus Jakarta Sans fonts in the layout

Output the complete file tree when done and confirm all dependencies installed successfully.

IMPORTANT: Preserve these exact Tailwind colors from the HTML:
- background: #FAF1E1 and #fff8f0
- ink-black: #1A1712
- slime-lime: #DCFF5C
- sunset-coral: #ff7e67
- tertiary: #ae3115
- secondary: #32694e
(Full color list is in the HTML files)
```

---

# ═══════════════════════════════════════════
# PROMPT 2 — DATABASE SETUP
# ═══════════════════════════════════════════

```
Good. Now set up the database layer.

Using the complete Prisma schema from DOC_02, please:

1. Create prisma/schema.prisma with the COMPLETE schema including ALL models:
   - Student (with all personality fields and alumni-ready fields)
   - AlumniStatus
   - Memory
   - StudentMemory (join table)
   - GalleryItem
   - ThoughtsWall
   - GuestbookEntry
   - TimelineEvent
   - TimeCapsule
   - AdminUser
   - SiteSetting
   - GroupPhoto (for the homepage year slider)
   All ContentStatus and GuestRole enums must be included.

2. Create lib/prisma.ts with the Prisma client singleton exactly as shown in DOC_04

3. Create prisma/seed.ts with:
   - Admin user creation (email: admin@bioinfo26.com, password: changeme123!)
   - 36 student stub creation (use placeholder names STUDENT_01 through STUDENT_36 with reg numbers BINF22-001 through BINF22-036)
   - 9 timeline event seeds from DOC_07
   - Site settings from DOC_07

4. Add db:seed script to package.json

5. Run: npx prisma migrate dev --name init

6. Run: npx prisma db seed

Show me the complete schema.prisma and confirm migration ran successfully.
```

---

# ═══════════════════════════════════════════
# PROMPT 3 — CLOUDINARY + UPLOAD SYSTEM
# ═══════════════════════════════════════════

```
Now set up the Cloudinary integration and upload system.

1. Create lib/cloudinary.ts with:
   - cloudinary.config() using environment variables
   - uploadToCloudinary(file, folder, fileName) function
   - deleteFromCloudinary(publicId) function
   - getOptimizedUrl(url, width?, height?) function
   
2. Create the upload API route at app/api/admin/upload/route.ts that:
   - Requires admin authentication (JWT check)
   - Accepts multipart form data with: file, folder, fileName
   - Validates file type (only jpg, png, webp allowed)
   - Validates file size (max 10MB for admin, max 5MB for public)
   - Uploads to correct Cloudinary folder based on "folder" param
   - Returns the secure Cloudinary URL
   - Has proper error handling

3. Create lib/validators/upload.ts with Zod schema for upload validation

The Cloudinary folder structure must follow exactly:
bioinfo26/students/profile/
bioinfo26/students/covers/
bioinfo26/memories/2022/ through 2026/
bioinfo26/gallery/group/, /trips/, /labs/, /events/, /graduation/
bioinfo26/guestbook/
bioinfo26/timecapsules/voice/
bioinfo26/timecapsules/attachments/
bioinfo26/timeline/

Show me the complete cloudinary.ts and upload route when done.
```

---

# ═══════════════════════════════════════════
# PROMPT 4 — ADMIN AUTHENTICATION
# ═══════════════════════════════════════════

```
Now build the admin authentication system.

1. Create lib/auth.ts with:
   - createAdminSession(adminId) → creates JWT cookie (7-day expiry, httpOnly, sameSite strict)
   - verifyAdminSession() → verifies cookie and returns payload or null
   - requireAdmin() → throws UNAUTHORIZED if not authenticated
   
2. Create app/api/admin/login/route.ts that:
   - Accepts POST with { email, password }
   - Looks up admin by email in database
   - Compares password with bcrypt
   - Creates session cookie on success
   - Rate limits to 5 attempts per 15 minutes per IP
   - Returns success or error

3. Create app/api/admin/logout/route.ts that clears the cookie

4. Create middleware.ts that:
   - Protects all routes under /admin/* EXCEPT /admin/login
   - Redirects to /admin/login if no valid session

5. Create a simple admin login PAGE at app/(admin)/admin/login/page.tsx:
   - Uses the existing design system (ink-black border, neo-shadow style)
   - Email and password fields
   - "Admin Login" heading
   - Submit button in slime-lime or sunset-coral
   - Shows error message on invalid credentials
   - Redirects to /admin/dashboard on success

Show me all files when done.
```

---

# ═══════════════════════════════════════════
# PROMPT 5 — STUDENT APIs
# ═══════════════════════════════════════════

```
Now build the complete student API layer.

1. Create app/api/students/route.ts:
   - GET: Returns all students (only public-safe fields, no passwordHash etc.)
   - Supports ?search= query param for name search
   - Supports ?limit= and ?offset= for pagination
   - Sorted by displayOrder
   - Returns: id, slug, fullName, registrationNumber, shortBio, profilePhoto, futureGoal, skills, displayOrder
   - No authentication required

2. Create app/api/students/[slug]/route.ts:
   - GET: Returns full student profile
   - Includes: all biography fields, personality fields, social links, achievements
   - Does NOT include: passwordHash, tempPin, email
   - No authentication required

3. Create lib/validators/student.ts with Zod schemas for student validation

4. Create app/api/admin/students/route.ts (admin only):
   - GET: Returns ALL student fields including status
   - POST: Creates new student (admin only)
   - Requires admin auth

5. Create app/api/admin/students/[id]/route.ts (admin only):
   - GET: Full student including admin-only fields
   - PUT: Update any student field
   - DELETE: Soft delete (set isActive = false)
   - Requires admin auth

All API responses must follow this format:
{ "success": true, "data": {...} } or
{ "success": false, "error": { "code": "...", "message": "..." } }

Show me all routes when done.
```

---

# ═══════════════════════════════════════════
# PROMPT 6 — MEMORIES & GALLERY APIs
# ═══════════════════════════════════════════

```
Build the Memories and Gallery API layer.

1. Create app/api/memories/route.ts (public):
   - GET: Returns only APPROVED memories
   - Supports ?year=2022 filter
   - Supports ?category=labs filter
   - Supports ?limit=12&offset=0 pagination
   - Includes tagged student names and photos in response
   - Sorted by eventDate descending

2. Create app/api/memories/[id]/route.ts (public):
   - GET: Returns single approved memory with full details

3. Create app/api/admin/memories/route.ts (admin):
   - GET: Returns ALL memories (any status) with full details
   - POST: Create new memory with optional cover image upload

4. Create app/api/admin/memories/[id]/route.ts (admin):
   - GET, PUT, DELETE
   - POST to /approve or /reject sub-routes

5. Create app/api/gallery/route.ts (public):
   - GET: Returns only APPROVED gallery items
   - Supports ?category= and ?year= filters
   - Supports pagination

6. Create app/api/admin/gallery/route.ts (admin):
   - GET: All gallery items
   - POST: Add new gallery item with Cloudinary upload
   - Supports bulk upload (array of files)

7. Create lib/validators/memory.ts and lib/validators/gallery.ts

Show all routes when done.
```

---

# ═══════════════════════════════════════════
# PROMPT 7 — THOUGHTS WALL & GUESTBOOK APIs
# ═══════════════════════════════════════════

```
Build the Thoughts Wall and Guestbook APIs. These are the most security-sensitive APIs because they accept public input.

1. Create app/api/thoughts/route.ts:
   - GET: Returns only APPROVED thoughts (never show sender if isAnonymousToPublic=true)
   - POST: Submit new thought (goes to PENDING)
     - Rate limit: 3 per IP per day
     - Validates: message (10-500 chars), noteColor (valid hex), optional receiverId
     - IMPORTANT: Store sender info in DB but NEVER return it in public GET
     - Returns: "Submitted for approval" message only

2. Create app/api/guestbook/route.ts:
   - GET: Returns only APPROVED guestbook entries
   - POST: Submit new entry (goes to PENDING)
     - Rate limit: 2 per IP per day
     - Supports optional photo upload (jpg/png/webp, max 5MB)
     - Validates all fields via Zod
     - Stores email privately (never return in GET)

3. Create app/api/admin/thoughts/route.ts (admin):
   - GET: Returns ALL thoughts INCLUDING sender info (this is admin only)
   - DELETE: Hard delete
   - POST /approve or /reject

4. Create app/api/admin/guestbook/route.ts (admin):
   - GET: Returns ALL entries with email
   - DELETE: Hard delete
   - POST /approve or /reject

5. Create lib/rateLimit.ts with the rate limiter from DOC_05

6. Create Zod schemas in lib/validators/thought.ts and lib/validators/guestbook.ts

SECURITY REQUIREMENTS:
- Sender identity MUST NEVER appear in public GET /api/thoughts
- Email MUST NEVER appear in public GET /api/guestbook
- All user input must be HTML-escaped before storage
- Rate limiting must work based on IP address

Show all routes when done.
```

---

# ═══════════════════════════════════════════
# PROMPT 8 — TIMELINE & ADMIN DASHBOARD APIs
# ═══════════════════════════════════════════

```
Build the Timeline API and Admin Dashboard overview API.

1. Create app/api/timeline/route.ts (public):
   - GET: Returns all published timeline events sorted by year and month
   - No pagination needed (max ~20 events total)

2. Create app/api/admin/timeline/route.ts (admin):
   - GET, POST
3. Create app/api/admin/timeline/[id]/route.ts (admin):
   - GET, PUT, DELETE

4. Create app/api/admin/dashboard/route.ts (admin):
   - GET: Returns dashboard statistics
   - Response includes:
     {
       students: { total: 36, filled: number, photoUploaded: number },
       memories: { total: number, pending: number, approved: number },
       gallery: { total: number, pending: number },
       thoughts: { total: number, pending: number, approved: number },
       guestbook: { total: number, pending: number, approved: number },
       timeCapsules: { submitted: number, total: 36 }
     }

5. Create app/api/admin/pending/route.ts (admin):
   - GET: Returns all PENDING items across all models in one response
   - Grouped by type (memories, thoughts, guestbook, gallery)
   - Includes enough info for admin to make approve/reject decision
   - Response:
     {
       memories: [{ id, title, coverImage, uploadedBy, createdAt }],
       thoughts: [{ id, message, senderName, receiverName, noteColor, createdAt }],
       guestbook: [{ id, name, role, message, photoUrl, createdAt }],
       gallery: [{ id, imageUrl, caption, category, year, createdAt }]
     }

6. Create app/api/admin/approve/route.ts (admin):
   - POST: Approves or rejects any content item
   - Body: { type: "memory"|"thought"|"guestbook"|"gallery", id: string, action: "approve"|"reject", reason?: string }
   - Updates the correct model's status field

Show all routes when done.
```

---

# ═══════════════════════════════════════════
# PROMPT 9 — TIME CAPSULE FEATURE
# ═══════════════════════════════════════════

```
Build the Time Capsule feature completely.

1. Create app/api/timecapsule/route.ts (public POST):
   - POST: Submit time capsule
   - Accepts multipart form data: studentId, message, title, isPublic, voiceNote (optional), attachment (optional)
   - Validates: one capsule per student only (check for existing)
   - Stores voice note in Cloudinary bioinfo26/timecapsules/voice/
   - Stores attachment in Cloudinary bioinfo26/timecapsules/attachments/
   - Sets unlockDate to 2031-06-01T00:00:00Z (hardcoded, not user-changeable)
   - After saving, sends confirmation email using Resend
   - Returns: success message only (never return capsule content)

2. Create app/api/timecapsule/[studentId]/route.ts:
   - GET: Returns capsule STATUS only (not content) — is it sealed? unlock date?
   - Returns content ONLY if isUnlocked = true AND current date >= unlockDate

3. Create app/api/cron/check-capsules/route.ts:
   - GET: Cron job that checks for capsules ready to unlock
   - Verifies Cron authorization header
   - Unlocks capsules where unlockDate <= now and isUnlocked = false
   - Sends unlock email to each student via Resend
   - Returns count of unlocked capsules

4. Create lib/email.ts with Resend setup and email templates:
   - sendCapsuleConfirmationEmail(student, capsule)
   - sendCapsuleUnlockEmail(student, capsule)
   Email templates are described in DOC_06

5. Create app/api/admin/timecapsules/route.ts (admin):
   - GET: Returns count of submitted capsules and list of students (NOT content)
   - Can see: who submitted, when, whether unlocked
   - CANNOT see: message content (not until unlock date)

6. Add vercel.json cron configuration:
   {
     "crons": [{
       "path": "/api/cron/check-capsules",
       "schedule": "0 0 1 6 *"
     }]
   }
   (This runs at midnight on June 1st every year)

Show all files when done.
```

---

# ═══════════════════════════════════════════
# PROMPT 10 — FRONTEND INTEGRATION
# ═══════════════════════════════════════════

```
Now integrate the backend APIs with the existing frontend HTML.

The HTML files I uploaded are the COMPLETE frontend design. Convert them to Next.js pages/components that fetch real data from the APIs we just built.

IMPORTANT RULES:
1. Do NOT change any visual design — preserve every color, font, shadow, spacing exactly
2. Do NOT change the HTML structure — only add dynamic data binding
3. Replace hardcoded placeholder content with API data
4. Add loading states (skeleton loaders in the same card style)
5. Add error states

Please convert these pages:

1. app/(public)/page.tsx (Homepage):
   - Fetch group photos for year slider from /api/group-photos
   - Show actual batch stats (from SiteSetting or hardcoded 36)
   - Nav links connect to actual pages

2. app/(public)/meet-the-class/page.tsx:
   - Fetch all students from GET /api/students
   - Map each student to the StudentCard component
   - Search bar filters the client-side array
   - REMOVE the research filter chips (Genomics, Data Science, Pharma) as per requirements
   - Loading skeleton: same card shape, grey placeholder

3. app/(public)/student/[slug]/page.tsx:
   - Fetch student from GET /api/students/[slug]
   - Populate all profile sections with real data
   - Show placeholder text for empty fields ("Coming soon")
   - Previous/Next student navigation using displayOrder
   - 2022 vs 2026 photo slider section

4. app/(public)/memories/page.tsx:
   - Fetch from GET /api/memories
   - Year filter buttons work (pass ?year= param)
   - Masonry layout preserved
   - Pagination with "Load More" button

5. app/(public)/gallery/page.tsx:
   - Fetch from GET /api/gallery
   - Category filter buttons work
   - Lightbox shows real image
   - Masonry layout preserved
   - Pagination with "Load More" button

6. app/(public)/thoughts-wall/page.tsx:
   - Fetch approved thoughts from GET /api/thoughts
   - Thought submission form POSTs to /api/thoughts
   - Shows success/error toast after submission
   - New thoughts appear "pending approval" state locally

7. app/(public)/guestbook/page.tsx:
   - Fetch approved entries from GET /api/guestbook
   - "Sign the Guestbook" button opens form
   - Form POSTs to /api/guestbook
   - Supports optional photo upload

For ALL pages:
- Use SWR or fetch for data fetching
- Add proper TypeScript types
- Preserve ALL existing CSS classes exactly
- Add loading/error boundaries

Show me each page component when done.
```

---

# ═══════════════════════════════════════════
# PROMPT 11 — ADMIN PANEL UI
# ═══════════════════════════════════════════

```
Build the Admin Panel UI pages. These don't need to match the frontend design exactly — they are internal tools. Use a clean, functional design that uses the same color system.

Build these admin pages:

1. app/(admin)/admin/dashboard/page.tsx:
   - Stats cards showing counts from /api/admin/dashboard
   - Pending approval counter (prominent, with badge)
   - Recent activity feed
   - Quick links to each section

2. app/(admin)/admin/students/page.tsx:
   - Table of all 36 students
   - Columns: Photo thumbnail, Name, RegNo, Bio filled? (yes/no), Photo uploaded? (yes/no), Actions
   - "Edit" button links to edit page
   - Search bar to find student quickly

3. app/(admin)/admin/students/[id]/page.tsx:
   - Complete student edit form with ALL fields from DOC_05
   - Photo upload with preview (calls /api/admin/upload)
   - Save button with loading state
   - Success/error feedback

4. app/(admin)/admin/pending/page.tsx:
   - The main moderation queue
   - Shows all pending items grouped by type
   - Each item has: content preview, Approve button, Reject button (with reason input)
   - Batch select and approve all
   - Refresh button

5. app/(admin)/admin/memories/page.tsx:
   - List all memories with status badges
   - Create new memory form
   - Edit/delete existing

6. app/(admin)/admin/gallery/page.tsx:
   - Grid view of all photos
   - Bulk upload form (multiple files at once)
   - Category and year assignment
   - Delete button on each photo

7. app/(admin)/admin/timeline/page.tsx:
   - List of timeline events with drag-to-reorder (or manual order input)
   - Create/edit/delete events
   - Photo upload per event

8. app/(admin)/admin/timecapsules/page.tsx:
   - Count: "X / 36 students have submitted their capsule"
   - List of students with Yes/No submitted status
   - NO capsule content visible
   - "Send reminder to students who haven't submitted" button

All admin pages must check for admin auth and redirect to /admin/login if not authenticated.

Show all admin pages when done.
```

---

# ═══════════════════════════════════════════
# PROMPT 12 — FINAL: TESTING & DEPLOYMENT
# ═══════════════════════════════════════════

```
Final step: Make this production-ready.

1. Error Handling:
   - Add global error boundary in app/error.tsx
   - Add 404 page at app/not-found.tsx (styled in the batch design)
   - All API routes must return proper error responses (never crash)

2. Performance:
   - Add Next.js Image component for all images (instead of raw <img>)
   - Add loading.tsx skeleton loaders for each main page
   - Add proper meta tags and Open Graph in layout.tsx

3. SEO:
   - Each page has proper title tag
   - Student profile pages have proper meta description
   - Add robots.txt allowing all crawlers

4. Security Final Check:
   - Verify no admin-only data leaks in public APIs (run through every public GET endpoint)
   - Verify rate limiting is applied to all public POST endpoints
   - Verify admin JWT middleware is protecting all /admin routes
   - Verify file upload validation is strict

5. Deployment:
   - Create vercel.json with:
     - Build command: "npx prisma generate && next build"  
     - Cron job for time capsule checker (June 1 annually)
   - Create README.md with:
     - Project overview
     - Setup instructions
     - Environment variables list
     - How to populate content (admin panel guide)

6. Database:
   - Add database connection pooling for Vercel serverless
   - Verify all indexes are in the schema

7. Final Tests — run these and confirm they work:
   - GET /api/students → returns array of 36 students
   - GET /api/students/[any-slug] → returns full profile
   - POST /api/thoughts → returns pending message
   - POST /api/guestbook → returns pending message
   - GET /api/admin/pending (with admin cookie) → returns pending items
   - GET /api/admin/pending (without cookie) → returns 401
   - POST /api/admin/approve (with admin cookie) → approves item
   - GET /api/memories?year=2022 → returns filtered memories
   - GET /api/gallery?category=trips → returns filtered gallery

Show README.md and vercel.json when done, then confirm all tests pass.
```

---

## NOTES BETWEEN PROMPTS

- After Prompt 2: Check Prisma Studio to verify all tables created correctly
- After Prompt 4: Test admin login in browser before continuing
- After Prompt 7: Test thoughts wall submission, verify it appears in admin pending queue
- After Prompt 10: Test each public page in browser, check loading states
- After Prompt 11: Walk through entire admin panel, try approving a thought
- After Prompt 12: Deploy to Vercel and test production URL

---

## WHAT TO DO IF ANTIGRAVITY MAKES A MISTAKE

If any prompt produces incorrect output:

1. Do NOT proceed to next prompt
2. Tell Antigravity exactly what is wrong
3. Reference the specific document and section
4. Ask it to fix only that specific issue
5. Verify the fix before continuing

Example correction prompt:
"The GET /api/thoughts route is returning the sender's name even when isAnonymousToPublic is true. According to DOC_03 and DOC_05, sender identity must NEVER appear in public responses. Please fix the thoughts route to completely exclude senderId and senderName from the public GET response."
