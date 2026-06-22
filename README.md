# BS Bioinformatics Batch 2022-2026 Digital Yearbook & Memory Archive

A modern, neobrutalist digital yearbook and scrapbook memory archive for the graduating batch of BS Bioinformatics (2022–2026). It contains student profiles (with a 2022 vs 2026 growth comparison slider), memories timeline, interactive gallery, thoughts sticky-notes wall, postcard guestbook, and a time capsule vault that unlocks in June 2031.

---

## 🚀 Features

- **Meet the Class**: Cards directory for all 36 graduates, featuring local search (name, skills, registration number, career goal) and dynamic profile detail pages.
- **Growth Arc Slider**: A custom interactive slider showing classmates "Then (2022)" vs "Now (2026)" photos side-by-side using CSS clipping.
- **Memories Timeline**: Historical record of events category filters (Trips, Labs, Graduation) sequenced by year and date.
- **Thoughts Wall**: Sticky notes collage wall with custom background colors where peers can leave messages (supports public anonymity).
- **Postcard Guestbook**: Custom congratulatory wish cards from teachers, faculty, juniors, and guests, with custom stamp photos and digital signatures.
- **Time Capsule Vault**: Secure submissions sealed and encrypted until June 1st, 2031. Email reminders automatically notify students who haven't submitted.
- **Admin Moderation Portal**: Central moderator queue with batch approvals for gallery pictures, memories, thoughts, guestbook wishes, and classmates directory editing.

---

## 🛠️ Local Setup Instructions

Follow these step-by-step instructions to get the project up and running on your local machine.

### Step 1: Prerequisites
Make sure you have the following installed on your system:
* **Node.js**: v18.x or v20.x is recommended.
* **npm**: (Node Package Manager, installed automatically with Node.js).
* *Note: Unlike production which is designed to run on PostgreSQL, local development uses **SQLite** by default (stored locally as `prisma/dev.db`), so you do NOT need a local PostgreSQL database running.*

### Step 2: Install Dependencies
Open your terminal in the project's root folder (`bioinfo26-archive`) and run:
```bash
npm install
```

### Step 3: Setup Environment Variables
1. Create a `.env` file in the root folder of the project. You can copy the template from `.env.example`:
   ```bash
   cp .env.example .env
   ```
2. Open the `.env` file and customize the variables. Here is the checklist of required environment variables:
   ```ini
   # Database Configuration
   # (Local SQLite uses the schema URL directly, but keep this variable for production/deployment)
   DATABASE_URL="postgresql://postgres:password@localhost:5432/bioinfo26?schema=public"

   # Cloudinary Integration (Required for uploading photos, signatures, voice notes)
   CLOUDINARY_CLOUD_NAME="your-cloudinary-name"
   CLOUDINARY_API_KEY="your-cloudinary-api-key"
   CLOUDINARY_API_SECRET="your-cloudinary-api-secret"
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloudinary-name"

   # Admin Authentication (Cookie Session Security)
   # Must be a secure random key of at least 32 characters
   ADMIN_JWT_SECRET="your-very-long-random-secret-key-at-least-32-chars"
   ADMIN_EMAIL="admin@bioinfo26.com"

   # Email Integration (Resend API for time capsule confirmations and reminders)
   RESEND_API_KEY="re_your_resend_api_key"

   # App Deployment URLs
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   NODE_ENV="development"

   # Vercel Cron Authentication Secret
   CRON_SECRET="your-secure-cron-secret-token"
   ```

### Step 4: Setup Database (Prisma)
With the `.env` configured, run the following commands to initialize and sync your local database:
1. **Generate Prisma Client:**
   ```bash
   npx prisma generate
   ```
2. **Synchronize Schema to SQLite:**
   Since local development utilizes SQLite, sync the database structure directly using:
   ```bash
   npx prisma db push
   ```
3. **Seed Database Data:**
   Seed the database with default admin credentials, student directory template records, default settings, and timeline events:
   ```bash
   npm run db:seed
   ```

### Step 5: Run the Development Server
Start the Next.js development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser to view the application.

---

## 🛡️ Administrative Content Guide

The administrator console is located at `/admin` (or `/admin/login` directly). 

### Default Admin Login Credentials (from Seed)
* **Email**: `admin@bioinfo26.com`
* **Password**: `changeme123!`

*(Note: You can configure custom admin settings or change credentials via your database tables if needed.)*

### 1. Classmates Directory (/admin/students)
- View a listing of all 36 students.
- Track biography completeness and photo uploads status indicators.
- Edit any classmate profile: upload first-year vs senior photos, configure social links, specify skills lists, add achievements, and update display sequences.

### 2. Moderation Queue (/admin/pending)
- Moderates guest submissions for the **Thoughts Wall**, **Guestbook**, and **Gallery**.
- Review message text, custom stamps, and digital signatures.
- Approve single items, reject with a reasons log, or select multiple items to execute batch approvals.

### 3. Memories Curation (/admin/memories)
- Add timeline memory stories with event dates, category labels, descriptions, and cover image uploads.
- Tag specific classmate profiles to link them to their respective profiles automatically.

### 4. Bulk Gallery Upload (/admin/gallery)
- Select multiple photos at once.
- Pick category tags (e.g. Trips, Labs), select the academic year, and hit upload to upload in batch to Cloudinary and insert records.

### 5. Time Capsule Audit (/admin/timecapsules)
- Audit which class members have submitted their time capsules.
- **Message contents and attachments remain securely locked and hidden.**
- Click **"Send Reminders"** to trigger a batch email warning to all classmates who have not sealed their capsules yet.

---

## 📦 Deployment on Vercel

When deploying to Vercel, the configuration in `vercel.json` overrides the build process and registers the scheduled cron tasks:
- **Build Command**: `npx prisma generate && next build`
- **Capsule Unlock Cron Job**: Triggers daily checker on June 1st annually to unlock capsule contents.
