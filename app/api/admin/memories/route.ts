export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'
import { verifyAdminSession } from '../../../../lib/auth'
import { memoryCreateSchema } from '../../../../lib/validators/memory'

export async function GET(request: NextRequest) {
  try {
    const session = await verifyAdminSession()
    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Unauthorized access' } },
        { status: 401 }
      )
    }

    const memories = await prisma.memory.findMany({
      include: {
        students: {
          include: {
            student: {
              select: {
                id: true,
                fullName: true,
                slug: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    const formatted = memories.map((memory) => {
      const { students, ...rest } = memory
      return {
        ...rest,
        students: students.map((sm) => sm.student),
      }
    })

    return NextResponse.json({
      success: true,
      data: formatted,
    })
  } catch (error: any) {
    console.error('GET /api/admin/memories error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await verifyAdminSession()
    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Unauthorized access' } },
        { status: 401 }
      )
    }

    const body = await request.json()
    const validation = memoryCreateSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: validation.error.issues[0].message,
          },
        },
        { status: 400 }
      )
    }

    const {
      title,
      description,
      year,
      category,
      coverImage,
      images = [],
      tags = [],
      studentIds = [],
      eventDate,
    } = validation.data

    // Create memory and link students in a transaction
    const newMemory = await prisma.$transaction(async (tx) => {
      const mem = await tx.memory.create({
        data: {
          title,
          description,
          year,
          category,
          coverImage,
          images,
          tags,
          eventDate: eventDate ? new Date(eventDate) : null,
          status: 'APPROVED', // Admin uploads are approved by default
          approvedById: session.adminId,
          approvedAt: new Date(),
        },
      })

      // Link student references
      if (studentIds.length > 0) {
        await tx.studentMemory.createMany({
          data: studentIds.map((studentId) => ({
            studentId,
            memoryId: mem.id,
          })),
        })
      }

      return mem
    })

    return NextResponse.json({
      success: true,
      data: newMemory,
    }, { status: 201 })
  } catch (error: any) {
    console.error('POST /api/admin/memories error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
