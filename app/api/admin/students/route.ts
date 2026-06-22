export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '../../../../lib/prisma'
import { verifyAdminSession } from '../../../../lib/auth'
import { studentCreateSchema } from '../../../../lib/validators/student'

export async function GET(request: NextRequest) {
  try {
    const session = await verifyAdminSession()
    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Unauthorized access' } },
        { status: 401 }
      )
    }

    const students = await prisma.student.findMany({
      orderBy: {
        displayOrder: 'asc',
      },
    })

    const formattedStudents = students.map((s) => ({
      ...s,
      skills: Array.isArray(s.skills) ? s.skills : [],
      achievements: Array.isArray(s.achievements) ? s.achievements : [],
    }))

    return NextResponse.json({
      success: true,
      data: formattedStudents,
    })
  } catch (error: any) {
    console.error('GET /api/admin/students error:', error)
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
    const validation = studentCreateSchema.safeParse(body)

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

    const { fullName, registrationNumber, slug, displayOrder } = validation.data

    // Generate slug from fullName if not provided
    const studentSlug = slug || fullName
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '')

    // Check uniqueness
    const existing = await prisma.student.findFirst({
      where: {
        OR: [
          { registrationNumber },
          { slug: studentSlug }
        ]
      }
    })

    if (existing) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'CONFLICT',
            message: 'A student with this registration number or slug already exists',
          },
        },
        { status: 409 }
      )
    }

    // Determine display order if not provided
    let finalOrder = displayOrder
    if (finalOrder === undefined) {
      const maxOrderStudent = await prisma.student.findFirst({
        orderBy: { displayOrder: 'desc' }
      })
      finalOrder = maxOrderStudent ? (maxOrderStudent.displayOrder || 0) + 1 : 1
    }

    // Setup temporary default login PIN (last 4 digits of the registration number)
    const pin = registrationNumber.slice(-4)
    const pinHash = await bcrypt.hash(pin, 12)

    const newStudent = await prisma.student.create({
      data: {
        fullName,
        registrationNumber,
        slug: studentSlug,
        displayOrder: finalOrder,
        tempPin: pinHash,
      },
    })

    return NextResponse.json({
      success: true,
      data: newStudent,
    }, { status: 201 })
  } catch (error: any) {
    console.error('POST /api/admin/students error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
