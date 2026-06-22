export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'
import { verifyAdminSession } from '../../../../lib/auth'

export async function GET(request: NextRequest) {
  try {
    const session = await verifyAdminSession()
    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Unauthorized access' } },
        { status: 401 }
      )
    }

    const capsules = await prisma.timeCapsule.findMany({
      select: {
        id: true,
        studentId: true,
        unlockDate: true,
        emailReminderSent: true,
        reminderSentAt: true,
        isUnlocked: true,
        unlockedAt: true,
        createdAt: true,
        student: {
          select: {
            id: true,
            fullName: true,
            slug: true,
            registrationNumber: true,
            profilePhoto: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    const totalStudents = await prisma.student.count({
      where: { isActive: true },
    })

    return NextResponse.json({
      success: true,
      data: {
        totalStudents,
        submittedCount: capsules.length,
        capsules,
      },
    })
  } catch (error: any) {
    console.error('GET /api/admin/timecapsules error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
