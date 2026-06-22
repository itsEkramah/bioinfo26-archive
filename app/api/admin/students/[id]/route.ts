export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../../lib/prisma'
import { verifyAdminSession } from '../../../../../lib/auth'
import { studentUpdateSchema } from '../../../../../lib/validators/student'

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
    const student = await prisma.student.findUnique({
      where: { id },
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
    console.error('GET /api/admin/students/[id] error:', error)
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
    const validation = studentUpdateSchema.safeParse(body)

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

    // Check student existence
    const student = await prisma.student.findUnique({
      where: { id }
    })

    if (!student) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Student not found' } },
        { status: 404 }
      )
    }

    const updatedStudent = await prisma.student.update({
      where: { id },
      data: validation.data as any,
    })

    const formattedStudent = {
      ...updatedStudent,
      skills: Array.isArray(updatedStudent.skills) ? updatedStudent.skills : [],
      achievements: Array.isArray(updatedStudent.achievements) ? updatedStudent.achievements : [],
    }

    return NextResponse.json({
      success: true,
      data: formattedStudent,
    })
  } catch (error: any) {
    console.error('PUT /api/admin/students/[id] error:', error)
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
    const student = await prisma.student.findUnique({
      where: { id }
    })

    if (!student) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Student not found' } },
        { status: 404 }
      )
    }

    // Soft delete: set isActive to false
    const softDeletedStudent = await prisma.student.update({
      where: { id },
      data: { isActive: false },
    })

    return NextResponse.json({
      success: true,
      message: 'Student record soft-deleted successfully',
      data: softDeletedStudent,
    })
  } catch (error: any) {
    console.error('DELETE /api/admin/students/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
