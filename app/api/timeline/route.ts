export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const events = await prisma.timelineEvent.findMany({
      where: {
        isPublished: true,
      },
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
    console.error('GET /api/timeline error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
