# BIOINFO '26 ARCHIVE — COMPLETE DATABASE SCHEMA
### Document 2 of 7
### For: Antigravity Backend Development

---

## OVERVIEW

This schema is designed for LONG-TERM use. Every table that will be needed in Phase 2 must exist in Phase 1 with nullable fields where data isn't available yet. We never want to rewrite the schema.

Database: PostgreSQL
ORM: Prisma

---

## COMPLETE PRISMA SCHEMA

```prisma
// schema.prisma
// BS Bioinformatics Batch 2022-2026 — Digital Archive
// Designed for long-term alumni tracking from day one

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================================
// STUDENT — Core entity. 36 students total.
// ============================================================
model Student {
  id                     String   @id @default(cuid())
  
  // IDENTITY
  registrationNumber     String   @unique  // e.g. BINF22-031
  fullName               String
  slug                   String   @unique  // e.g. "ahmed-khan" for URL
  
  // PHOTOS (Cloudinary URLs)
  profilePhoto           String?  // students/profile/[slug].jpg
  coverPhoto             String?  // students/covers/[slug].jpg
  
  // BIOGRAPHY
  shortBio               String?  // 1-2 line tagline shown on card
  fullBio                String?  // Long form bio shown on profile
  
  // PERSONALITY FIELDS (The gold content for 10 years later)
  favoriteMemory         String?  // "That time we stayed until 4AM in the lab..."
  mostEmbarrassingMoment String?  // Fun personal story
  mostUsedPhrase         String?  // e.g. "Wait, let me just Google it"
  adviceToJuniors        String?  // What they'd tell the next batch
  messageToFutureSelf    String?  // What they want to remember in 2031
  bestFriendTag          String?  // Name/slug of their best friend in batch
  
  // GOALS AND FUTURE
  futureGoal             String?  // "Want to do PhD in Computational Biology"
  
  // SKILLS (stored as array of strings)
  skills                 String[] // ["Python", "R", "Machine Learning", "Genomics"]
  
  // SOCIAL LINKS (stored as JSON)
  // Structure: { linkedin: "", github: "", email: "", instagram: "" }
  socialLinks            Json?
  
  // ACHIEVEMENTS (stored as array)
  achievements           String[] // ["Dean's List x3", "Best Project Award"]
  
  // PHASE 2 AUTH FIELDS (prepare now, use in Phase 2)
  passwordHash           String?  // bcrypt hashed password
  tempPin                String?  // 4-digit temporary PIN (hashed)
  isPasswordChanged      Boolean  @default(false)
  lastLoginAt            DateTime?
  
  // FUTURE ALUMNI FIELDS (hidden initially, filled post-graduation)
  // These will power the "Where Are They Now" feature
  alumniStatus           AlumniStatus? @relation(fields: [alumniStatusId], references: [id])
  alumniStatusId         String?
  
  // METADATA
  isActive               Boolean  @default(true)
  displayOrder           Int?     // For ordering in Meet the Class grid
  createdAt              DateTime @default(now())
  updatedAt              DateTime @updatedAt
  
  // RELATIONS
  memories               StudentMemory[]    // memories they appear in
  uploadedMemories       Memory[]           @relation("UploadedBy")
  thoughtsReceived       ThoughtsWall[]     @relation("Receiver")
  thoughtsSent           ThoughtsWall[]     @relation("Sender")
  timeCapsule            TimeCapsule?
  
  @@index([slug])
  @@index([registrationNumber])
}

// ============================================================
// ALUMNI STATUS — Future "Where Are They Now" feature
// Hidden in Phase 1, activated post-2026
// ============================================================
model AlumniStatus {
  id                  String   @id @default(cuid())
  studentId           String   @unique
  
  currentStatus       String?  // "masters" | "phd" | "industry" | "research" | "startup" | "other"
  currentInstitution  String?  // "MIT", "Aga Khan Hospital", etc.
  currentPosition     String?  // "Research Assistant", "Software Engineer", etc.
  currentCountry      String?  // "Pakistan", "USA", "Germany", etc.
  currentCity         String?  // "Karachi", "Boston", etc.
  
  // Year-by-year updates
  yearOneUpdate       String?  // What they were doing 1 year after graduation
  yearThreeUpdate     String?  // What they were doing 3 years after graduation
  yearFiveUpdate      String?  // What they were doing 5 years after graduation
  
  linkedinUrl         String?
  personalWebsite     String?
  
  isVisible           Boolean  @default(false) // Hidden until Phase 3
  updatedAt           DateTime @updatedAt
  createdAt           DateTime @default(now())
  
  student             Student  @relation(fields: [studentId], references: [id])
}

// ============================================================
// MEMORY — A story/moment with images
// Independent entity linked to multiple students
// ============================================================
model Memory {
  id            String        @id @default(cuid())
  
  title         String        // "That 4AM Lab Night"
  description   String        // 2-3 paragraph story
  year          Int           // 2022, 2023, 2024, 2025, or 2026
  
  // PRIMARY IMAGE (Cloudinary URL)
  coverImage    String?       // memories/[year]/[slug]-cover.jpg
  
  // ADDITIONAL IMAGES (array of Cloudinary URLs)
  images        String[]      // ["url1", "url2", "url3"]
  
  // CATEGORIZATION
  category      String?       // "labs" | "trips" | "events" | "graduation" | "group" | "general"
  tags          String[]      // ["bioinformatics", "lab", "late-night"]
  
  // WHO UPLOADED IT
  uploadedById  String?
  uploadedBy    Student?      @relation("UploadedBy", fields: [uploadedById], references: [id])
  
  // ADMIN MODERATION
  status        ContentStatus @default(PENDING)
  approvedById  String?       // Admin user ID
  approvedAt    DateTime?
  rejectedReason String?
  
  // METADATA
  eventDate     DateTime?     // Actual date of the memory event
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt
  
  // RELATIONS
  students      StudentMemory[]   // which students appear in this memory
  galleryItems  GalleryItem[]     // individual photos in gallery
  
  @@index([year])
  @@index([status])
  @@index([category])
}

// ============================================================
// STUDENT MEMORY — Join table (many students in many memories)
// ============================================================
model StudentMemory {
  id         String   @id @default(cuid())
  studentId  String
  memoryId   String
  
  student    Student  @relation(fields: [studentId], references: [id])
  memory     Memory   @relation(fields: [memoryId], references: [id])
  
  @@unique([studentId, memoryId])
}

// ============================================================
// GALLERY ITEM — Individual photos (separate from memories)
// ============================================================
model GalleryItem {
  id          String        @id @default(cuid())
  
  imageUrl    String        // Cloudinary URL
  caption     String?
  year        Int?          // 2022-2026
  category    String?       // "group" | "trips" | "labs" | "events" | "graduation"
  
  // Optional link to a memory
  memoryId    String?
  memory      Memory?       @relation(fields: [memoryId], references: [id])
  
  // ADMIN MODERATION
  status      ContentStatus @default(PENDING)
  approvedAt  DateTime?
  
  uploadedAt  DateTime      @default(now())
  
  @@index([category])
  @@index([year])
}

// ============================================================
// THOUGHTS WALL — Messages between classmates
// Anonymous to PUBLIC, but NOT anonymous to admin
// ============================================================
model ThoughtsWall {
  id                  String        @id @default(cuid())
  
  // MESSAGE CONTENT
  message             String        // The actual message text
  noteColor           String        @default("#fcf3e3") // Hex color of sticky note
  
  // SENDER (always stored, never shown publicly if anonymous)
  senderId            String?       // Always stored
  sender              Student?      @relation("Sender", fields: [senderId], references: [id])
  senderNamePublic    String?       // What to show publicly (if not anonymous)
  isAnonymousToPublic Boolean       @default(true)  // Hide sender from public
  
  // RECEIVER (who the message is for)
  receiverId          String?       // null = general wall message
  receiver            Student?      @relation("Receiver", fields: [receiverId], references: [id])
  
  // MODERATION
  status              ContentStatus @default(PENDING)
  approvedAt          DateTime?
  rejectedReason      String?
  
  createdAt           DateTime      @default(now())
  
  @@index([status])
  @@index([receiverId])
}

// ============================================================
// GUESTBOOK — Messages from teachers, juniors, faculty, guests
// ============================================================
model GuestbookEntry {
  id            String        @id @default(cuid())
  
  // AUTHOR INFO
  name          String        // "Dr. Ahmed Khan"
  role          GuestRole     // TEACHER | JUNIOR | FACULTY | GUEST
  institution   String?       // "COMSATS University"
  email         String?       // For admin contact only, never shown
  
  // CONTENT
  message       String        // The wish/message
  photoUrl      String?       // Optional photo they upload (guestbook/[id].jpg)
  signatureUrl  String?       // Optional digital signature image
  
  // MODERATION
  status        ContentStatus @default(PENDING)
  approvedAt    DateTime?
  rejectedReason String?
  
  createdAt     DateTime      @default(now())
  
  @@index([status])
  @@index([role])
}

// ============================================================
// TIMELINE EVENT — Class timeline 2022-2026
// ============================================================
model TimelineEvent {
  id          String   @id @default(cuid())
  
  year        Int      // 2022, 2023, 2024, 2025, 2026
  month       Int?     // 1-12
  
  title       String   // "First Day of University"
  description String   // Brief description
  coverImage  String?  // timeline/[id].jpg
  
  eventDate   DateTime?
  
  isPublished Boolean  @default(true)
  displayOrder Int?
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@index([year])
}

// ============================================================
// TIME CAPSULE — Messages that unlock June 2031
// One per student
// ============================================================
model TimeCapsule {
  id                  String   @id @default(cuid())
  
  studentId           String   @unique
  student             Student  @relation(fields: [studentId], references: [id])
  
  // CONTENT
  title               String?  // Optional title
  message             String?  // Main text message
  voiceNoteUrl        String?  // timecapsules/voice/[id].mp3
  attachmentUrls      String[] // timecapsules/attachments/[id]/
  
  // UNLOCK SETTINGS
  unlockDate          DateTime @default(dbgenerated("'2031-06-01 00:00:00'"))
  
  // REMINDER SYSTEM
  emailReminderSent   Boolean  @default(false)
  reminderSentAt      DateTime?
  
  // STATUS
  isUnlocked          Boolean  @default(false)
  unlockedAt          DateTime?
  
  // PRIVACY
  isPublic            Boolean  @default(false) // Will it show on site after unlock?
  
  createdAt           DateTime @default(now())
  updatedAt           DateTime @updatedAt
}

// ============================================================
// ADMIN USER — System administrators (just the CR initially)
// ============================================================
model AdminUser {
  id           String   @id @default(cuid())
  email        String   @unique
  name         String
  passwordHash String
  
  createdAt    DateTime @default(now())
  lastLoginAt  DateTime?
  
  @@index([email])
}

// ============================================================
// SITE SETTINGS — Key-value store for site configuration
// ============================================================
model SiteSetting {
  key       String @id  // e.g. "site_title", "maintenance_mode"
  value     String      // JSON string or plain value
  updatedAt DateTime @updatedAt
}

// ============================================================
// ENUMS
// ============================================================

enum ContentStatus {
  DRAFT     // Being created, not submitted
  PENDING   // Submitted, waiting for admin approval
  APPROVED  // Visible to public
  REJECTED  // Rejected by admin with reason
}

enum GuestRole {
  TEACHER
  FACULTY
  JUNIOR
  ALUMNI
  GUEST
}
```

---

## DATABASE INDEXES EXPLANATION

| Index | Why |
|-------|-----|
| `Student.slug` | Fast URL lookups for /student/[slug] |
| `Student.registrationNumber` | Phase 2 login lookup |
| `Memory.year` | Filter memories by year |
| `Memory.status` | Only show APPROVED content |
| `Memory.category` | Gallery category filtering |
| `ThoughtsWall.receiverId` | Show thoughts for specific student |
| `GuestbookEntry.status` | Only show APPROVED entries |

---

## CLOUDINARY FOLDER STRUCTURE

```
bioinfo26/
├── students/
│   ├── profile/          ← ahmed-khan.jpg
│   └── covers/           ← ahmed-khan-cover.jpg
├── memories/
│   ├── 2022/             ← year1-lab-night.jpg
│   ├── 2023/
│   ├── 2024/
│   ├── 2025/
│   └── 2026/
├── gallery/
│   ├── group/
│   ├── trips/
│   ├── labs/
│   ├── events/
│   └── graduation/
├── guestbook/            ← guest photos/signatures
├── thoughts/             ← any thought wall attachments
├── timecapsules/
│   ├── voice/            ← voice note audio files
│   └── attachments/      ← document attachments
├── timeline/             ← timeline event images
└── faculty/              ← faculty photos for guestbook
```

---

## NOTES FOR ANTIGRAVITY

1. Run `npx prisma migrate dev --name init` to create all tables
2. Run `npx prisma db seed` to seed the 36 student stubs
3. All content fields are nullable — students can be added without full profiles
4. `ContentStatus` enum controls everything — default is PENDING, only APPROVED shows publicly
5. The `AlumniStatus` model exists but `isVisible = false` by default — do not expose in Phase 1 API
