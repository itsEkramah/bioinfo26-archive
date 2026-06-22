export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const limit = parseInt(searchParams.get('limit') || '36')
    const offset = parseInt(searchParams.get('offset') || '0')

    const where: any = {
      isActive: true,
    }

    if (search) {
      where.fullName = {
        contains: search,
      }
    }

    const [students, total] = await Promise.all([
      prisma.student.findMany({
        where,
        select: {
          id: true,
          slug: true,
          fullName: true,
          registrationNumber: true,
          shortBio: true,
          profilePhoto: true,
          futureGoal: true,
          skills: true,
          displayOrder: true,
        },
        orderBy: {
          displayOrder: 'asc',
        },
        skip: offset,
        take: limit,
      }),
      prisma.student.count({ where }),
    ])

    const formattedStudents = students.map((student) => ({
      ...student,
      skills: Array.isArray(student.skills) ? student.skills : [],
    }))

    return NextResponse.json({
      success: true,
      data: formattedStudents,
      total,
    })
  } catch (error: any) {
    console.error('GET /api/students error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
