export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../../../lib/prisma'
import { verifyAdminSession } from '../../../../../../lib/auth'

export async function POST(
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
    const existing = await prisma.guestbookEntry.findUnique({
      where: { id },
    })

    if (!existing) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Guestbook entry not found' } },
        { status: 404 }
      )
    }

    let rejectedReason = ''
    try {
      const body = await request.json()
      rejectedReason = body.rejectedReason
    } catch (e) {}

    if (!rejectedReason || typeof rejectedReason !== 'string' || rejectedReason.trim() === '') {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'A rejection reason is required.',
          },
        },
        { status: 400 }
      )
    }

    const updated = await prisma.guestbookEntry.update({
      where: { id },
      data: {
        status: 'REJECTED',
        rejectedReason: rejectedReason.trim(),
        approvedAt: null,
      },
    })

    return NextResponse.json({
      success: true,
      data: updated,
    })
  } catch (error: any) {
    console.error('POST /api/admin/guestbook/[id]/reject error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
