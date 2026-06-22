export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    const memory = await prisma.memory.findFirst({
      where: {
        id,
        status: 'APPROVED',
      },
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
    })

    if (!memory) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Memory not found or not approved' } },
        { status: 404 }
      )
    }

    const { students, ...rest } = memory
    const formattedMemory = {
      ...rest,
      students: students.map((sm) => sm.student),
    }

    return NextResponse.json({
      success: true,
      data: formattedMemory,
    })
  } catch (error: any) {
    console.error('GET /api/memories/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
