import { PrismaClient } from '@prisma/client'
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
  // ─────────────────────────────────────
  const students = [
    { regNo: '4282213001', name: 'QASIM QAYYUM', order: 1 },
    { regNo: '4282213002', name: 'ASMA AHMED', order: 2 },
    { regNo: '4282213003', name: 'ALI ABBAS', order: 3 },
    { regNo: '4282213004', name: 'MUHAMMAD TALHA SALEEM', order: 4 },
    { regNo: '4282213005', name: 'DAYYAN SAJID', order: 5 },
    { regNo: '4282213006', name: 'ASMA RAZA', order: 6 },
    { regNo: '4282213007', name: 'HUSSUN BANO', order: 7 },
    { regNo: '4282213008', name: 'ASAD ALI', order: 8 },
    { regNo: '4282213009', name: 'SYEDA ADEEN FATIMA', order: 9 },
    { regNo: '4282213010', name: 'UMAIMA MALIK', order: 10 },
    { regNo: '4282213012', name: 'RAJAB ALI', order: 11 },
    { regNo: '4282213013', name: 'SUBHA RANA', order: 12 },
    { regNo: '4282213014', name: 'SAMAN AYUB', order: 13 },
    { regNo: '4282213015', name: 'SABOORA MAHMOOD', order: 14 },
    { regNo: '4282213016', name: 'M Jawad Noor', order: 15 },
    { regNo: '4282213017', name: 'HAFIZ ALI HASSAN', order: 16 },
    { regNo: '4282213020', name: 'WAREESHA KHALID', order: 17 },
    { regNo: '4282213021', name: 'MISHAL TARIQ', order: 18 },
    { regNo: '4282213025', name: 'MINAAL BINTE SAEED', order: 19 },
    { regNo: '4282213027', name: 'JAVARIA SAFDAR', order: 20 },
    { regNo: '4282213029', name: 'NASARULLAH .', order: 21 },
    { regNo: '4282213030', name: 'MENAHIL IRSHAD', order: 22 },
    { regNo: '4282213032', name: 'HAMNA AHSAN', order: 23 },
    { regNo: '4282213034', name: 'TAYYAB UR RAHMAN KHAN', order: 24 },
    { regNo: '4282213036', name: 'TAHA JAVED', order: 25 },
    { regNo: '4282213037', name: 'SAMEED AMJAD', order: 26 },
    { regNo: '4282213038', name: 'IQRA KOUSER', order: 27 },
    { regNo: '4282213040', name: 'MUHAMMAD EKRAMAH', order: 28 },
    { regNo: '4282213044', name: 'PARAS SIDDIQUI', order: 29 },
    { regNo: '4282213045', name: 'GHULAM MUJTABA ALIAS USAMA', order: 30 },
    { regNo: '4282213046', name: 'RAJA MUHAMMAD ABUBAKAR', order: 31 },
    { regNo: '4282213047', name: 'SHALEENA FAWAD', order: 32 },
    { regNo: '4282213049', name: 'HAMNA ATTIQ', order: 33 },
    { regNo: '4282213051', name: 'KIRAN RAZA', order: 34 },
    { regNo: '4282213052', name: 'ASAD IMAM', order: 35 },
    { regNo: '4282213055', name: 'LOVIZA SYED', order: 36 }
  ]
  
  for (const s of students) {
    const slug = s.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    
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
  console.log(`${students.length} student profiles created`)
  
  // ─────────────────────────────────────
  // 3. CREATE SITE SETTINGS
  // ─────────────────────────────────────
  const settings = [
    { key: 'site_title', value: "Batch '26 | BS Bioinformatics" },
    { key: 'site_description', value: 'Digital archive for BS Bioinformatics Batch 2022-2026' },
    { key: 'maintenance_mode', value: 'false' },
    { key: 'capsule_unlock_date', value: '2031-07-15' },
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
  // 4. CREATE TIMELINE EVENTS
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
  
  // Clean up existing timeline events to avoid duplication on re-seeding
  await prisma.timelineEvent.deleteMany({})
  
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
