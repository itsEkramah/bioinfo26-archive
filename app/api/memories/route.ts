export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const year = searchParams.get('year') ? parseInt(searchParams.get('year')!) : null
    const category = searchParams.get('category') || ''
    const limit = parseInt(searchParams.get('limit') || '12')
    const offset = parseInt(searchParams.get('offset') || '0')

    const where: any = {
      status: 'APPROVED',
    }

    if (year !== null && !isNaN(year)) {
      where.year = year
    }

    if (category) {
      where.category = category
    }

    const [memories, total] = await Promise.all([
      prisma.memory.findMany({
        where,
        include: {
          students: {
            include: {
              student: {
                select: {
                  fullName: true,
                  slug: true,
                  profilePhoto: true,
                },
              },
            },
          },
        },
        orderBy: {
          eventDate: 'desc',
        },
        skip: offset,
        take: limit,
      }),
      prisma.memory.count({ where }),
    ])

    // Flatten nested students structure for simpler client usage
    const formattedMemories = memories.map((memory) => {
      const { students, ...rest } = memory
      return {
        ...rest,
        students: students.map((sm) => sm.student),
      }
    })

    return NextResponse.json({
      success: true,
      data: formattedMemories,
      total,
      hasMore: offset + limit < total,
    })
  } catch (error: any) {
    console.error('GET /api/memories error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
