# THE ARCHIVE 2026
## BS Bioinformatics · Batch 2022–2026 · Digital Yearbook
### Complete 6-Document Build Blueprint

---
---

# DOCUMENT 1: PRODUCT REQUIREMENTS DOCUMENT (PRD)

---

## 1.1 App Identity

**App Name:** The Archive 2026
**Tagline:** 36 Minds. 1,460 Days. One Shared Frequency.
**Type:** Premium Digital Yearbook & Alumni Archive
**Target Batch:** BS Bioinformatics, Batch 2022–2026, 36 Students

---

## 1.2 One-Line Pitch

A premium, living digital yearbook for BS Bioinformatics Batch 2022–2026 — designed to feel like a curated editorial archive that the batch will still open with pride in 2034.

---

## 1.3 The Problem Being Solved

Generic graduation websites feel like college assignments. They are flat, forgettable, and dead within six months. This batch needs something that:

- Preserves 4 years of shared memories in a structured, beautiful way
- Gives every student a professional, shareable profile page
- Allows the community (teachers, juniors) to leave lasting wishes
- Is architected to evolve as students complete PhDs, land jobs, and build careers globally
- Does NOT look like a biology textbook or a dated institutional portal

---

## 1.4 Target Users

**Primary — The 36 Students:**
They will use the site to view each other's profiles, relive memories, read the Thoughts Wall, and submit their own content. Years later, they will log back in to update their alumni status.

**Secondary — Admin (1 person):**
Approves all submitted content. Manages the memory archive. Has upload access. Controls what goes live.

**Tertiary — Public Visitors:**
Teachers, juniors, family, future employers who receive a link. They can view all public content and leave Guestbook messages.

---

## 1.5 Core Features

### FEATURE 1: Hero Section (Homepage)
- Full-viewport landing with particle constellation animation (abstract, NOT literal DNA)
- Animated text reveal: "BS Bioinformatics / Batch 2022–2026 / 36 Students / 1 Journey / Countless Memories"
- Subtle glassmorphic card floating over the background
- Navigation to all sections

### FEATURE 2: Meet The Class
- 36 student cards in a clean, asymmetric editorial grid
- Each card: Portrait photo (with consistent warm/monochrome filter), Name, One-line bio
- Hover effect: Subtle aura glow + card lifts + color shifts to full vibrancy
- Click navigates to individual profile page

### FEATURE 3: Individual Student Profile Page
- Route: `/batch/[student-slug]`
- Left panel (sticky): Large portrait, name, reg number, social links
- Right panel (scrollable): Full bio, research interests, skills, future goals, favorite memory quote
- "Then vs Now" photo slider: Freshman photo ← drag bar → Graduation photo
- Thoughts written about this student (approved only)
- Student can log in and update their own profile photo and content

### FEATURE 4: Memory Collections
- NOT a flat gallery — structured like a storybook archive
- Collections are created by admin with a title, date/year tag, and description
- Example collections:
  - "Orientation Day · 14 Photos · 2022"
  - "Bioinformatics Lab Chaos · 23 Photos · 2024"
  - "Department Trip · 35 Photos · 2025"
  - "Graduation Ceremony · 41 Photos · 2026"
- Each collection opens like a magazine spread — masonry layout with caption text
- Categories: 1st Year, 2nd Year, 3rd Year, 4th Year, Group Photos, Trips, Labs, Events, Graduation
- Image click opens fullscreen lightbox preview

### FEATURE 5: Thoughts Wall
- Visitors and students can write a thought addressed to any classmate
- Option: Anonymous or named
- Submission goes to admin queue — NOT live until approved
- Display: Clean asymmetric card grid, beautiful typography, sender name or "Anonymous"
- Filter by student name

### FEATURE 6: Guestbook
- Separate from Thoughts Wall — this is for outsiders (teachers, juniors, family)
- Fields: Name, Role (Teacher / Junior / Family / Friend), Message
- Also goes to admin approval queue
- Displayed in chronological order with elegant card layout

### FEATURE 7: Class Stats Section
- Big bold typography section: "36 Minds. 1,460 Days. 1 Shared Destination."
- Subtle animated counters for visual interest
- Styled like a Spotify Wrapped stat card

### FEATURE 8: Student Login (Simple)
- Login with: Registration Number + 4-digit PIN
- First login: Forced password change
- Student can:
  - Update their profile photo (Cloudinary upload)
  - Edit their bio, goals, skills, research interests
  - Upload photos to Memory Archive (goes to admin for approval)
  - Submit a "Then vs Now" freshman photo

### FEATURE 9: Admin Panel
- Separate admin login (email + password)
- Dashboard: Pending approvals queue
- Actions: Approve / Reject Thoughts, Guestbook entries, uploaded photos
- Create and manage Memory Collections
- Add/edit student profiles
- View all content

### FEATURE 10: Future Alumni Tracker (Data layer only in V1)
- Database is structured to support "Where Are They Now?" feature
- In V1: Student profiles show "Future Goal" text field
- In V2 (2027+): Activated timeline — students log in, add Masters/PhD/Industry status updates
- V2 UI: Global Footprint map showing where the batch has dispersed worldwide

---

## 1.6 User Roles

| Role | Access |
|------|--------|
| Public Visitor | View all approved content, Submit Guestbook message |
| Student (logged in) | Update own profile + photo, Upload to archive (pending approval), Submit Thoughts |
| Admin | Full CRUD, Approve/Reject all submissions, Manage collections |

---

## 1.7 User Stories

**As a student visiting the site:**
- I want to see all 36 classmates' profiles in a beautiful grid so I can click and read about each person
- I want to see our shared memories organized by year/event so I can relive the journey
- I want to leave a thought for a classmate and choose to be anonymous or named
- I want to log in and update my own profile photo and bio

**As an admin:**
- I want to approve/reject all submitted content before it goes live
- I want to create Memory Collections and upload batch photos with captions
- I want to manage all student profiles

**As a public visitor (teacher/junior):**
- I want to browse the batch's profiles and memories
- I want to leave a Guestbook message for the graduating batch

---

## 1.8 Success Metrics (Personal, Not Analytics-Heavy)

- All 36 student profiles are complete with photo, bio, and future goals before launch
- At least 10 Memory Collections are live at launch
- Thoughts Wall has at least 50 approved entries
- Guestbook has messages from at least 5 teachers/juniors
- Site loads under 2 seconds on mobile
- Site is still functional and beautiful in 2030

---

## 1.9 MVP Scope (V1 — Launch Ready)

**IN:** Hero, Meet The Class, All 36 Profiles, Then vs Now Slider, Memory Collections (Admin-managed), Thoughts Wall (with approval), Guestbook (with approval), Class Stats Section, Simple Student Login (photo + content update), Admin Panel, Gallery with Lightbox

**OUT OF V1:**
- Global Footprint Map
- Alumni Status Timeline
- Multi-factor authentication
- Complex role permissions
- Comments on individual photos
- Notifications system
- Mobile app

---
---

# DOCUMENT 2: TECHNICAL REQUIREMENTS DOCUMENT (TRD)

---

## 2.1 Frontend Stack

**Framework:** Next.js 14 (App Router)
**Why:** File-based routing makes `/batch/[slug]` profile pages trivial. Server Components reduce client JS. API Routes handle backend logic without a separate server. Industry standard in 2026.

**Styling:** Tailwind CSS + custom CSS variables for the design system
**Animation:** Framer Motion (page transitions, hover effects, particle animation, counter animations)
**Particle/Constellation Background:** tsParticles or custom Canvas API implementation
**Image Comparison Slider:** react-compare-image or custom implementation with Framer Motion
**Masonry Layout:** Masonic (React) or CSS Grid with `grid-auto-rows` trick
**Lightbox:** yet-another-react-lightbox
**Font Loading:** Next.js built-in `next/font` (Google Fonts: Playfair Display + Inter)

---

## 2.2 Backend Stack

**Runtime:** Node.js via Next.js API Routes (all in same repo)
**Alternative for Antigravity:** If using Antigravity as backend, Next.js frontend calls Antigravity REST APIs. Antigravity handles all database logic, auth, and file management.
**Auth Library:** NextAuth.js v5 (Credentials Provider for student login, separate admin credentials)
**Password Hashing:** bcryptjs (rounds: 12)
**Validation:** Zod (schema validation on all API inputs)
**Rate Limiting:** Upstash Redis (free tier) for rate limiting form submissions

---

## 2.3 Database

**Database:** PostgreSQL (hosted on Neon.tech — free tier, serverless, perfect for Next.js)
**ORM:** Prisma 5.x
**Why PostgreSQL:** Relational data (students → alumni status → memories → thoughts) requires proper foreign keys. Future alumni tracking needs JOIN queries. MongoDB would make this harder later.

---

## 2.4 File Storage

**Service:** Cloudinary (free tier: 25GB storage, 25GB bandwidth/month)
**What gets stored:** All student profile photos, Memory Collection images, Then vs Now photos
**Image Transformations Used:**
- Auto-format and auto-quality (saves bandwidth)
- Warm tone filter applied via Cloudinary URL params (for visual consistency in Meet The Class grid)
- Thumbnail generation for card views (400×400, face-crop)
- Full resolution for lightbox/profile views
**Upload Flow:** Client → API Route → Cloudinary SDK → save URL to database

---

## 2.5 Authentication Architecture

**Student Auth:**
- Provider: NextAuth Credentials
- Login: Registration Number + 4-digit PIN
- First login: PIN is their registration number's last 4 digits → forced change on first login
- Session: JWT stored in httpOnly cookie, 30-day expiry
- Password stored: bcrypt hash of PIN in Student table

**Admin Auth:**
- Separate email + strong password
- Admin flag on User table OR separate AdminUser table
- Session: Same NextAuth, role checked on every protected route

**Route Protection:**
- `/admin/*` → Server-side redirect if not admin
- `/profile/edit` → Server-side redirect if not logged in
- All other routes → Public

---

## 2.6 APIs Needed

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/auth/[...nextauth]` | GET/POST | NextAuth handler |
| `/api/students` | GET | Fetch all student cards |
| `/api/students/[slug]` | GET | Fetch single profile |
| `/api/students/[slug]` | PATCH | Update own profile (auth required) |
| `/api/upload/profile-photo` | POST | Upload profile photo (auth required) |
| `/api/upload/memory-photo` | POST | Student uploads memory (auth → pending) |
| `/api/collections` | GET | Fetch all memory collections |
| `/api/collections/[id]` | GET | Fetch collection with photos |
| `/api/thoughts` | GET | Fetch approved thoughts |
| `/api/thoughts` | POST | Submit thought (rate limited) |
| `/api/guestbook` | GET | Fetch approved guestbook entries |
| `/api/guestbook` | POST | Submit guestbook entry (rate limited) |
| `/api/admin/pending` | GET | All pending approvals (admin only) |
| `/api/admin/approve/[id]` | POST | Approve content (admin only) |
| `/api/admin/reject/[id]` | POST | Reject content (admin only) |
| `/api/admin/collections` | POST | Create collection (admin only) |

---

## 2.7 Security Requirements

- bcrypt hashing for all passwords (rounds: 12)
- httpOnly cookies for session storage (no localStorage)
- Zod input validation on every API endpoint
- File type validation: Only JPEG/PNG/WebP under 5MB
- Rate limiting on Thoughts + Guestbook POST endpoints (5 requests/hour/IP)
- Admin routes protected by middleware on every request
- No sensitive data in client-side bundles

---

## 2.8 Performance Requirements

- Lighthouse score: 90+ on all metrics
- All student photos served via Cloudinary CDN (no self-hosting images)
- Next.js Image component for automatic lazy loading and WebP conversion
- Static generation (SSG) for all public pages — rebuild triggered on content update
- Target: Under 2 seconds First Contentful Paint on mobile 4G

---

## 2.9 Deployment

**Frontend + API:** Vercel (free tier, perfect for Next.js, auto-deploys from GitHub)
**Database:** Neon.tech PostgreSQL (free tier, serverless)
**Image CDN:** Cloudinary (free tier)
**Domain:** Custom domain (optional, recommended: batch2026.com or bioinformatics26.vercel.app)
**Environment Variables:** Vercel dashboard (DATABASE_URL, CLOUDINARY_*, NEXTAUTH_SECRET)

---
---

# DOCUMENT 3: APP FLOW DOCUMENT

---

## 3.1 Site Structure Map

```
THE ARCHIVE 2026
│
├── / (Homepage)
│   ├── Hero Section (Particle Animation + Tagline)
│   ├── Class Stats Bar ("36 Minds. 1,460 Days.")
│   ├── Meet The Class Section (36 cards preview)
│   ├── Memory Collections Preview (3 featured collections)
│   ├── Thoughts Wall Preview (Latest 6 thoughts)
│   └── Footer (Guestbook link, Batch info)
│
├── /class (Full Meet The Class Page)
│   └── All 36 student cards, full grid
│
├── /batch/[student-slug] (Individual Profile)
│   ├── Hero: Large photo + name + reg number
│   ├── Then vs Now Slider (Freshman ↔ Graduation)
│   ├── Bio + Research Interests + Skills
│   ├── Future Goals
│   ├── Favorite University Memory Quote
│   ├── Social Links
│   └── Thoughts about this student (filtered)
│
├── /memories (Memory Collections Index)
│   ├── Category filters (1st Year, 2nd Year, etc.)
│   └── Collection cards (title, photo count, year)
│
├── /memories/[collection-id] (Single Collection)
│   ├── Collection title + description
│   ├── Masonry photo grid with captions
│   └── Fullscreen lightbox on click
│
├── /thoughts (Full Thoughts Wall)
│   ├── Filter by student name
│   └── All approved thought cards
│
├── /guestbook (Guestbook Page)
│   ├── All approved guestbook entries
│   └── Submit Guestbook form (Name, Role, Message)
│
├── /login (Student Login)
│   ├── Reg Number input
│   └── 4-digit PIN input
│
├── /profile/edit (Student — auth required)
│   ├── Update profile photo
│   ├── Edit bio, goals, skills
│   ├── Upload Then vs Now freshman photo
│   └── Submit memory photos (to admin queue)
│
└── /admin (Admin Panel — admin auth required)
    ├── Dashboard (pending count badges)
    ├── Pending Thoughts queue
    ├── Pending Guestbook queue
    ├── Pending Memory Photos queue
    ├── Create Memory Collection
    ├── Manage Collections (add/remove photos)
    └── Manage Student Profiles
```

---

## 3.2 Page-by-Page User Flow

### Flow A: First-Time Visitor (Public)

1. Lands on `/` — Hero animation plays, tagline animates in
2. Scrolls down — Class Stats counter animates
3. Sees "Meet The Class" preview — 6-8 cards visible
4. Clicks "View All" → navigates to `/class`
5. Browses all 36 cards, hovers to see aura glow + color shift
6. Clicks a student card → navigates to `/batch/ali-hassan`
7. Sees profile, drags "Then vs Now" slider
8. Scrolls to Thoughts section, reads approved messages
9. Clicks back, explores `/memories`
10. Clicks a collection → sees masonry grid → clicks a photo → fullscreen lightbox
11. Navigates to `/guestbook` → fills form → sees "Your message is under review" confirmation

### Flow B: Student First Login

1. Navigates to `/login`
2. Enters Registration Number: `2022-BSBI-01`
3. Enters default PIN: last 4 digits of reg number (e.g., `2201`)
4. System detects: `firstLogin: true` → redirects to `/profile/setup`
5. Forced to set new 4-digit PIN (cannot reuse default)
6. Then redirected to `/profile/edit`
7. Uploads profile photo → Cloudinary processes → thumbnail + filtered version generated
8. Fills in bio, skills, research interests, future goals
9. Optionally uploads freshman photo for "Then vs Now" slider
10. Saves → all data live immediately on their profile page (photos go to admin for check if inappropriate, but bio changes are immediate)
11. Student can return anytime at `/profile/edit` to update

### Flow C: Student Submitting Memory Photos

1. Student logged in at `/profile/edit`
2. Clicks "Submit Photos to Archive" section
3. Selects up to 10 photos, adds a caption for each
4. Selects a collection or suggests a new collection name
5. Clicks "Submit for Review"
6. Confirmation: "Photos submitted! Admin will review within 24 hours."
7. Admin sees them in `/admin` pending queue
8. Admin approves → photos appear in the relevant Memory Collection

### Flow D: Thoughts Wall Submission

1. Visitor on `/thoughts` page
2. Clicks "Leave a Thought" button
3. Modal opens: Select student name, write message, toggle Anonymous/Named
4. Submits → rate limit checked → goes to pending queue
5. Success message: "Your thought has been submitted for review."
6. Admin approves → appears on Thoughts Wall and on that student's profile page

### Flow E: Admin Workflow

1. Admin navigates to `/admin`
2. Sees dashboard: "3 Thoughts Pending | 1 Guestbook Entry | 7 Photos"
3. Clicks "Thoughts Pending" → sees each submission with Approve/Reject buttons
4. Approve: goes live immediately
5. Reject: optional reason, submitter not notified (V1 simplicity)
6. Creates a new Memory Collection: Name, description, year/category tag
7. Uploads batch photos to the collection directly

---

## 3.3 Navigation Structure

**Top Nav (always visible):**
- Logo: "Archive 2026" (top left)
- Links: Meet The Class | Memories | Thoughts | Guestbook
- Right: Login button (or "Edit Profile" if logged in)

**Mobile Nav:**
- Hamburger → full-screen overlay menu
- Same links, large typography, elegant slide-in animation

**Footer:**
- "BS Bioinformatics · Batch 2022–2026 · COMSATS University / [University Name]"
- Quick links
- "Made with love by the batch"

---

## 3.4 Empty States

- No thoughts yet for a student: "Be the first to leave a thought for [Name]" + submit button
- Memory collection empty: "Photos coming soon" with a soft placeholder
- Guestbook empty: "Leave the first message for this batch" prompt

---

## 3.5 Error States

- Invalid login: "Incorrect registration number or PIN. Please try again."
- Rate limit hit: "You've submitted too many messages. Please try again in an hour."
- Upload too large: "Photo must be under 5MB. Please compress and retry."
- Wrong file type: "Only JPEG and PNG files are accepted."
- Page not found (404): Custom elegant 404 page: "This memory doesn't exist... yet."

---
---

# DOCUMENT 4: UI/UX DESIGN BRIEF

---

## 4.1 Design Philosophy

This website should feel like an Apple product married a Taylor Swift Eras Tour program booklet.

The visual language must communicate:
- **Premium:** Every element feels intentional and expensive
- **Nostalgic:** Warm, slightly editorial — like flipping through a beautifully photographed magazine years later
- **Alive:** Subtle animations make it feel breathing, not static
- **Timeless:** Must look as good in 2034 as in 2026

What it must NOT feel like:
- A college assignment / template website
- A biology textbook (no literal DNA helixes as main design elements)
- A social media clone
- A corporate site

---

## 4.2 Color Palette

### Primary Theme: "Midnight Stardust"
(Dark mode first, inspired by Taylor Swift's Midnights era + 2026 editorial Pinterest aesthetics)

```
Background Deep:      #0A0A0F  (Deep Velvet Night — nearly black, slight blue undertone)
Background Mid:       #12121A  (Card backgrounds, nav)
Background Surface:   #1A1A2A  (Elevated surfaces, modals)

Text Primary:         #F0EDE8  (Warm White — not harsh pure white)
Text Secondary:       #8A8A9A  (Muted lavender-grey)
Text Muted:           #4A4A5A  (Placeholder text)

Accent Gold:          #C9A96E  (Champagne gold — primary accent)
Accent Lavender:      #9B8EC4  (Soft purple — secondary accent, Swiftie nod)
Accent Sage:          #7A9E7E  (Muted sage green — tertiary)
Accent Blush:         #C4849B  (Soft rose — for warm moments)

Glow Gold:            rgba(201, 169, 110, 0.15)  (Card hover aura)
Glow Lavender:        rgba(155, 142, 196, 0.12)  (Thoughts Wall aura)
Glow Sage:            rgba(122, 158, 126, 0.10)  (Memory collection aura)

Border Subtle:        rgba(240, 237, 232, 0.08)  (Card borders)
Border Accent:        rgba(201, 169, 110, 0.25)  (Highlighted borders)
```

### Light Mode Option (for those who prefer it — optional toggle)
```
Background:    #FBFBFD  (Off-White Linen)
Surface:       #FFFFFF
Text:          #0A0A14
Accent:        #8B6B35  (Darker gold for contrast)
```

---

## 4.3 Typography

### Heading Font: Cormorant Garamond
- Use for: Page titles, section headings, student names on profile pages, collection titles
- Weights: 300 (Light), 400 (Regular), 600 (SemiBold), 700 (Bold)
- This font feels literary, editorial, and timeless — like a premium print magazine
- Alternative: Playfair Display

### Display Font: Clash Display (or Archivo Black)
- Use for: Hero tagline text, Class Stats numbers ("36", "1,460")
- Bold, geometric, modern — contrasts beautifully with Cormorant Garamond

### Body Font: Inter
- Use for: All body text, bios, descriptions, nav links, buttons, form labels
- Weights: 300, 400, 500, 600
- Crystal clear readability at all sizes

### Monospace: JetBrains Mono
- Use sparingly for: Registration numbers, stat labels, technical metadata
- Gives a subtle "data/science" nod without being on-the-nose

### Type Scale:
```
Display:     72–96px  Clash Display Bold      Hero numbers/stats
H1:          56–64px  Cormorant Garamond 700  Page titles
H2:          40–48px  Cormorant Garamond 600  Section headings
H3:          28–32px  Cormorant Garamond 400  Card titles, collection names
H4:          20–24px  Inter 600               Subsection headings
Body Large:  18px     Inter 400               Profile bios
Body:        16px     Inter 400               General text
Body Small:  14px     Inter 400               Captions, metadata
Micro:       12px     JetBrains Mono 400      Reg numbers, timestamps
```

---

## 4.4 Component Design Specifications

### Student Card (Meet The Class Grid)
- Size: Varies in editorial grid (some cards taller, some standard) — not perfect uniform grid
- Photo: Circle or soft rounded rectangle (r: 16px), slight warm overlay filter (#C9A96E at 8% opacity)
- Background: Semi-transparent dark surface with glassmorphism
- Border: 1px solid rgba(240, 237, 232, 0.08)
- Hover state:
  - Card lifts (translateY: -8px, smooth 300ms)
  - Aura glow appears behind card (gold radial gradient)
  - Photo filter fades from monochrome to full color
  - Border accent color appears (gold)
  - Name text shifts slightly warmer in color
- Name: Cormorant Garamond, 22px, warm white
- One-liner: Inter, 14px, text-secondary

### Student Profile Page
- **Layout:** Left 40% fixed / Right 60% scrollable on desktop; stacked on mobile
- **Left panel:** Large portrait (full bleed, 400px wide, object-cover), name, reg number (monospace), social icons (minimal, line icons)
- **Then vs Now Slider:** Below portrait or integrated as a hover/click reveal
  - Clean vertical divider line with a draggable circular handle
  - Freshman photo on left, Graduation photo on right
  - Label: "2022" on left, "2026" on right
- **Right panel sections (each fades in on scroll):**
  - Biography block (italic Cormorant Garamond for short quote, Inter for bio)
  - Skills tags (pill design, border-only, gold text on transparent)
  - Research Interests (similar pill tags, lavender accent)
  - Future Goals (highlighted in a subtle warm card)
  - "Favorite Memory" (decorative quote block with large quotation mark icon)
  - Thoughts about this student (compact thought cards)

### Memory Collection Card
- Dimensions: Fixed height (~280px), full-width within grid column
- Hero image: Top portion, with gradient overlay at bottom
- Title: Cormorant Garamond, 24px, white, at bottom of card
- Metadata: "14 Photos · 2022" in monospace, muted text
- Hover: Gentle scale (1.02), brighter gradient, sage green aura glow

### Thoughts Wall Card
- Asymmetric masonry layout — cards NOT uniform height
- Background: Dark surface with very subtle blurred background
- Quote mark: Large decorative Cormorant Garamond quotation mark in gold
- Message body: Inter 16px, warm white
- From line: "— [Name] / — Anonymous" in italic, muted text
- Addressed to: Soft pill tag "[To: Ali Hassan]"
- Hover: Lavender aura glow

### Guestbook Entry Card
- Clean horizontal card design
- Left: Initial avatar circle (first letter, colored by role — Teacher=Gold, Junior=Sage, etc.)
- Role badge: Small pill tag "Teacher" / "Junior"
- Message and attribution
- Timestamp in micro monospace text

### Navigation Bar
- Background: Fully transparent on hero, becomes `rgba(10, 10, 15, 0.85)` with `backdrop-filter: blur(20px)` on scroll
- Height: 64px
- Logo: "Archive 2026" — Cormorant Garamond 600, 20px, warm white
- Nav links: Inter 500, 14px, letter-spacing: 0.08em, uppercase
- Active state: Gold underline (2px, slides from left on hover)

---

## 4.5 Animation Principles

**Guiding Rule:** Every animation must feel like it's breathing, not performing. No gratuitous spinning. No sudden jumps.

- **Particle Background:** 40–60 small dots connected by faint lines as they drift. Dots react subtly to mouse movement (attraction, within 80px radius). Colors: warm white at 30% opacity, gold at 15% opacity.
- **Page Transitions:** Framer Motion page fade (opacity 0→1, translateY 20px→0px, 400ms ease-out)
- **Scroll Animations:** Elements fade in + slide up as they enter viewport. Stagger delay 80ms between items in a grid.
- **Counter Animations:** Class stats numbers count up from 0 when section enters viewport (duration 1.5s, ease-out)
- **Card Hovers:** 300ms ease transitions only. No spring physics on simple hovers.
- **Then vs Now Slider:** Smooth drag with real-time clip-path update. Handle snaps slightly to center when released.
- **Lightbox:** Background blurs and darkens, image zooms in from card position (shared element transition)

---

## 4.6 Layout Grid

- **Desktop:** 12-column grid, 1200px max container, 24px gutters
- **Tablet:** 8-column grid, 16px gutters
- **Mobile:** 4-column grid (effectively full-width cards), 16px gutters

### Meet The Class Grid (Desktop):
- Row 1: [Large card - spans 4] [Standard card - 2] [Standard card - 2] [Standard card - 2] [Large card - 2]
- This asymmetry creates editorial feel. Cards vary in height by 20–40% randomized range.

### Memory Collections (Desktop):
- 3 columns, masonry (not uniform row height)
- First collection card always full-width (featured/hero treatment)

### Thoughts Wall:
- Pinterest masonry: 3 columns on desktop, 2 on tablet, 1 on mobile
- Cards stack by JS-calculated position for true masonry

---

## 4.7 Glassmorphism Rules

Use glassmorphism selectively — only on elements that float over the particle background.
- `background: rgba(18, 18, 26, 0.6)`
- `backdrop-filter: blur(20px) saturate(180%)`
- `-webkit-backdrop-filter: blur(20px) saturate(180%)`
- `border: 1px solid rgba(240, 237, 232, 0.10)`
- `box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.06)`

Do NOT apply glassmorphism to regular content cards in the main body — only to overlaid elements.

---

## 4.8 Mobile Design Principles

- All touch targets minimum 44×44px
- Card grid: 2 columns → 1 column on small screens (375px)
- Navigation: Full-screen overlay menu (not sidebar — better for mobile UX)
- Then vs Now slider: Large touch handle (48px diameter), works with touch events
- Profile page: Single column, photo at top (not split layout)
- Particle animation: Reduced particle count on mobile (20 particles) for performance

---

## 4.9 Visual References & Inspiration

- **Typography feel:** Financial Times Weekend magazine, Kinfolk magazine
- **Card design:** Linear.app, Vercel dashboard dark mode
- **Color palette:** Taylor Swift "Midnights" album visual language + Apple "Shot on iPhone" campaign
- **Particle background:** Apple Intelligence visual language (subtle, abstract neural connections)
- **Gallery layout:** Pinterest masonry, Are.na collections
- **Profile pages:** Stripe.com team pages, Notion profile
- **Interactions:** Framer.com homepage, Raycast.com

---
---

# DOCUMENT 5: BACKEND SCHEMA DOCUMENT

---

## 5.1 Complete Database Schema (PostgreSQL / Prisma)

---

### TABLE: Student
The core immutable record for each batch member.

```
id              String    @id @default(cuid())
regNumber       String    @unique          // "2022-BSBI-01"
slug            String    @unique          // "ali-hassan" (URL-safe)
name            String                     // Full name
email           String?   @unique          // Optional
passwordHash    String                     // bcrypt hash of 4-digit PIN
firstLogin      Boolean   @default(true)   // Force PIN change flag

// Profile Content
profilePhotoUrl String?                    // Cloudinary URL (main/graduation)
freshmanPhotoUrl String?                   // Cloudinary URL (Then vs Now - left)
bio             String?   @db.Text         // Full biography
shortBio        String?   @db.VarChar(160) // One-liner for card
skills          String[]                   // Array of skill strings
researchInterests String[]                 // Array of interest strings
futureGoals     String?   @db.Text         // What they want to do after graduation
favoriteMemory  String?   @db.Text         // Favorite university memory quote

// Social Links
linkedinUrl     String?
githubUrl       String?
twitterUrl      String?
researchGateUrl String?
personalWebUrl  String?

// Metadata
graduationYear  Int       @default(2026)
isPublished     Boolean   @default(false)  // Admin toggles when profile is ready
createdAt       DateTime  @default(now())
updatedAt       DateTime  @updatedAt

// Relations
thoughts        Thought[]                  // Thoughts addressed to this student
alumniStatuses  AlumniStatus[]             // Future alumni timeline
```

---

### TABLE: AlumniStatus
**The future-proof secret.** One student → many status updates over the years.

```
id              String    @id @default(cuid())
studentId       String                     // FK → Student.id
type            AlumniType                 // Enum (see below)
title           String                     // "Research Scientist" / "PhD Candidate"
institution     String                     // "NIH" / "Heidelberg University"
department      String?                    // "Computational Biology Dept"
location        String?                    // "Germany" / "Remote"
startDate       DateTime
endDate         DateTime?                  // NULL if current position
isCurrent       Boolean   @default(false)
description     String?   @db.Text         // Optional details
isVerified      Boolean   @default(false)  // Admin verifies before showing on map
createdAt       DateTime  @default(now())
updatedAt       DateTime  @updatedAt

// Enum: AlumniType
enum AlumniType {
  MASTERS
  PHD
  POSTDOC
  RESEARCH_LAB
  INDUSTRY
  ENTREPRENEURSHIP
  TEACHING
  GAP_YEAR
  OTHER
}
```

---

### TABLE: MemoryCollection
A named, curated album of photos (like "Orientation Day 2022").

```
id              String    @id @default(cuid())
title           String                     // "Orientation Day"
slug            String    @unique          // "orientation-day-2022"
description     String?   @db.Text         // 2-3 line story context
coverPhotoUrl   String?                    // Cloudinary URL for collection thumbnail
year            Int?                       // 2022, 2023, etc.
category        CollectionCategory         // Enum
photoCount      Int       @default(0)      // Denormalized for performance
isPublished     Boolean   @default(false)
displayOrder    Int       @default(0)      // Admin-controlled order
createdAt       DateTime  @default(now())
updatedAt       DateTime  @updatedAt

// Relations
photos          MemoryPhoto[]

// Enum: CollectionCategory
enum CollectionCategory {
  FIRST_YEAR
  SECOND_YEAR
  THIRD_YEAR
  FOURTH_YEAR
  GROUP_PHOTOS
  TRIPS
  LABS
  EVENTS
  GRADUATION
  MISC
}
```

---

### TABLE: MemoryPhoto
Individual photos inside a Memory Collection.

```
id              String    @id @default(cuid())
collectionId    String                     // FK → MemoryCollection.id
cloudinaryId    String                     // Cloudinary public_id
imageUrl        String                     // Full URL
thumbnailUrl    String                     // 400px thumbnail URL
caption         String?                    // Photo caption/story
width           Int?                       // Original width (for masonry layout)
height          Int?                       // Original height (for masonry layout)
takenAt         DateTime?                  // When the photo was taken (optional)
submittedBy     String?                    // FK → Student.id (if student submitted)
status          ContentStatus @default(PENDING)
displayOrder    Int       @default(0)
createdAt       DateTime  @default(now())

// ContentStatus Enum (shared)
enum ContentStatus {
  PENDING      // Awaiting admin review
  APPROVED     // Live on site
  REJECTED     // Not shown
}
```

---

### TABLE: Thought
Messages left on the Thoughts Wall, addressed to a specific student.

```
id              String    @id @default(cuid())
recipientId     String                     // FK → Student.id
message         String    @db.Text
isAnonymous     Boolean   @default(false)
authorName      String?                    // NULL if anonymous
authorRegNumber String?                    // FK → Student.id (if logged-in student)
status          ContentStatus @default(PENDING)
ipHash          String?                    // Hashed IP for rate limiting (not stored raw)
submittedAt     DateTime  @default(now())
approvedAt      DateTime?
adminNote       String?                    // Optional rejection reason
```

---

### TABLE: GuestbookEntry
Messages from outsiders (teachers, juniors, family).

```
id              String    @id @default(cuid())
authorName      String
authorRole      GuestRole                  // Enum
authorEmail     String?                    // Optional, not shown publicly
message         String    @db.Text
status          ContentStatus @default(PENDING)
ipHash          String?                    // For rate limiting
submittedAt     DateTime  @default(now())
approvedAt      DateTime?

// Enum: GuestRole
enum GuestRole {
  TEACHER
  JUNIOR
  FAMILY
  FRIEND
  OTHER
}
```

---

### TABLE: Admin
Separate admin user (not a Student).

```
id              String    @id @default(cuid())
email           String    @unique
passwordHash    String                     // bcrypt hash
name            String
createdAt       DateTime  @default(now())
lastLoginAt     DateTime?
```

---

### TABLE: UploadQueue
Tracks student-submitted photos before admin approval.

```
id              String    @id @default(cuid())
studentId       String                     // FK → Student.id
cloudinaryId    String
imageUrl        String
thumbnailUrl    String
suggestedCollection String?               // Collection name student suggested
caption         String?
status          ContentStatus @default(PENDING)
assignedCollectionId String?              // FK → MemoryCollection.id (set by admin)
submittedAt     DateTime  @default(now())
reviewedAt      DateTime?
```

---

## 5.2 Key Relationships Summary

```
Student (1) ────── (many) AlumniStatus    // One student, many career updates
Student (1) ────── (many) Thought         // One student receives many thoughts
Student (1) ────── (many) UploadQueue     // One student submits many photos
MemoryCollection (1) ── (many) MemoryPhoto // One collection has many photos
```

---

## 5.3 Indexes for Performance

```
// Fast profile page load
@@index([slug])       on Student
@@index([regNumber])  on Student

// Fast collection page load
@@index([collectionId, displayOrder])  on MemoryPhoto
@@index([status])     on MemoryPhoto

// Fast Thoughts Wall (filter by recipient)
@@index([recipientId, status])  on Thought

// Fast admin pending queue
@@index([status, submittedAt])  on Thought
@@index([status, submittedAt])  on GuestbookEntry
@@index([status, submittedAt])  on UploadQueue

// Future alumni map
@@index([studentId, isCurrent])  on AlumniStatus
@@index([type, isVerified])      on AlumniStatus
```

---

## 5.4 Data Seeding Strategy

Before launch, admin seeds:
1. All 36 student records (id, name, regNumber, slug) with `isPublished: false`
2. Default passwords set (last 4 of reg number, `firstLogin: true`)
3. Students log in, complete profiles → admin sets `isPublished: true` when ready
4. All Memory Collections created by admin
5. Thoughts Wall pre-seeded with batch-written thoughts (admin enters directly)

---
---

# DOCUMENT 6: IMPLEMENTATION PLAN

---

## Phase 0: Setup (Day 1–2)

**Goal:** Project running locally with database connected.

### Deliverables:
- [ ] GitHub repository created
- [ ] Next.js 14 project initialized with TypeScript
- [ ] Tailwind CSS configured with custom design system (CSS variables from color palette)
- [ ] Font setup: Cormorant Garamond, Clash Display, Inter, JetBrains Mono via `next/font`
- [ ] Neon.tech PostgreSQL database created
- [ ] Prisma initialized, schema written (all tables from Document 5)
- [ ] `npx prisma migrate dev` run — database tables created
- [ ] Cloudinary account created, SDK installed
- [ ] Vercel project linked to GitHub (auto-deploy from main branch)
- [ ] All environment variables set in Vercel dashboard
- [ ] Seed script written to create 36 student placeholder records

---

## Phase 1: Design System (Day 3–4)

**Goal:** All reusable UI components built before any page.

### Deliverables:
- [ ] `tailwind.config.js` extended with full color palette, font family, and custom spacing
- [ ] Global CSS: CSS custom properties for all design tokens
- [ ] Component: `<Button>` (primary gold, secondary outline, ghost variants)
- [ ] Component: `<Card>` (glassmorphism variant, surface variant)
- [ ] Component: `<Badge>` / `<Tag>` (skill tags, role badges)
- [ ] Component: `<Avatar>` (profile photo with consistent warm filter overlay)
- [ ] Component: `<Navbar>` (transparent → blur on scroll, mobile hamburger)
- [ ] Component: `<Footer>`
- [ ] Component: `<ParticleBackground>` (tsParticles, 50 particles, gold + white)
- [ ] Page transitions wrapper (Framer Motion AnimatePresence)
- [ ] Scroll-triggered fade-in animation utility hook

---

## Phase 2: Homepage (Day 5–6)

**Goal:** Full homepage complete with all sections.

### Deliverables:
- [ ] Hero section with ParticleBackground, tagline text reveal animation
- [ ] Class Stats section with animated counters
- [ ] "Meet The Class" preview (6 cards, "View All" CTA → `/class`)
- [ ] Memory Collections preview (3 featured collections as placeholders)
- [ ] Thoughts Wall preview (latest 6 thoughts teaser)
- [ ] Footer
- [ ] Mobile responsive (all sections)

---

## Phase 3: Student Profiles (Day 7–9)

**Goal:** All profile-related pages complete.

### Deliverables:
- [ ] `/class` page: Full 36-card asymmetric editorial grid
- [ ] Student card component with hover glow + photo color-shift effect
- [ ] `/batch/[slug]` dynamic route: Profile page layout (split desktop, stacked mobile)
- [ ] "Then vs Now" image comparison slider component
- [ ] All profile sections: Bio, Skills, Research Interests, Future Goals, Favorite Memory
- [ ] Thoughts section at bottom of profile (filtered, approved only)
- [ ] Social links component
- [ ] API: `GET /api/students` and `GET /api/students/[slug]`
- [ ] Static generation: `generateStaticParams` for all 36 slugs

---

## Phase 4: Memory Collections (Day 10–12)

**Goal:** Full archive/gallery system.

### Deliverables:
- [ ] `/memories` page: Collections index with category filter tabs
- [ ] Collection index card component (cover photo, title, count, year)
- [ ] `/memories/[id]` page: Individual collection masonry grid
- [ ] Masonry layout implementation (CSS columns or Masonic library)
- [ ] Photo card with caption overlay
- [ ] Lightbox component (fullscreen, navigation arrows, close on outside click)
- [ ] API: `GET /api/collections` and `GET /api/collections/[id]`
- [ ] Admin upload flow for collection photos (Cloudinary SDK)

---

## Phase 5: Thoughts Wall & Guestbook (Day 13–15)

**Goal:** Community interaction features complete.

### Deliverables:
- [ ] `/thoughts` page: Full masonry thoughts grid
- [ ] Filter by student name (client-side)
- [ ] "Leave a Thought" modal: Student selector, message, anonymous toggle, submit
- [ ] Rate limiting on submission (Upstash Redis or simple IP check)
- [ ] Submission confirmation state
- [ ] `/guestbook` page: Entry cards + submission form
- [ ] API: `GET /api/thoughts`, `POST /api/thoughts`
- [ ] API: `GET /api/guestbook`, `POST /api/guestbook`
- [ ] Both endpoints write to DB with `status: PENDING`

---

## Phase 6: Authentication & Student Login (Day 16–18)

**Goal:** Students can log in and edit their profiles.

### Deliverables:
- [ ] NextAuth setup (Credentials provider)
- [ ] `/login` page: Reg number + PIN form, validation, error states
- [ ] First-login detection → redirect to PIN change screen
- [ ] PIN change flow with confirmation field
- [ ] `/profile/edit` page (auth-required): Photo upload, bio edit, skills management
- [ ] Cloudinary upload from client: File picker → API route → Cloudinary → save URL
- [ ] Student Then vs Now: Upload freshman photo separately
- [ ] Memory photo submission form: Select files, add captions, suggest collection
- [ ] API: `PATCH /api/students/[slug]` (auth-checked: can only edit own profile)
- [ ] API: `POST /api/upload/profile-photo`
- [ ] API: `POST /api/upload/memory-photo`

---

## Phase 7: Admin Panel (Day 19–21)

**Goal:** Admin can manage all content.

### Deliverables:
- [ ] Admin auth: Separate email/password, `isAdmin` session flag
- [ ] `/admin` dashboard: Pending counts, quick overview cards
- [ ] `/admin/thoughts` page: List of pending thoughts with Approve/Reject
- [ ] `/admin/guestbook` page: Same for guestbook
- [ ] `/admin/photos` page: Pending photo uploads, assign to collection, approve
- [ ] `/admin/collections` page: Create new collection, manage existing
- [ ] `/admin/students` page: View all students, edit any profile, toggle `isPublished`
- [ ] API: All `/api/admin/*` routes with admin session check middleware

---

## Phase 8: Polish & Optimization (Day 22–24)

**Goal:** Production-ready quality.

### Deliverables:
- [ ] All images using `next/image` with proper sizes
- [ ] Cloudinary responsive URLs (srcset with different widths)
- [ ] Loading skeletons for all async data
- [ ] All error states and empty states designed and implemented
- [ ] 404 custom page
- [ ] SEO: `<title>`, `<meta description>`, Open Graph image for each profile page
- [ ] Mobile testing: All features work on iOS Safari and Android Chrome
- [ ] Accessibility: All interactive elements keyboard navigable, sufficient color contrast
- [ ] Performance audit: Lighthouse > 90 on all pages
- [ ] Security audit: All API routes validated, admin routes protected

---

## Phase 9: Content & Launch (Day 25–30)

**Goal:** Real content loaded, site live.

### Deliverables:
- [ ] All 36 students onboarded (login, profile complete, photo uploaded)
- [ ] Then vs Now photos collected from all students who have freshman photos
- [ ] Minimum 10 Memory Collections created and populated with photos
- [ ] Thoughts Wall pre-populated with batch-written content
- [ ] Guestbook messaged by teachers/juniors shared in advance
- [ ] Custom domain connected (if available)
- [ ] Production database backed up
- [ ] Site announced to batch on WhatsApp/group

---

## Post-Launch Backlog (V2 — Future)

- [ ] Alumni Status update feature (student logs in, adds PhD/job update)
- [ ] Global Footprint Map (interactive world map, pins by AlumniStatus location)
- [ ] "Where Are They Now?" public page
- [ ] Email notifications when a thought is approved
- [ ] Batch reunion counter widget

---
---

# STITCH AI FRONTEND GENERATION GUIDE

## How to Use These Prompts with Google Stitch AI

**Strategy:** Do NOT give Stitch AI all 6 documents at once. Feed components one by one. Start with the design system, then build page by page. Always reference the color tokens and font system in every prompt.

---

## MASTER CONTEXT PROMPT (Paste this before every Stitch AI session)

```
MASTER CONTEXT — READ BEFORE GENERATING ANYTHING

You are building "The Archive 2026" — a premium dark-mode digital yearbook for a graduating batch of 36 bioinformatics students. This is NOT a typical university website. It is a high-end editorial web experience combining Apple's minimalism with Taylor Swift's Midnights color palette and Pinterest's masonry layout aesthetic.

DESIGN SYSTEM (ALWAYS FOLLOW):

Fonts:
- Headings: "Cormorant Garamond", serif (bold, elegant)
- Display/Numbers: "Clash Display", sans-serif (strong, geometric)
- Body: "Inter", sans-serif (clean, readable)
- Metadata: "JetBrains Mono", monospace (registration numbers, dates)

Colors (CSS variables to use):
--bg-deep: #0A0A0F
--bg-mid: #12121A
--bg-surface: #1A1A2A
--text-primary: #F0EDE8
--text-secondary: #8A8A9A
--text-muted: #4A4A5A
--accent-gold: #C9A96E
--accent-lavender: #9B8EC4
--accent-sage: #7A9E7E
--accent-blush: #C4849B
--border-subtle: rgba(240, 237, 232, 0.08)
--border-accent: rgba(201, 169, 110, 0.25)
--glow-gold: rgba(201, 169, 110, 0.15)

RULES:
1. Dark backgrounds (#0A0A0F base)
2. Warm white text, NEVER pure white (#FFFFFF) for body text
3. Gold accents for primary CTAs and highlights
4. Soft lavender for secondary accents
5. Use backdrop-filter: blur(20px) for glassmorphism elements
6. All transitions: 300ms ease-out
7. Cormorant Garamond for all headings
8. Inter for all body text
9. The design must look PREMIUM and EDITORIAL, not like a template
10. Mobile-first, responsive at 375px, 768px, 1200px breakpoints
```

---

## STITCH PROMPT 1: Hero Section

```
COMPONENT: Homepage Hero Section

Using the master context design system above, build a full-viewport hero section for "The Archive 2026" website.

BACKGROUND:
- Deep dark background: #0A0A0F
- Animated particle constellation effect: 50 small circular dots (rgba(240, 237, 232, 0.3) and rgba(201, 169, 110, 0.2)) slowly drifting, connected by very faint lines when within 100px of each other
- Particles react to mouse hover (gentle attraction within 80px)

CONTENT (centered, vertically middle of viewport):
- Small label above main text: "BS Bioinformatics · Batch 2022–2026" — Inter, 12px, letter-spacing: 0.15em, uppercase, gold color (#C9A96E)
- Main heading line 1: "36 Students." — Cormorant Garamond, 80px, light italic, warm white (#F0EDE8)
- Main heading line 2: "1 Journey." — same style, slight stagger delay on appearance
- Main heading line 3: "Countless Memories." — same style
- Sub text below: "A living archive of four years, forever." — Inter 400, 18px, text-secondary (#8A8A9A)
- CTA button: "Meet The Class" — pill-shaped, background: transparent, border: 1px solid #C9A96E, text: #C9A96E, on hover: background fills with #C9A96E, text becomes dark
- Secondary link: "Explore Memories ↓" — no border, just text in muted color

GLASSMORPHIC CARD floating in background (subtle, decorative):
- Behind and slightly offset from main text
- Glass effect: background rgba(18, 18, 26, 0.4), blur 30px, border: 1px solid rgba(240, 237, 232, 0.06)

ANIMATIONS:
- Text lines animate in with stagger: fade up from 20px below, 400ms each, 100ms between lines
- Particles run on canvas element, z-index behind all content

SCROLL INDICATOR:
- Bottom center: thin animated scroll indicator (line that pulses downward)

Deliver as a single responsive React/HTML component.
```

---

## STITCH PROMPT 2: Student Card Component

```
COMPONENT: Student Profile Card (used in "Meet The Class" grid)

Using the master context design system, build a single student card component with these exact specifications:

CARD BASE:
- Background: #12121A with 1px border rgba(240, 237, 232, 0.08)
- Border-radius: 20px
- Padding: 0 (photo fills top, content in padded section below)
- Overflow: hidden

PHOTO SECTION (top ~60% of card):
- Profile photo fills the entire top area (object-cover)
- On top of photo: very subtle warm gradient overlay (rgba(201, 169, 110, 0.08))
- This overlay intensifies slightly on hover (0.15 opacity)
- Photo by DEFAULT shows a slight desaturation filter (CSS: filter: saturate(0.7))
- On HOVER: filter transitions to saturate(1) — full color (300ms)

CONTENT SECTION (bottom ~40% of card):
- Padding: 20px
- Student name: Cormorant Garamond, 22px, #F0EDE8, font-weight: 600
- Short bio one-liner: Inter, 13px, #8A8A9A, 2-line clamp with ellipsis
- Small "View Profile →" text link: Inter, 12px, #C9A96E, appears on hover

HOVER STATE (entire card):
- translateY(-8px) — card lifts
- box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(201, 169, 110, 0.12)
- A soft gold radial glow aura behind the card (pseudo-element or box-shadow)
- Border changes to: rgba(201, 169, 110, 0.25)
- All transitions: 300ms ease-out

CARD SIZES:
Accept a `size` prop: "large" (spans 2 grid columns) or "standard" (1 column). Adjust photo height accordingly (large: 320px photo, standard: 220px photo).

PROPS:
- name: string
- shortBio: string
- photoUrl: string
- slug: string (used for href="/batch/[slug]")
- size: "large" | "standard"

Deliver as a reusable React component with Tailwind CSS classes where possible and inline styles for the non-Tailwind CSS effects.
```

---

## STITCH PROMPT 3: Meet The Class Full Grid Page

```
PAGE: /class — "Meet The Class"

Using the master context design system and the Student Card component, build the full "Meet The Class" page.

PAGE HEADER:
- Section label: "THE CLASS" — Inter, 11px, letter-spacing: 0.2em, uppercase, #C9A96E
- Main heading: "Thirty-Six." — Cormorant Garamond, 64px italic, #F0EDE8
- Sub heading: "Every story that made four years unforgettable." — Inter 18px, #8A8A9A
- Thin gold divider line below header

GRID LAYOUT (this is the editorial part — NOT a uniform grid):
Desktop (1200px): 
- Use CSS Grid: `grid-template-columns: repeat(12, 1fr)` with `grid-template-rows: auto`
- Row 1: [Card spans 5 cols, size large] [Card spans 3 cols, standard] [Card spans 4 cols, large]
- Row 2: [Card spans 3 cols] [Card spans 6 cols, large] [Card spans 3 cols]
- Row 3: [Card spans 4 cols] [Card spans 4 cols] [Card spans 4 cols]
- Continue this alternating rhythm for all 36 cards
- Gap: 20px

Tablet (768px): 3-column equal grid, all standard size
Mobile (375px): 2-column grid, all standard size

ENTRANCE ANIMATION:
- Cards animate in with stagger as user scrolls down
- Each card: opacity 0 → 1, translateY 30px → 0, 400ms ease-out
- Stagger: 60ms between cards

BACKGROUND:
- Page background: #0A0A0F
- Subtle grid or noise texture overlay at 3% opacity (optional, for depth)

NO filters, search bars, or department tabs. Just the clean grid of all 36 students.
```

---

## STITCH PROMPT 4: Individual Student Profile Page

```
PAGE: /batch/[student-slug] — Individual Student Profile

Using the master context design system, build the individual student profile page layout.

OVERALL LAYOUT (Desktop):
- Left column: 380px fixed (sticky, full viewport height)
- Right column: fills remaining width, scrollable
- Divider: 1px solid rgba(240, 237, 232, 0.06)

LEFT PANEL (sticky):
- Full-height, background: #12121A
- Profile photo: large rectangle, full width of panel, ~420px height, object-cover
- Warm photo overlay: rgba(201, 169, 110, 0.05) gradient from bottom
- Below photo:
  - Name: Cormorant Garamond, 32px, #F0EDE8, padding: 24px 24px 4px
  - Reg number: JetBrains Mono, 12px, #4A4A5A, e.g. "2022-BSBI-01"
  - Thin gold line: 40px wide, 1px, #C9A96E, margin: 12px 0
  - Social icons row: LinkedIn, GitHub, Twitter — minimal line icons, 20px, #8A8A9A, hover: #C9A96E

THEN VS NOW SLIDER (inside left panel, below social links):
- Label: "Then vs Now" — Inter, 11px uppercase, letter-spacing: 0.15em, gold
- Two photos: freshman (left) and graduation (right), shown as a split view
- Draggable vertical divider bar: thin gold line with circular handle (32px diameter, gold border, dark fill)
- "2022" label on left, "2026" on right — both in JetBrains Mono, 11px, muted
- Drag left: reveals more freshman photo; drag right: reveals more graduation photo
- clip-path technique for the reveal effect
- Works on both mouse drag and touch drag

RIGHT PANEL (scrollable content):
Section 1 — Bio:
- Section micro-label: "BIOGRAPHY" — uppercase, letterspacing, gold, 11px
- Large opening quote (2–3 sentence favorite memory excerpt): Cormorant Garamond italic, 22px, #F0EDE8, with decorative large " mark in gold
- Full biography: Inter, 17px, #8A8A9A, line-height: 1.8

Section 2 — Skills:
- Micro-label: "SKILLS"
- Pill tags: border 1px solid rgba(201, 169, 110, 0.3), background: rgba(201, 169, 110, 0.08), text: #C9A96E, Inter 13px, padding: 6px 14px, border-radius: 20px
- All skill tags inline, wrapping

Section 3 — Research Interests:
- Same as skills but lavender accent (#9B8EC4 / rgba(155, 142, 196, 0.x))

Section 4 — Future Goals:
- Slightly elevated card: background #1A1A2A, border: rgba(240, 237, 232, 0.06), border-radius: 16px, padding: 24px
- Micro-label: "FUTURE GOALS"
- Text: Inter 17px, #F0EDE8

Section 5 — Thoughts for this student:
- Micro-label: "THOUGHTS FROM THE CLASS"
- 2–3 most recent approved thoughts shown as compact cards
- Each thought card: background rgba(26, 26, 42, 0.6), glass border, the message text in Inter 15px, "— [name] / — Anonymous" in italic muted text
- "View all thoughts" link if more than 3

MOBILE LAYOUT:
- Remove sticky left panel
- Photo at top: full width, 50vw height
- All info stacked below
- Then vs Now slider: full width, between photo and bio
```

---

## STITCH PROMPT 5: Memory Collections Index Page

```
PAGE: /memories — Memory Collections Index

Using the master context, build the Memory Collections index page.

PAGE HEADER:
- Micro label: "THE ARCHIVE"
- Main heading: "Four Years." — Cormorant Garamond, 64px
- Sub: "Every moment worth keeping." — Inter, 18px, muted
- Category filter pills below header:
  - All | 1st Year | 2nd Year | 3rd Year | 4th Year | Trips | Labs | Events | Graduation
  - Active state: gold background, dark text
  - Inactive: border only
  - Filter is client-side (JS show/hide by category attribute)

FEATURED COLLECTION (first item, full width):
- Large hero card: full width, ~400px height
- Background: cover image with dark gradient overlay
- Large title: Cormorant Garamond, 48px, white
- Subtitle: "35 Photos · 2026"
- Hover: subtle scale (1.01) and brighter gradient

COLLECTIONS GRID (below featured):
- 3-column masonry layout on desktop, 2 on tablet, 1 on mobile
- Each collection card:
  - Cover photo (fills top 70%)
  - Bottom content area: dark surface (#1A1A2A), 20px padding
  - Title: Cormorant Garamond, 26px, #F0EDE8
  - Meta: "[Count] Photos · [Year]" — JetBrains Mono, 12px, #4A4A5A
  - Year badge: top-right corner of photo, pill shape, glassmorphic
- Hover: gold aura glow, card lifts 6px

Collection cards vary in height naturally due to different aspect ratio cover photos (masonry preserves this).
```

---

## STITCH PROMPT 6: Thoughts Wall Page

```
PAGE: /thoughts — The Thoughts Wall

Using the master context, build the Thoughts Wall page.

PAGE HEADER:
- Micro label: "THOUGHTS WALL"
- Heading: "What they said." — Cormorant Garamond, 64px italic
- Sub: "Words written for the class, read for a lifetime." — Inter, 18px, muted
- CTA button: "Leave a Thought" — gold pill button (opens modal)
- Student name filter: Inter 14px dropdown "Filter by name" — dark select, gold border on focus

MASONRY GRID:
- 3 columns on desktop (use CSS `columns: 3`, not flexbox/grid)
- column-gap: 20px
- Each card uses `break-inside: avoid`

THOUGHT CARD:
- Background: rgba(18, 18, 26, 0.8)
- Backdrop-filter: blur(10px)
- Border: 1px solid rgba(240, 237, 232, 0.08)
- Border-radius: 16px
- Padding: 28px
- Large decorative quotation mark: Cormorant Garamond, 80px, #C9A96E, opacity 0.4, at top-left (position: absolute or pseudo-element)
- Message text: Inter, 16px, #F0EDE8, line-height: 1.7
- "To: [Student Name]" pill tag: small, border: rgba(201, 169, 110, 0.3), text: #C9A96E
- Attribution below: "— [Name] / — Anonymous" — Cormorant Garamond italic, 14px, #8A8A9A
- Hover: soft lavender aura glow (rgba(155, 142, 196, 0.12) behind card)

"LEAVE A THOUGHT" MODAL:
- Full screen overlay: rgba(10, 10, 15, 0.85) backdrop, blur(4px)
- Centered modal: 540px max-width, #12121A background, 24px border-radius
- Title: "Leave a thought" — Cormorant Garamond, 32px
- Form fields:
  - "For" — dropdown of all 36 student names, dark styled, gold focus ring
  - "Your message" — textarea, 5 rows, dark background, gold focus border
  - "Your name" — text input (grayed out and disabled if Anonymous is toggled on)
  - Anonymous toggle: stylish pill toggle switch, gold when on
- Submit button: gold filled pill, full width
- On submit: form replaces with success state: "✓ Your thought has been submitted for review." in gold
```

---

## STITCH PROMPT 7: Guestbook Page

```
PAGE: /guestbook — Guestbook

Using the master context, build the Guestbook page.

PAGE HEADER:
- Micro label: "GUESTBOOK"
- Heading: "Leave your mark." — Cormorant Garamond, 64px
- Sub: "For teachers, juniors, and everyone who was part of the journey." — Inter, 18px, muted

SUBMISSION FORM (top of page, inside elevated card):
- Card: background #1A1A2A, border-radius: 20px, padding: 36px, border: 1px solid rgba(240,237,232,0.08)
- Fields:
  - Name: text input
  - Role: segmented selector buttons (Teacher / Junior / Family / Friend) — pill buttons, gold border when selected
  - Message: textarea, 4 rows
- Submit button: gold filled
- Rate limit message below: Inter 12px, muted: "One message per hour"

ENTRIES LIST (below form):
- Vertical stack of cards, full width
- Each card:
  - Left: Avatar circle 48px — First initial of name, background color coded by role (Teacher: gold, Junior: sage, Family: blush, Friend: lavender)
  - Right: message content area
  - Name: Inter 600, 16px, #F0EDE8
  - Role badge: tiny pill "Teacher" in gold text, gold border
  - Message: Inter, 15px, #8A8A9A, line-height: 1.7
  - Timestamp: JetBrains Mono, 11px, #4A4A5A, "June 2026"
  - Bottom border: 1px solid rgba(240, 237, 232, 0.04) between entries

No hover glow on guestbook — keep this section feeling grounded and sincere.
```

---

## STITCH PROMPT 8: Class Stats Section (for Homepage)

```
COMPONENT: Class Stats Section (homepage section)

Using master context, build a full-width section for the homepage.

SECTION:
- Background: slightly lighter than page bg (#0F0F17)
- Padding: 120px vertical
- No border, blends with rest of page

CONTENT:
- Centered, max-width 800px
- Small label top: "BY THE NUMBERS" — Inter, 11px, uppercase, letterspacing, gold
- Main stat line: 
  "36 Minds. 1,460 Days. 1 Shared Destination."
  - Cormorant Garamond, 56px on desktop (36px on mobile), #F0EDE8
  - "36", "1,460", "1" each in gold (#C9A96E)
  - These numbers count up from 0 when section enters viewport (CountUp animation)

SECONDARY STATS ROW (below main line):
- 4 stat cards in a row (2x2 on mobile):
  - "36 — Graduating Students" 
  - "4 — Years of Study"
  - "1 — Batch"
  - "∞ — Memories"
  - Each card: background rgba(18, 18, 26, 0.6), glass border, centered content
  - Number: Clash Display, 48px, gold
  - Label: Inter, 13px, muted, uppercase

DIVIDER LINE:
- 1px solid rgba(240, 237, 232, 0.08), full width, at bottom of section
```

---

## STITCH PROMPT 9: Admin Panel Dashboard

```
PAGE: /admin — Admin Dashboard

Using master context (same dark theme, but more functional UI feel), build the admin dashboard.

TOP BAR:
- "Archive 2026 — Admin" — logo left
- "Logged in as Admin" + "Sign Out" link right

DASHBOARD GRID (2-column on desktop, single on mobile):

Left column (main content area):

PENDING QUEUE CARDS (3 cards stacked):
Card 1: Pending Thoughts
- Orange/gold number badge: "3 Pending"
- Title: "Thoughts Wall" 
- Last submitted: "2 hours ago"
- "Review" button

Card 2: Guestbook  
- "1 Pending"
- Similar layout

Card 3: Memory Photos
- "7 Pending"
- Similar layout

Below queue cards:
QUICK STATS row: Total Students | Published | Unpublished | Total Memories | Total Thoughts

Right column (actions):

"CREATE COLLECTION" button: Large, gold-bordered, opens a form
- Collection name, description, year, category dropdown

RECENT ACTIVITY feed:
- Simple list of last 10 admin actions with timestamps
- "Approved thought for Ali Hassan — 1h ago"
- "Rejected photo — 3h ago"
- "Published student profile: Sara — 5h ago"

All cards: background #12121A, border rgba(240,237,232,0.08), border-radius: 16px, padding: 24px

Buttons in this admin section can be more functional and less decorative:
- Approve: background #7A9E7E (sage), text dark
- Reject: background rgba(196, 132, 155, 0.2) (blush tint), text #C4849B
- View: gold outlined
```

---

## STITCH PROMPT 10: Student Login Page

```
PAGE: /login — Student Login

Using master context, build the student login page.

FULL PAGE LAYOUT:
- Background: #0A0A0F with subtle particle background (reuse particle component, reduced density)
- Content centered: vertically and horizontally
- Max card width: 420px

LOGIN CARD:
- Background: rgba(18, 18, 26, 0.85)
- Backdrop-filter: blur(30px)
- Border: 1px solid rgba(240, 237, 232, 0.10)
- Border-radius: 24px
- Padding: 48px 40px

CARD CONTENT:
- Logo/Brand at top: "Archive 2026" — Cormorant Garamond, 28px, gold
- Sub: "Student Access" — Inter, 13px, muted, uppercase, letterspacing
- Thin gold divider line

FORM:
- Label: "Registration Number" — Inter, 13px, #8A8A9A, uppercase, letterspacing
- Input: dark background (#0A0A0F), 1px border rgba(240,237,232,0.1), gold border on focus (1px solid #C9A96E + glow: 0 0 0 3px rgba(201,169,110,0.15)), border-radius: 12px, padding: 14px 18px, font: Inter 16px, #F0EDE8
- Placeholder: "2022-BSBI-01" in muted color
- Label: "4-Digit PIN" — same style
- Input: type password, same styling, shows 4 dots
- "Forgot PIN? Contact admin." — Inter, 12px, muted, right-aligned below PIN field

SUBMIT BUTTON:
- Full width, background: #C9A96E, text: #0A0A0F (dark), Inter 600, 16px
- Border-radius: 12px, padding: 16px
- Hover: background lightens slightly, translateY(-1px)

ERROR STATE:
- Below button: text in blush color (#C4849B): "Incorrect registration number or PIN."

NOTE BELOW CARD:
- "Public visitors don't need to log in." — Inter 13px, muted, centered
```

---

## FINAL NOTES FOR STITCH AI

After generating all components, give Stitch AI this consolidation prompt:

```
CONSOLIDATION PROMPT:

You now have all individual components for "The Archive 2026." Please:

1. Create a consistent shared layout file that wraps all pages with the Navbar and Footer
2. Ensure the CSS variables (--bg-deep, --accent-gold, etc.) are defined in a single global CSS file that all components import
3. Add smooth page transition animation (Framer Motion AnimatePresence) to all route changes
4. Ensure all components are mobile responsive at 375px, 768px, and 1200px breakpoints
5. Make sure hover states work on desktop and all interactive elements have visible focus states for accessibility
6. The particle background should only render on: Homepage Hero and Login page. All other pages use the plain #0A0A0F background.
7. Add a scroll-to-top button (minimal gold chevron) that appears after scrolling 400px on any page

The tone is: Premium. Timeless. Editorial. Think Kinfolk magazine meets Apple.com in the dark.
```

---

*End of 6 Documents + Stitch AI Guide*
*The Archive 2026 — BS Bioinformatics Batch 2022–2026*
