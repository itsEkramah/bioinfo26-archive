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

    const [
      totalStudents,
      filledStudents,
      photoStudents,
      totalMemories,
      pendingMemories,
      approvedMemories,
      totalGallery,
      pendingGallery,
      totalThoughts,
      pendingThoughts,
      approvedThoughts,
      totalGuestbook,
      pendingGuestbook,
      approvedGuestbook,
      submittedTimeCapsules,
    ] = await Promise.all([
      prisma.student.count({ where: { isActive: true } }),
      prisma.student.count({
        where: {
          isActive: true,
          AND: [
            { shortBio: { not: null } },
            { shortBio: { not: '' } },
          ],
        },
      }),
      prisma.student.count({
        where: {
          isActive: true,
          AND: [
            { profilePhoto: { not: null } },
            { profilePhoto: { not: '' } },
          ],
        },
      }),
      prisma.memory.count(),
      prisma.memory.count({ where: { status: 'PENDING' } }),
      prisma.memory.count({ where: { status: 'APPROVED' } }),
      prisma.galleryItem.count(),
      prisma.galleryItem.count({ where: { status: 'PENDING' } }),
      prisma.thoughtsWall.count(),
      prisma.thoughtsWall.count({ where: { status: 'PENDING' } }),
      prisma.thoughtsWall.count({ where: { status: 'APPROVED' } }),
      prisma.guestbookEntry.count(),
      prisma.guestbookEntry.count({ where: { status: 'PENDING' } }),
      prisma.guestbookEntry.count({ where: { status: 'APPROVED' } }),
      prisma.timeCapsule.count(),
    ])

    return NextResponse.json({
      success: true,
      data: {
        students: {
          total: totalStudents,
          filled: filledStudents,
          photoUploaded: photoStudents,
        },
        memories: {
          total: totalMemories,
          pending: pendingMemories,
          approved: approvedMemories,
        },
        gallery: {
          total: totalGallery,
          pending: pendingGallery,
        },
        thoughts: {
          total: totalThoughts,
          pending: pendingThoughts,
          approved: approvedThoughts,
        },
        guestbook: {
          total: totalGuestbook,
          pending: pendingGuestbook,
          approved: approvedGuestbook,
        },
        timeCapsules: {
          submitted: submittedTimeCapsules,
          total: totalStudents,
        },
      },
    })
  } catch (error: any) {
    console.error('GET /api/admin/dashboard error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
