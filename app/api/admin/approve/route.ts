export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'
import { verifyAdminSession } from '../../../../lib/auth'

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
    const { type, id, action, reason } = body

    if (!type || !['memory', 'thought', 'guestbook', 'gallery'].includes(type)) {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid or missing content type' } },
        { status: 400 }
      )
    }

    if (!action || !['approve', 'reject'].includes(action)) {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid or missing action' } },
        { status: 400 }
      )
    }

    if (!id || typeof id !== 'string') {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid or missing id' } },
        { status: 400 }
      )
    }

    if (action === 'reject' && (!reason || typeof reason !== 'string' || reason.trim() === '')) {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: 'A rejection reason is required.' } },
        { status: 400 }
      )
    }

    const status = action === 'approve' ? 'APPROVED' : 'REJECTED'
    let updatedItem: any = null

    try {
      if (type === 'memory') {
        updatedItem = await prisma.memory.update({
          where: { id },
          data: {
            status,
            approvedById: action === 'approve' ? session.adminId : null,
            approvedAt: action === 'approve' ? new Date() : null,
            rejectedReason: action === 'reject' ? reason.trim() : null,
          },
        })
      } else if (type === 'thought') {
        updatedItem = await prisma.thoughtsWall.update({
          where: { id },
          data: {
            status,
            approvedAt: action === 'approve' ? new Date() : null,
            rejectedReason: action === 'reject' ? reason.trim() : null,
          },
        })
      } else if (type === 'guestbook') {
        updatedItem = await prisma.guestbookEntry.update({
          where: { id },
          data: {
            status,
            approvedAt: action === 'approve' ? new Date() : null,
            rejectedReason: action === 'reject' ? reason.trim() : null,
          },
        })
      } else if (type === 'gallery') {
        updatedItem = await prisma.galleryItem.update({
          where: { id },
          data: {
            status,
            approvedAt: action === 'approve' ? new Date() : null,
          },
        })
      }
    } catch (prismaError: any) {
      if (prismaError.code === 'P2025') {
        return NextResponse.json(
          { success: false, error: { code: 'NOT_FOUND', message: `Item of type ${type} with ID "${id}" was not found.` } },
          { status: 404 }
        )
      }
      throw prismaError
    }

    return NextResponse.json({
      success: true,
      message: `Content item ${action}ed successfully.`,
      data: updatedItem,
    })
  } catch (error: any) {
    console.error('POST /api/admin/approve error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
