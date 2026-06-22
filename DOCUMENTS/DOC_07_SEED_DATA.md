# BIOINFO '26 ARCHIVE — SEED DATA & CONTENT GUIDE
### Document 7 of 7
### Database Seeding + Content Population Guide
### For: Antigravity Backend Development

---

## HOW TO SET UP FROM SCRATCH

### Step 1: Environment Setup
```bash
# Install dependencies
npm install

# Set up .env.local with all variables (see Doc 4)

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev --name init

# Seed initial data
npx prisma db seed
```

### Step 2: Verify Setup
```bash
# Open Prisma Studio to view data
npx prisma studio
# Opens at localhost:5555

# Test API
curl http://localhost:3000/api/students
```

---

## SEED FILE

This creates the 36 student stubs, admin account, and site settings.

```typescript
// prisma/seed.ts
import { PrismaClient, ContentStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting seed...')
  
  // ─────────────────────────────────────
  // 1. CREATE ADMIN USER
  // ─────────────────────────────────────
  const adminPassword = await bcrypt.hash('changeme123!', 12)
  
  await prisma.adminUser.upsert({
    where: { email: 'admin@bioinfo26.com' },
    update: {},
    create: {
      email: 'admin@bioinfo26.com',
      name: 'Class CR',
      passwordHash: adminPassword
    }
  })
  console.log('Admin user created')
  
  // ─────────────────────────────────────
  // 2. CREATE 36 STUDENT STUBS
  // Replace names and reg numbers with actual batch data
  // ─────────────────────────────────────
  const students = [
    // IMPORTANT: Replace all these with real student data
    { name: 'Ahmed Khan', regNo: 'BINF22-001', order: 1 },
    { name: 'Fatima Malik', regNo: 'BINF22-002', order: 2 },
    { name: 'Hamza Ali', regNo: 'BINF22-003', order: 3 },
    { name: 'Ayesha Noor', regNo: 'BINF22-004', order: 4 },
    { name: 'Usman Tariq', regNo: 'BINF22-005', order: 5 },
    { name: 'Zainab Hassan', regNo: 'BINF22-006', order: 6 },
    { name: 'Ali Raza', regNo: 'BINF22-007', order: 7 },
    { name: 'Sana Qureshi', regNo: 'BINF22-008', order: 8 },
    { name: 'Omar Farooq', regNo: 'BINF22-009', order: 9 },
    { name: 'Hira Baig', regNo: 'BINF22-010', order: 10 },
    { name: 'Bilal Ahmed', regNo: 'BINF22-011', order: 11 },
    { name: 'Maira Shah', regNo: 'BINF22-012', order: 12 },
    { name: 'Tariq Mehmood', regNo: 'BINF22-013', order: 13 },
    { name: 'Amna Javaid', regNo: 'BINF22-014', order: 14 },
    { name: 'Saad Iqbal', regNo: 'BINF22-015', order: 15 },
    { name: 'Rida Hussain', regNo: 'BINF22-016', order: 16 },
    { name: 'Hassan Malik', regNo: 'BINF22-017', order: 17 },
    { name: 'Nadia Awan', regNo: 'BINF22-018', order: 18 },
    { name: 'Faisal Khan', regNo: 'BINF22-019', order: 19 },
    { name: 'Maryam Zahid', regNo: 'BINF22-020', order: 20 },
    { name: 'Asad Butt', regNo: 'BINF22-021', order: 21 },
    { name: 'Laiba Riaz', regNo: 'BINF22-022', order: 22 },
    { name: 'Junaid Aslam', regNo: 'BINF22-023', order: 23 },
    { name: 'Mehwish Siddiqui', regNo: 'BINF22-024', order: 24 },
    { name: 'Kamran Aziz', regNo: 'BINF22-025', order: 25 },
    { name: 'Sobia Nawaz', regNo: 'BINF22-026', order: 26 },
    { name: 'Waqar Sheikh', regNo: 'BINF22-027', order: 27 },
    { name: 'Aroha Chaudhry', regNo: 'BINF22-028', order: 28 },
    { name: 'Mudassar Rafique', regNo: 'BINF22-029', order: 29 },
    { name: 'Zara Rehman', regNo: 'BINF22-030', order: 30 },
    { name: 'Imran Bajwa', regNo: 'BINF22-031', order: 31 },
    { name: 'Shiza Yousaf', regNo: 'BINF22-032', order: 32 },
    { name: 'Awais Cheema', regNo: 'BINF22-033', order: 33 },
    { name: 'Iqra Saeed', regNo: 'BINF22-034', order: 34 },
    { name: 'Talha Mirza', regNo: 'BINF22-035', order: 35 },
    { name: 'Sana Pervaiz', regNo: 'BINF22-036', order: 36 },
  ]
  
  for (const s of students) {
    const slug = s.name
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '')
    
    await prisma.student.upsert({
      where: { registrationNumber: s.regNo },
      update: {},
      create: {
        registrationNumber: s.regNo,
        fullName: s.name,
        slug: slug,
        displayOrder: s.order
      }
    })
  }
  console.log(`${students.length} student stubs created`)
  
  // ─────────────────────────────────────
  // 3. CREATE SITE SETTINGS
  // ─────────────────────────────────────
  const settings = [
    { key: 'site_title', value: "Batch '26 | BS Bioinformatics" },
    { key: 'site_description', value: 'Digital archive for BS Bioinformatics Batch 2022-2026' },
    { key: 'maintenance_mode', value: 'false' },
    { key: 'capsule_unlock_date', value: '2031-06-01' },
    { key: 'batch_size', value: '36' },
    { key: 'graduation_year', value: '2026' }
  ]
  
  for (const setting of settings) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting
    })
  }
  console.log('Site settings created')
  
  // ─────────────────────────────────────
  // 4. CREATE TIMELINE EVENTS (Placeholders)
  // ─────────────────────────────────────
  const timelineEvents = [
    { year: 2022, month: 9, title: 'Orientation Day', description: 'The beginning of everything. 36 strangers walked into the department.', order: 1 },
    { year: 2022, month: 11, title: 'First Lab Session', description: 'Our first hands-on computational biology lab.', order: 2 },
    { year: 2023, month: 3, title: 'First Department Trip', description: 'The trip that turned batchmates into friends.', order: 3 },
    { year: 2023, month: 12, title: 'Year 2 Symposium', description: 'First time presenting research in front of faculty.', order: 4 },
    { year: 2024, month: 9, title: 'Final Year Project Kickoff', description: 'The beginning of the most intense year.', order: 5 },
    { year: 2025, month: 3, title: 'Research Conference', description: 'We presented our work to the whole department.', order: 6 },
    { year: 2025, month: 12, title: 'Thesis Submission', description: 'Months of work, finally submitted.', order: 7 },
    { year: 2026, month: 5, title: 'Last Day of Classes', description: 'Bittersweet. We were ready, but we were not ready.', order: 8 },
    { year: 2026, month: 6, title: 'Graduation Day', description: 'Class of 2026. We actually made it.', order: 9 },
  ]
  
  for (const event of timelineEvents) {
    await prisma.timelineEvent.create({
      data: {
        year: event.year,
        month: event.month,
        title: event.title,
        description: event.description,
        displayOrder: event.order
      }
    })
  }
  console.log('Timeline events created')
  
  console.log('Seed complete!')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
```

---

## ADMIN CONTENT CHECKLIST

Use this checklist as you populate the site through the admin panel:

### Phase 1 Content Population Order:

**Week 1: Students**
```
□ All 36 student names and reg numbers (from seed)
□ Upload profile photo for each student
□ Fill short bio for each student (1-2 lines)
□ Fill future goal for each student
□ Upload cover photo (optional, can be batch photo)
```

**Week 2: Personality Content**
```
□ Favorite memory per student
□ Most used phrase per student  
□ Message to future self per student
□ Advice to juniors per student
```

**Week 3: Memories**
```
□ Year 1 memories (at least 5-8 cards)
□ Year 2 memories (at least 5-8 cards)
□ Year 3 memories (at least 5-8 cards)
□ Year 4 memories (at least 5-8 cards)
□ Tag relevant students in each memory
□ Add photos to each memory
```

**Week 4: Gallery**
```
□ Group photos (all years)
□ Trip photos
□ Lab photos
□ Event photos
□ Graduation photos
□ Set correct year and category for each
```

**Week 5: Timeline & Final**
```
□ Update timeline event descriptions
□ Add photos to timeline events
□ Test all pages
□ Test thoughts wall submission
□ Test guestbook submission
□ Announce to batch!
```

---

## PHOTO NAMING CONVENTIONS

Follow these EXACT naming conventions for Cloudinary:

```
Student Profile Photos:
  bioinfo26/students/profile/ahmed-khan.jpg
  bioinfo26/students/profile/fatima-malik.jpg
  [student-slug].jpg

Student Cover Photos:
  bioinfo26/students/covers/ahmed-khan.jpg

Memory Photos:
  bioinfo26/memories/2022/lab-night-001.jpg
  bioinfo26/memories/2022/lab-night-002.jpg
  bioinfo26/memories/[year]/[descriptive-name]-[number].jpg

Gallery Photos:
  bioinfo26/gallery/group/group-photo-2022.jpg
  bioinfo26/gallery/trips/islamabad-trip-2023.jpg
  bioinfo26/gallery/labs/genetics-lab-2024.jpg
  bioinfo26/gallery/events/symposium-2023.jpg
  bioinfo26/gallery/graduation/convocation-2026.jpg

Timeline:
  bioinfo26/timeline/orientation-2022.jpg
  bioinfo26/timeline/graduation-2026.jpg
```

---

## GOOGLE SPREADSHEET DATA COLLECTION

Before admin panel work, collect all student data in a Google Sheet:

### Sheet 1: Students
```
| Reg No      | Full Name      | Short Bio         | Future Goal     | Skills           |
|-------------|----------------|-------------------|-----------------|-----------------|
| BINF22-001  | Ahmed Khan     | Turning genomes.. | PhD in CompBio  | Python, R, ...   |
```

### Sheet 2: Personality
```
| Reg No      | Fav Memory     | Embarrassing Moment | Most Used Phrase | Advice to Juniors |
|-------------|----------------|---------------------|-----------------|-------------------|
| BINF22-001  | That 4AM night | Presented wrong data| "Just Google it" | Start FYP early  |
```

### Sheet 3: Social Links
```
| Reg No     | LinkedIn       | GitHub          | Email           |
|------------|----------------|-----------------|-----------------|
| BINF22-001 | /in/ahmed-khan | /ahmed-khan     | ahmed@email.com |
```

---

## PACKAGE.JSON SCRIPTS

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "db:push": "prisma db push",
    "db:migrate": "prisma migrate dev",
    "db:seed": "ts-node --compiler-options '{\"module\":\"CommonJS\"}' prisma/seed.ts",
    "db:studio": "prisma studio",
    "db:reset": "prisma migrate reset"
  }
}
```
