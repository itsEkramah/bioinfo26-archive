export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'
import { verifyAdminSession } from '../../../../lib/auth'
import { timelineEventCreateSchema } from '../../../../lib/validators/timeline'
import { escapeHtml } from '../../../../lib/utils/escape'

export async function GET(request: NextRequest) {
  try {
    const session = await verifyAdminSession()
    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Unauthorized access' } },
        { status: 401 }
      )
    }

    const events = await prisma.timelineEvent.findMany({
      orderBy: [
        { year: 'asc' },
        { month: 'asc' },
        { displayOrder: 'asc' },
      ],
    })

    return NextResponse.json({
      success: true,
      data: events,
    })
  } catch (error: any) {
    console.error('GET /api/admin/timeline error:', error)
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
    const validation = timelineEventCreateSchema.safeParse(body)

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
      year,
      month,
      title,
      description,
      coverImage,
      eventDate,
      isPublished,
      displayOrder,
    } = validation.data

    // Escape HTML inputs for XSS prevention
    const escapedTitle = escapeHtml(title.trim())
    const escapedDescription = escapeHtml(description.trim())

    const newEvent = await prisma.timelineEvent.create({
      data: {
        year,
        month: month ?? null,
        title: escapedTitle,
        description: escapedDescription,
        coverImage: coverImage ?? null,
        eventDate: eventDate ? new Date(eventDate) : null,
        isPublished,
        displayOrder: displayOrder ?? null,
      },
    })

    return NextResponse.json({
      success: true,
      data: newEvent,
    }, { status: 201 })
  } catch (error: any) {
    console.error('POST /api/admin/timeline error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
