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
    const memory = await prisma.memory.findUnique({
      where: { id },
    })

    if (!memory) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Memory not found' } },
        { status: 404 }
      )
    }

    const updated = await prisma.memory.update({
      where: { id },
      data: {
        status: 'APPROVED',
        approvedById: session.adminId,
        approvedAt: new Date(),
        rejectedReason: null,
      },
    })

    return NextResponse.json({
      success: true,
      data: updated,
    })
  } catch (error: any) {
    console.error('POST /api/admin/memories/[id]/approve error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
