# BIOINFO '26 ARCHIVE — COMPLETE API ARCHITECTURE
### Document 3 of 7
### For: Antigravity Backend Development

---

## OVERVIEW

All APIs are built as Next.js API Routes (`/api/...`). 
Phase 1 = Public read APIs + Admin write APIs.
Phase 2 = Add student auth APIs on top.

Base URL: `https://bioinfo26.vercel.app/api`

---

## API ROUTE MAP

```
/api/
├── students/
│   ├── GET         → list all students (public)
│   ├── POST        → create student (admin only)
│   └── [slug]/
│       ├── GET     → get one student (public)
│       └── PUT     → update student (admin / Phase 2: own student)
│
├── memories/
│   ├── GET         → list memories (public, only APPROVED)
│   ├── POST        → submit memory (Phase 2: student / admin)
│   └── [id]/
│       ├── GET     → get one memory (public)
│       └── PUT     → update memory (admin)
│
├── gallery/
│   ├── GET         → list gallery items (public, only APPROVED)
│   └── POST        → add photo (admin)
│
├── thoughts/
│   ├── GET         → list thoughts (public, only APPROVED)
│   └── POST        → submit thought (public form)
│
├── guestbook/
│   ├── GET         → list entries (public, only APPROVED)
│   └── POST        → submit entry (public form)
│
├── timeline/
│   └── GET         → list all timeline events (public)
│
├── timecapsule/
│   ├── POST        → create capsule (Phase 2: student)
│   └── [studentId]/
│       └── GET     → get own capsule (Phase 2: own student)
│
├── admin/
│   ├── login/      → POST (admin auth)
│   ├── dashboard/  → GET stats
│   ├── pending/    → GET all pending items
│   ├── approve/    → POST approve item
│   ├── reject/     → POST reject item
│   ├── students/   → full CRUD
│   ├── memories/   → full CRUD + approve
│   ├── gallery/    → full CRUD + approve
│   ├── thoughts/   → full CRUD + approve
│   ├── guestbook/  → full CRUD + approve
│   ├── timeline/   → full CRUD
│   └── upload/     → POST (Cloudinary upload handler)
│
└── upload/
    └── POST        → Cloudinary signed upload (Phase 2)
```

---

## DETAILED API SPECIFICATIONS

### 1. GET /api/students

Returns all students for the "Meet the Class" grid.

**Request:** No parameters required

**Query Params:**
- `?search=ahmed` → filter by name
- `?limit=36&offset=0` → pagination

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "clx1234",
      "slug": "ahmed-khan",
      "fullName": "Ahmed Khan",
      "registrationNumber": "BINF22-001",
      "shortBio": "Turning genomes into insights",
      "profilePhoto": "https://res.cloudinary.com/.../ahmed-khan.jpg",
      "futureGoal": "PhD in Computational Biology",
      "displayOrder": 1
    }
  ],
  "total": 36
}
```

**Notes:**
- Returns ONLY these fields (not passwordHash, etc.)
- Sorted by `displayOrder`
- No auth required

---

### 2. GET /api/students/[slug]

Returns full profile for one student.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "clx1234",
    "slug": "ahmed-khan",
    "fullName": "Ahmed Khan",
    "registrationNumber": "BINF22-001",
    "shortBio": "Turning genomes into insights",
    "fullBio": "I came to bioinformatics from a pure biology background...",
    "profilePhoto": "https://res.cloudinary.com/.../ahmed-khan.jpg",
    "coverPhoto": "https://res.cloudinary.com/.../ahmed-khan-cover.jpg",
    "futureGoal": "PhD in Computational Biology at ETH Zurich",
    "skills": ["Python", "R", "Bioinformatics", "Machine Learning"],
    "favoriteMemory": "That 4AM night we sequenced our first genome",
    "mostEmbarrassingMoment": "Presented my entire thesis with the wrong dataset",
    "mostUsedPhrase": "Have you tried turning it off and on again?",
    "adviceToJuniors": "Start your final year project in 3rd year",
    "messageToFutureSelf": "Hope you got that PhD, buddy",
    "bestFriendTag": "fatima-malik",
    "socialLinks": {
      "linkedin": "https://linkedin.com/in/ahmed-khan",
      "github": "https://github.com/ahmed-khan"
    },
    "achievements": ["Dean's List 2024", "Best Final Year Project"]
  }
}
```

---

### 3. GET /api/memories

Returns approved memories for the Memories page.

**Query Params:**
- `?year=2022` → filter by year (2022-2026)
- `?category=labs` → filter by category
- `?limit=12&offset=0` → pagination

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "mem_1",
      "title": "Sequencing All Night",
      "description": "That time the whole batch stayed...",
      "year": 2022,
      "coverImage": "https://res.cloudinary.com/.../",
      "category": "labs",
      "eventDate": "2022-11-15T00:00:00Z",
      "students": [
        { "slug": "ahmed-khan", "fullName": "Ahmed Khan", "profilePhoto": "..." }
      ]
    }
  ],
  "total": 48,
  "hasMore": true
}
```

---

### 4. GET /api/gallery

Returns approved gallery photos.

**Query Params:**
- `?category=trips` → filter: group | trips | labs | events | graduation
- `?year=2023` → filter by year
- `?limit=20&offset=0` → pagination

---

### 5. POST /api/thoughts

Submit a thought to the wall (goes to PENDING until admin approves).

**Request Body:**
```json
{
  "message": "You are the best bioinformatics batch ever!",
  "senderNamePublic": "Ahmed Khan",
  "isAnonymousToPublic": false,
  "noteColor": "#E6DEFF",
  "receiverId": "clx5678"
}
```

**Validation:**
- `message`: required, min 10 chars, max 500 chars
- `senderNamePublic`: required if not anonymous
- `noteColor`: must be valid hex code
- Rate limit: 3 submissions per IP per day

**Response:**
```json
{
  "success": true,
  "message": "Your thought has been submitted and will appear after admin approval."
}
```

---

### 6. POST /api/guestbook

Submit a guestbook entry.

**Request Body:**
```json
{
  "name": "Dr. Ahmed",
  "role": "TEACHER",
  "institution": "COMSATS University",
  "message": "Proud of this amazing batch!",
  "email": "dr.ahmed@comsats.edu.pk"
}
```

**Multipart Form Data** (if including photo):
- Standard fields above
- `photo`: image file (jpg/png/webp only, max 5MB)

---

### 7. GET /api/timeline

Returns all timeline events.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "tl_1",
      "year": 2022,
      "month": 9,
      "title": "First Day — Orientation Week",
      "description": "36 students walked into Building C...",
      "coverImage": "https://res.cloudinary.com/.../",
      "eventDate": "2022-09-05T00:00:00Z"
    }
  ]
}
```

---

## ADMIN APIS

All admin routes require admin session token (cookie-based).

### POST /api/admin/login
```json
Request: { "email": "admin@bioinfo26.com", "password": "..." }
Response: { "success": true, "token": "..." }
```

### GET /api/admin/pending
Returns count and list of all pending items across all models.

```json
{
  "memories": { "count": 3, "items": [...] },
  "thoughts": { "count": 7, "items": [...] },
  "guestbook": { "count": 2, "items": [...] },
  "gallery": { "count": 5, "items": [...] }
}
```

### POST /api/admin/approve
```json
Request: {
  "type": "memory",   // "memory" | "thought" | "guestbook" | "gallery"
  "id": "clx1234",
  "action": "approve"  // "approve" | "reject"
  "rejectionReason": "Inappropriate content"  // only if action = reject
}
```

### POST /api/admin/upload
Handles Cloudinary upload from admin panel.

**Multipart Form:**
- `file`: image/audio file
- `folder`: "students/profile" | "memories/2022" | etc.
- `fileName`: desired filename

**Response:**
```json
{
  "success": true,
  "url": "https://res.cloudinary.com/bioinfo26/image/upload/..."
}
```

---

## ERROR RESPONSE FORMAT

All APIs return consistent errors:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Message must be at least 10 characters",
    "fields": {
      "message": "Too short"
    }
  }
}
```

**Error Codes:**
- `VALIDATION_ERROR` — Input failed Zod validation
- `NOT_FOUND` — Resource doesn't exist
- `UNAUTHORIZED` — Not logged in as admin
- `FORBIDDEN` — Don't have permission
- `RATE_LIMITED` — Too many requests
- `UPLOAD_ERROR` — Cloudinary upload failed
- `SERVER_ERROR` — Unexpected server error

---

## RATE LIMITING RULES

| Endpoint | Limit |
|----------|-------|
| POST /api/thoughts | 3 per IP per day |
| POST /api/guestbook | 2 per IP per day |
| POST /api/admin/login | 5 attempts per 15 min |
| GET /api/students | 100 per minute |
| All other GETs | 200 per minute |

---

## VALIDATION RULES (ZOD SCHEMAS)

```typescript
// Thought submission
const thoughtSchema = z.object({
  message: z.string().min(10).max(500),
  senderNamePublic: z.string().min(2).max(100).optional(),
  isAnonymousToPublic: z.boolean().default(true),
  noteColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  receiverId: z.string().cuid().optional()
});

// Guestbook submission
const guestbookSchema = z.object({
  name: z.string().min(2).max(100),
  role: z.enum(["TEACHER", "FACULTY", "JUNIOR", "ALUMNI", "GUEST"]),
  institution: z.string().max(200).optional(),
  message: z.string().min(20).max(1000),
  email: z.string().email().optional()
});

// File upload validation
const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp"];
const maxFileSizeBytes = 5 * 1024 * 1024; // 5MB
```

---

## MIDDLEWARE CHAIN

Every API request goes through:
1. Rate limiter check
2. Request body parsing
3. Zod validation
4. Auth check (admin routes only)
5. Business logic
6. Cloudinary operations (if uploading)
7. Database operation
8. Response formatting
