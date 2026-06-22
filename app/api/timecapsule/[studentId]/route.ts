export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { studentId: string } }
) {
  try {
    const { studentId } = params

    // Lookup student by ID or slug
    const student = await prisma.student.findFirst({
      where: {
        OR: [
          { id: studentId },
          { slug: studentId },
        ],
      },
    })

    if (!student) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Student profile not found' } },
        { status: 404 }
      )
    }

    const capsule = await prisma.timeCapsule.findUnique({
      where: { studentId: student.id },
      include: {
        student: {
          select: {
            fullName: true,
            slug: true,
            profilePhoto: true,
          },
        },
      },
    })

    if (!capsule) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Time capsule not sealed yet' } },
        { status: 404 }
      )
    }

    const now = new Date()
    const isPastUnlock = now >= new Date(capsule.unlockDate)
    const canRead = capsule.isUnlocked && isPastUnlock

    if (canRead) {
      return NextResponse.json({
        success: true,
        data: {
          id: capsule.id,
          studentId: capsule.studentId,
          student: capsule.student,
          title: capsule.title,
          message: capsule.message,
          voiceNoteUrl: capsule.voiceNoteUrl,
          attachmentUrls: capsule.attachmentUrls,
          unlockDate: capsule.unlockDate,
          isUnlocked: true,
          sealed: false,
        },
      })
    } else {
      // Return status metadata only
      return NextResponse.json({
        success: true,
        data: {
          studentId: capsule.studentId,
          student: capsule.student,
          unlockDate: capsule.unlockDate,
          isUnlocked: false,
          sealed: true,
        },
      })
    }
  } catch (error: any) {
    console.error('GET /api/timecapsule/[studentId] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
