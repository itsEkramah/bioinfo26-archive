# BIOINFO '26 ARCHIVE — PROJECT OVERVIEW DOCUMENT
### For: Antigravity Backend Development
### Project: BS Bioinformatics Batch 2022–2026 Digital Yearbook
### Prepared by: [Your Name / CR]

---

## WHAT IS THIS PROJECT?

This is a **permanent digital memory archive and yearbook** for BS Bioinformatics Batch 2022–2026 at our university. We are 36 students graduating together and we want to preserve our 4-year journey in a professional, beautiful, and lasting way.

This is NOT a generic college project website. This is meant to feel like a **premium digital yearbook** — something we will still be proud to open 10 years from now.

The frontend UI has already been fully designed and built. Your job is to build the complete backend that powers it.

---

## THE BIG PICTURE

Think of this as three things in one:

1. **A Digital Yearbook** — 36 student profiles with photos, bios, memories, and personality
2. **A Memory Archive** — photos, stories, and moments from all 4 years organized by year and category
3. **A Future Alumni Platform** — a system designed from day one to track "where are they now" starting in 2027 onward

---

## WHAT PAGES ALREADY EXIST (FRONTEND IS DONE)

The following pages have been designed and coded in HTML/Tailwind CSS:

| Page | What It Shows |
|------|--------------|
| Home (`index.html`) | Hero section, group photo slider, class stats |
| Meet the Class (`meet-the-class.html`) | Grid of 36 student cards with photo, name, short quote |
| Student Profile (`student/[name].html`) | Full individual profile with all details |
| Memories (`memories.html`) | Masonry grid of memory cards with stories |
| Gallery (`gallery.html`) | Pinterest-style photo grid with lightbox |
| Thoughts Wall (`thoughts-wall.html`) | Sticky note style anonymous/named messages |
| Guestbook (`guestbook.html`) | Postcard-style messages from teachers, juniors, faculty |

---

## THE DESIGN SYSTEM (DO NOT CHANGE)

The frontend uses this exact color palette and must be preserved:

- Background: `#FAF1E1` / `#fff8f0` (warm cream)
- Ink Black: `#1A1712` (borders, shadows)
- Slime Lime: `#DCFF5C` (highlight accent)
- Sunset Coral: `#ff7e67` (primary CTA)
- Tertiary Red: `#ae3115` (active states)
- Secondary Green: `#32694e`

Design style: **Neo-brutalist scrapbook with premium feel**
- Thick borders, hard shadows (4px 4px 0 #1A1712)
- Washi tape decorations
- Rotated cards, polaroid frames
- Syne font for headlines, Plus Jakarta Sans for body

---

## PHASE PLAN

### PHASE 1 — What we need NOW (Public Website)
- No student login required
- Admin can populate all content via admin panel
- Everything is publicly visible
- Students CANNOT upload yet
- Admin approves everything

### PHASE 2 — What comes LATER (Authenticated)
- Student login with Registration Number + PIN
- Students can submit memories, update profiles
- Admin approval workflow for everything
- Time Capsule feature unlocks in June 2031

The database MUST be designed for Phase 2 from day one even though we only build Phase 1 now.

---

## DEPLOYMENT TARGET

- Platform: Vercel
- Database: PostgreSQL (Supabase or Railway)
- Storage: Cloudinary
- Framework: Next.js 14+ with TypeScript

---

## IMPORTANT CONSTRAINTS

1. This website must still work perfectly in 2031 and beyond
2. 36 students total — this is a small, finite dataset
3. No social media login — only registration number based auth in Phase 2
4. All user-generated content requires admin approval before going live
5. Time capsules must be stored encrypted and auto-unlock June 2031
6. The admin is one person (the CR / project owner)

---

## SUCCESS CRITERIA

The project is complete when:
- All 36 student profiles load from database (not hardcoded)
- Memories section loads from database with filtering by year
- Gallery loads from Cloudinary with categories
- Thoughts Wall shows approved messages only
- Guestbook shows approved entries only
- Admin can approve/reject everything from a dashboard
- Time capsule form works and stores data
- All images served from Cloudinary via organized folder structure
