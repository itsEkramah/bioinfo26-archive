export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../../lib/prisma'
import { verifyAdminSession } from '../../../../../lib/auth'
import { thoughtUpdateSchema } from '../../../../../lib/validators/thought'
import { escapeHtml } from '../../../../../lib/utils/escape'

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
    const validation = thoughtUpdateSchema.safeParse(body)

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

    const existing = await prisma.thoughtsWall.findUnique({
      where: { id },
    })

    if (!existing) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Thought not found' } },
        { status: 404 }
      )
    }

    const updateData: any = { ...validation.data }
    
    // HTML Escape inputs if updated
    if (updateData.message) {
      updateData.message = escapeHtml(updateData.message.trim())
    }
    if (updateData.senderNamePublic) {
      updateData.senderNamePublic = escapeHtml(updateData.senderNamePublic.trim())
    }

    const updated = await prisma.thoughtsWall.update({
      where: { id },
      data: updateData,
    })

    return NextResponse.json({
      success: true,
      data: updated,
    })
  } catch (error: any) {
    console.error('PUT /api/admin/thoughts/[id] error:', error)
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
    const existing = await prisma.thoughtsWall.findUnique({
      where: { id },
    })

    if (!existing) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Thought not found' } },
        { status: 404 }
      )
    }

    await prisma.thoughtsWall.delete({
      where: { id },
    })

    return NextResponse.json({
      success: true,
      message: 'Thought deleted successfully',
    })
  } catch (error: any) {
    console.error('DELETE /api/admin/thoughts/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
