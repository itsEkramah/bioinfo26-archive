export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

export async function GET() {
  try {
    const photos = await prisma.groupPhoto.findMany({
      orderBy: {
        year: 'asc',
      },
    })
    return NextResponse.json({
      success: true,
      data: photos,
    })
  } catch (error: any) {
    console.error('GET /api/group-photos error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
