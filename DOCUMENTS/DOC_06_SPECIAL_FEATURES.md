# BIOINFO '26 ARCHIVE — SPECIAL FEATURES
### Document 6 of 7
### Time Capsule System + Future Alumni Architecture
### For: Antigravity Backend Development

---

## PART A: TIME CAPSULE FEATURE

### What Is It?
Every student can write a message to their future self. The message is stored privately and automatically unlocks on **June 1, 2031** — exactly 5 years after graduation. On that date, the system sends them an email notification and (optionally) their message can appear publicly on the website.

This is the most emotional feature of the entire site. Students will remember this when they open the email in 2031.

### User Experience Flow:

```
Student visits site → Finds "Time Capsule" section
    ↓
Fills out form:
  - Title: "To My 2031 Self"
  - Message: Long personal letter
  - Unlock Date: June 2031 (pre-set, not changeable)
  - Make public after unlock: Yes/No
    ↓
Submits form
    ↓
Gets confirmation:
  "Your time capsule is sealed. We'll send you an email on 
   June 1, 2031 to remind you to open it."
    ↓
[5 years pass...]
    ↓
June 1, 2031:
  System sends email: "Your time capsule is now open!"
  Student visits site and reads their message
```

### Time Capsule Form (Public Page):

The Time Capsule page has a form that anyone can fill. BUT in Phase 1 (no login), we need their email to send the reminder. Design:

```
TIME CAPSULE FORM
━━━━━━━━━━━━━━━━━━━━━

Your Name: [dropdown of 36 students]
Your Email: [email input — private, never shown]

Title (optional): "A message to myself in 2031..."

Your Message:
[Large text area]
"Write to your future self. What are you hoping for? 
 What do you want to remember? What advice do you 
 have for yourself in 5 years?"

Voice Note (optional): [audio upload]
Attachment (optional): [file upload — photo or document]

Make this public after June 2031: [Yes / No]

━━━━━━━━━━━━━━━━━━━━━
[SEAL THE CAPSULE 🔒]

"This message will be locked until June 1, 2031. 
 We'll remind you by email."
```

### Backend Implementation:

```typescript
// app/api/timecapsule/route.ts

export async function POST(request: Request) {
  const formData = await request.formData()
  
  const studentId = formData.get('studentId') as string
  const message = formData.get('message') as string
  const title = formData.get('title') as string
  const isPublic = formData.get('isPublic') === 'true'
  const voiceNote = formData.get('voiceNote') as File | null
  const attachment = formData.get('attachment') as File | null
  
  // Validate
  const schema = z.object({
    studentId: z.string().cuid(),
    message: z.string().min(10).max(5000),
    title: z.string().max(200).optional(),
    isPublic: z.boolean()
  })
  
  // Check student hasn't already submitted (one per student)
  const existing = await prisma.timeCapsule.findUnique({
    where: { studentId }
  })
  
  if (existing) {
    return Response.json({
      success: false,
      error: 'You have already submitted a time capsule'
    }, { status: 400 })
  }
  
  // Upload voice note to Cloudinary if provided
  let voiceNoteUrl = null
  if (voiceNote) {
    voiceNoteUrl = await uploadToCloudinary(
      await voiceNote.arrayBuffer(),
      'timecapsules/voice',
      `${studentId}-voice`
    )
  }
  
  // Upload attachment if provided
  let attachmentUrls = []
  if (attachment) {
    const attachUrl = await uploadToCloudinary(
      await attachment.arrayBuffer(),
      'timecapsules/attachments',
      `${studentId}-attachment`
    )
    attachmentUrls = [attachUrl]
  }
  
  // Save capsule
  const capsule = await prisma.timeCapsule.create({
    data: {
      studentId,
      message,
      title,
      isPublic,
      voiceNoteUrl,
      attachmentUrls,
      unlockDate: new Date('2031-06-01T00:00:00Z'),
      emailReminderSent: false
    }
  })
  
  // Send confirmation email to student
  const student = await prisma.student.findUnique({ where: { id: studentId } })
  if (student) {
    await sendCapsuleConfirmationEmail(student, capsule)
  }
  
  return Response.json({
    success: true,
    message: 'Your time capsule has been sealed. See you in 2031!'
  })
}
```

### Email Templates:

**Confirmation Email (sent immediately after sealing):**
```
Subject: Your Time Capsule is Sealed 🔒 | Batch '26

Hey [Name],

Your time capsule has been safely sealed.

On June 1, 2031, we'll send you another email to let you know 
it's time to open it.

You wrote to your future self at [timestamp].

See you on the other side,
The Batch '26 Archive
```

**Unlock Email (sent June 1, 2031):**
```
Subject: It's Time to Open Your Time Capsule 📬 | Batch '26

Hey [Name],

It's June 2031. Five years since we graduated.

Your time capsule from 2026 is now open.

Visit [link] to read your message to your future self.

Some things to think about as you open it:
• Where are you now vs where you thought you'd be?
• Did any of your predictions come true?
• What would you tell your 2026 self?

With nostalgia,
The Batch '26 Archive
```

---

## PART B: FUTURE ALUMNI FEATURE

### What Is It?
A "Where Are They Now" section that will appear on each student profile starting in 2027 or whenever they update it. In Phase 1, this shows "Coming Soon" or nothing. The database is ready from day one.

### Timeline:
- 2026: Database fields created, all hidden, marked "Coming Soon"
- 2027: Students start updating voluntarily
- 2028+: "Where Are They Now" section visible on profiles
- 2031: Time Capsule unlock + Alumni Status update prompt sent together

### Frontend Implementation (Phase 1 — static):

On student profile page, add this section:

```jsx
// Shows in Phase 1
<div className="alumni-section opacity-50">
  <h3>Where Are They Now?</h3>
  <p>This section will be updated after graduation.</p>
  <span className="badge">Coming 2027</span>
</div>
```

### Frontend Implementation (Phase 3 — live):

```jsx
// Shows in Phase 3 when data exists
{student.alumniStatus?.isVisible && (
  <div className="alumni-section">
    <h3>Where Are They Now?</h3>
    <div>
      <p>{student.alumniStatus.currentStatus}</p>
      <p>{student.alumniStatus.currentPosition}</p>
      <p>{student.alumniStatus.currentInstitution}</p>
      <p>{student.alumniStatus.currentCountry}</p>
    </div>
    <small>Last updated {student.alumniStatus.updatedAt}</small>
  </div>
)}
```

### Alumni Update Email (sent in 2027):
```
Subject: Update Your Profile | Batch '26 Archive

Hey [Name],

It's been one year since graduation. 

We'd love to update your profile with what you're up to now.
It takes 2 minutes and will mean a lot to your batchmates.

[Update Your Profile →]

What to update:
• Current status (Masters, PhD, Industry, etc.)
• Where you're based
• What you're working on

This will appear on your profile as "Where Are They Now"

Thanks,
CR
```

---

## PART C: HOMEPAGE SLIDER (2022 → 2026 FLIP)

### What Is It?
On the homepage, the main group photo has a "Year Slider" that lets visitors flip through group photos from 2022 → 2023 → 2024 → 2025 → 2026. Shows the batch aging together.

### Implementation:

```typescript
// Database: GroupPhoto model
model GroupPhoto {
  id        String   @id @default(cuid())
  year      Int      // 2022, 2023, 2024, 2025, 2026
  imageUrl  String   // Cloudinary URL
  caption   String?
  createdAt DateTime @default(now())
}

// API: GET /api/group-photos
// Returns all 5 group photos sorted by year
```

```jsx
// Frontend: YearSlider component
// Shows 2022 image by default
// Arrow buttons to flip to next year
// Year badge shows current year
// Smooth fade/slide transition between years
```

---

## PART D: CLASS TIMELINE (2022 → 2026)

### What Is It?
A horizontal scrolling timeline on a dedicated `/timeline` page (or section of homepage). Shows major events year by year.

### Content per Event:
- Year (2022-2026)
- Month
- Event name
- Brief description
- Optional photo

### Example Events:
```
2022 → Orientation Day | First Day in the Lab | First Exam Season
2023 → Department Trip | Mid-Year Symposium | Project 101
2024 → Research Conference | Internships Begin | Year 3 Kickoff  
2025 → Final Year Project Launch | Senior Day | Thesis Submissions
2026 → Convocation Rehearsal | Graduation Day | Last Group Photo
```

### API:
```
GET /api/timeline → returns all events sorted by year and month
```

---

## PART E: 2022 VS 2026 PHOTO SLIDER (STUDENT PROFILE)

### What Is It?
On each student's profile, there's an interactive before/after slider showing their photo from 2022 (first year) vs 2026 (final year). The user drags a divider to reveal the before/after.

### Database Fields Required:
```prisma
// On Student model (already in schema)
profilePhoto   String?  // This is the 2026 photo
firstYearPhoto String?  // Add this for 2022 photo
```

### Frontend:
The HTML already has this slider built. The backend just needs to:
1. Store `firstYearPhoto` URL in the Student model
2. Return it in the GET /api/students/[slug] response
3. Admin uploads it via the student edit form

---

## PART F: SEARCH FUNCTIONALITY

### Meet the Class Search:
- Searches by: name, registration number, short bio
- Real-time filtering (frontend, no API needed for 36 students)
- Can optionally do server-side for Phase 2

### Memories Search:
- Filters: year, category
- Already handled by query params in Memory API

### Gallery Search:
- Filters: year, category
- Already handled by query params in Gallery API
