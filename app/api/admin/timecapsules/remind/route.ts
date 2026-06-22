export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../../lib/prisma'
import { verifyAdminSession } from '../../../../../lib/auth'
import { sendCapsuleReminderEmail } from '../../../../../lib/email'

export async function POST(request: NextRequest) {
  try {
    const session = await verifyAdminSession()
    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Unauthorized access' } },
        { status: 401 }
      )
    }

    // 1. Get all active students
    const students = await prisma.student.findMany({
      where: { isActive: true },
    })

    // 2. Get all submitted time capsules
    const capsules = await prisma.timeCapsule.findMany({
      select: { studentId: true },
    })

    const submittedStudentIds = new Set(capsules.map((c) => c.studentId))

    // 3. Find students without capsules
    const studentsWithoutCapsule = students.filter(
      (student) => !submittedStudentIds.has(student.id)
    )

    let sentCount = 0

    // 4. Trigger reminder emails
    for (const student of studentsWithoutCapsule) {
      const socialLinks = student.socialLinks as any
      const email = socialLinks?.email || null

      if (email && email.trim() !== '') {
        await sendCapsuleReminderEmail(student)
        sentCount++
      }
    }

    return NextResponse.json({
      success: true,
      message: `Successfully sent time capsule reminders to ${sentCount} students.`,
      count: sentCount,
    })
  } catch (error: any) {
    console.error('POST /api/admin/timecapsules/remind error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
