export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const yearStr = searchParams.get('year')
    const limit = parseInt(searchParams.get('limit') || '20', 10)
    const offset = parseInt(searchParams.get('offset') || '0', 10)

    const where: any = {
      status: 'APPROVED',
    }

    if (category) {
      where.category = category
    }

    if (yearStr) {
      const year = parseInt(yearStr, 10)
      if (!isNaN(year)) {
        where.year = year
      }
    }

    const [items, total] = await Promise.all([
      prisma.galleryItem.findMany({
        where,
        orderBy: {
          uploadedAt: 'desc',
        },
        skip: offset,
        take: limit,
      }),
      prisma.galleryItem.count({ where }),
    ])

    return NextResponse.json({
      success: true,
      data: items,
      total,
      hasMore: offset + limit < total,
    })
  } catch (error: any) {
    console.error('GET /api/gallery error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
