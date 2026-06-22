export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params

    const student = await prisma.student.findUnique({
      where: {
        slug,
        isActive: true,
      },
      select: {
        id: true,
        slug: true,
        fullName: true,
        registrationNumber: true,
        profilePhoto: true,
        firstYearPhoto: true,
        coverPhoto: true,
        shortBio: true,
        fullBio: true,
        favoriteMemory: true,
        mostEmbarrassingMoment: true,
        mostUsedPhrase: true,
        adviceToJuniors: true,
        messageToFutureSelf: true,
        bestFriendTag: true,
        futureGoal: true,
        skills: true,
        socialLinks: true,
        achievements: true,
        displayOrder: true,
        createdAt: true,
        updatedAt: true,
      },
    })

    if (!student) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Student not found' } },
        { status: 404 }
      )
    }

    const formattedStudent = {
      ...student,
      skills: Array.isArray(student.skills) ? student.skills : [],
      achievements: Array.isArray(student.achievements) ? student.achievements : [],
    }

    return NextResponse.json({
      success: true,
      data: formattedStudent,
    })
  } catch (error: any) {
    console.error('GET /api/students/[slug] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
