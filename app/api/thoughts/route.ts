export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'
import { rateLimit } from '../../../lib/rateLimit'
import { thoughtCreateSchema } from '../../../lib/validators/thought'
import { escapeHtml } from '../../../lib/utils/escape'

export async function GET(request: NextRequest) {
  try {
    const thoughts = await prisma.thoughtsWall.findMany({
      where: {
        status: 'APPROVED',
      },
      select: {
        id: true,
        message: true,
        noteColor: true,
        senderNamePublic: true,
        isAnonymousToPublic: true,
        receiverId: true,
        receiver: {
          select: {
            fullName: true,
            slug: true,
            profilePhoto: true,
          },
        },
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    const formatted = thoughts.map((t) => ({
      id: t.id,
      message: t.message,
      noteColor: t.noteColor,
      senderNamePublic: t.isAnonymousToPublic ? null : t.senderNamePublic,
      isAnonymousToPublic: t.isAnonymousToPublic,
      receiver: t.receiver,
      createdAt: t.createdAt,
    }))

    return NextResponse.json({
      success: true,
      data: formatted,
    })
  } catch (error: any) {
    console.error('GET /api/thoughts error:', error)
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
    const ip = (request.headers.get('x-forwarded-for') || '127.0.0.1').split(',')[0].trim()
    
    // Rate limit: 3 per IP per day (24 hours) - relaxed to 100 in development
    const isDev = process.env.NODE_ENV === 'development'
    const limitCount = isDev ? 100 : 3
    const { allowed } = rateLimit(ip, 'submit_thought', limitCount, 24 * 60 * 60 * 1000)
    if (!allowed) {
      return NextResponse.json(
        {
          success: false,
          error: { code: 'RATE_LIMITED', message: `Rate limit exceeded. Max ${limitCount} thoughts per day.` },
        },
        { status: 429 }
      )
    }

    const body = await request.json()
    const validation = thoughtCreateSchema.safeParse(body)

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

    const { message, senderNamePublic, isAnonymousToPublic, receiverId, senderId, noteColor } = validation.data

    // Escape inputs to prevent XSS
    const escapedMessage = escapeHtml(message.trim())
    const escapedSenderName = senderNamePublic ? escapeHtml(senderNamePublic.trim()) : null

    // If receiverId is provided, verify it exists
    if (receiverId) {
      const receiverExists = await prisma.student.findUnique({
        where: { id: receiverId },
      })
      if (!receiverExists) {
        return NextResponse.json(
          { success: false, error: { code: 'VALIDATION_ERROR', message: 'Target receiver student not found' } },
          { status: 400 }
        )
      }
    }

    // If senderId is provided, verify it exists
    if (senderId) {
      const senderExists = await prisma.student.findUnique({
        where: { id: senderId },
      })
      if (!senderExists) {
        return NextResponse.json(
          { success: false, error: { code: 'VALIDATION_ERROR', message: 'Sender student not found' } },
          { status: 400 }
        )
      }
    }

    const newThought = await prisma.thoughtsWall.create({
      data: {
        message: escapedMessage,
        senderNamePublic: escapedSenderName,
        isAnonymousToPublic,
        noteColor,
        receiverId: receiverId || null,
        senderId: senderId || null,
        status: 'PENDING', // Default to pending moderation
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Your thought has been submitted and will appear after admin approval.',
      data: { id: newThought.id },
    })
  } catch (error: any) {
    console.error('POST /api/thoughts error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
