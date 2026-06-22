export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../../lib/prisma'
import { verifyAdminSession } from '../../../../../lib/auth'
import { memoryUpdateSchema } from '../../../../../lib/validators/memory'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await verifyAdminSession()
    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Unauthorized access' } },
        { status: 401 }
      )
    }

    const { id } = params
    const memory = await prisma.memory.findUnique({
      where: { id },
      include: {
        students: {
          include: {
            student: {
              select: {
                id: true,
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
        { success: false, error: { code: 'NOT_FOUND', message: 'Memory not found' } },
        { status: 404 }
      )
    }

    const { students, ...rest } = memory
    const formatted = {
      ...rest,
      students: students.map((sm) => sm.student),
    }

    return NextResponse.json({
      success: true,
      data: formatted,
    })
  } catch (error: any) {
    console.error('GET /api/admin/memories/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await verifyAdminSession()
    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Unauthorized access' } },
        { status: 401 }
      )
    }

    const { id } = params
    const body = await request.json()
    const validation = memoryUpdateSchema.safeParse(body)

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

    const { studentIds, eventDate, ...data } = validation.data

    try {
      const updatedMemory = await prisma.$transaction(async (tx) => {
        const existing = await tx.memory.findUnique({
          where: { id },
        })

        if (!existing) {
          throw new Error('NOT_FOUND')
        }

        // Prepare updates
        const updateData: any = { ...data }
        if (eventDate !== undefined) {
          updateData.eventDate = eventDate ? new Date(eventDate) : null
        }

        // Update student links if provided
        if (studentIds !== undefined) {
          await tx.studentMemory.deleteMany({
            where: { memoryId: id },
          })
          if (studentIds.length > 0) {
            await tx.studentMemory.createMany({
              data: studentIds.map((studentId) => ({
                studentId,
                memoryId: id,
              })),
            })
          }
        }

        // Perform the update
        const mem = await tx.memory.update({
          where: { id },
          data: updateData,
          include: {
            students: {
              include: {
                student: {
                  select: {
                    id: true,
                    fullName: true,
                    slug: true,
                    profilePhoto: true,
                  },
                },
              },
            },
          },
        })

        return mem
      })

      const { students, ...rest } = updatedMemory
      const formatted = {
        ...rest,
        students: students.map((sm) => sm.student),
      }

      return NextResponse.json({
        success: true,
        data: formatted,
      })
    } catch (txError: any) {
      if (txError.message === 'NOT_FOUND') {
        return NextResponse.json(
          { success: false, error: { code: 'NOT_FOUND', message: 'Memory not found' } },
          { status: 404 }
        )
      }
      throw txError
    }
  } catch (error: any) {
    console.error('PUT /api/admin/memories/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await verifyAdminSession()
    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Unauthorized access' } },
        { status: 401 }
      )
    }

    const { id } = params

    try {
      await prisma.$transaction(async (tx) => {
        const existing = await tx.memory.findUnique({
          where: { id },
        })

        if (!existing) {
          throw new Error('NOT_FOUND')
        }

        // Delete associated StudentMemory records
        await tx.studentMemory.deleteMany({
          where: { memoryId: id },
        })

        // Unlink associated GalleryItem records
        await tx.galleryItem.updateMany({
          where: { memoryId: id },
          data: { memoryId: null },
        })

        // Delete the memory itself
        await tx.memory.delete({
          where: { id },
        })
      })

      return NextResponse.json({
        success: true,
        message: 'Memory deleted successfully',
      })
    } catch (txError: any) {
      if (txError.message === 'NOT_FOUND') {
        return NextResponse.json(
          { success: false, error: { code: 'NOT_FOUND', message: 'Memory not found' } },
          { status: 404 }
        )
      }
      throw txError
    }
  } catch (error: any) {
    console.error('DELETE /api/admin/memories/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
