export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'
import { timeCapsuleCreateSchema } from '../../../lib/validators/timecapsule'
import { uploadToCloudinary } from '../../../lib/cloudinary'
import { sendCapsuleConfirmationEmail } from '../../../lib/email'
import { escapeHtml } from '../../../lib/utils/escape'
import { rateLimit } from '../../../lib/rateLimit'

export async function POST(request: NextRequest) {
  try {
    const ip = (request.headers.get('x-forwarded-for') || '127.0.0.1').split(',')[0].trim()
    const limit = process.env.NODE_ENV === 'development' ? 100 : 3
    const { allowed } = rateLimit(ip, 'submit_timecapsule', limit, 24 * 60 * 60 * 1000)
    if (!allowed) {
      return NextResponse.json(
        {
          success: false,
          error: { code: 'RATE_LIMITED', message: `Rate limit exceeded. Max ${limit} time capsule submissions per day.` },
        },
        { status: 429 }
      )
    }

    const formData = await request.formData()
    
    const studentId = formData.get('studentId')?.toString() || ''
    const title = formData.get('title')?.toString() || null
    const message = formData.get('message')?.toString() || ''
    const futureGoal = formData.get('futureGoal')?.toString() || null
    const isPublicEntry = formData.get('isPublic')
    
    // Parse isPublic as boolean or string
    let isPublic = false
    if (isPublicEntry === 'true') {
      isPublic = true
    }

    // Zod validation
    const validation = timeCapsuleCreateSchema.safeParse({
      studentId,
      title,
      message: message || null,
      futureGoal: futureGoal || null,
      isPublic,
    })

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

    // Verify student exists
    const student = await prisma.student.findUnique({
      where: { id: studentId },
    })

    if (!student || !student.isActive) {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: 'Student not found or inactive' } },
        { status: 400 }
      )
    }

    // Verify student hasn't submitted a capsule yet
    const existing = await prisma.timeCapsule.findUnique({
      where: { studentId },
    })

    if (existing) {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: 'You have already sealed a time capsule' } },
        { status: 400 }
      )
    }

    // Handle voice note and attachment uploads if provided
    let voiceNoteUrl: string | null = null
    const voiceNoteFile = formData.get('voiceNote')
    if (voiceNoteFile && voiceNoteFile instanceof File) {
      // Validate type is audio and size <= 5MB
      if (!voiceNoteFile.type.startsWith('audio/') && 
          !/\.(mp3|wav|m4a|ogg|webm|aac)$/i.test(voiceNoteFile.name)) {
        return NextResponse.json(
          { success: false, error: { code: 'VALIDATION_ERROR', message: 'Voice note must be a valid audio file' } },
          { status: 400 }
        )
      }
      if (voiceNoteFile.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { success: false, error: { code: 'VALIDATION_ERROR', message: 'Voice note must be under 5MB' } },
          { status: 400 }
        )
      }

      const voiceBuffer = Buffer.from(await voiceNoteFile.arrayBuffer())
      voiceNoteUrl = await uploadToCloudinary(voiceBuffer, 'timecapsules/voice', `voice-${studentId}`)
    }

    let attachmentUrls: string[] = []
    const attachmentFile = formData.get('attachment')
    if (attachmentFile && attachmentFile instanceof File) {
      // Validate size <= 5MB
      if (attachmentFile.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { success: false, error: { code: 'VALIDATION_ERROR', message: 'Attachment file must be under 5MB' } },
          { status: 400 }
        )
      }

      const attachBuffer = Buffer.from(await attachmentFile.arrayBuffer())
      const uniqueId = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
      const attachUrl = await uploadToCloudinary(attachBuffer, 'timecapsules/attachments', `attach-${studentId}-${uniqueId}`)
      attachmentUrls = [attachUrl]
    }

    // Escape message, title, and futureGoal to prevent XSS
    const escapedMessage = message ? escapeHtml(message.trim()) : null
    const escapedTitle = title ? escapeHtml(title.trim()) : null
    const escapedGoal = futureGoal ? escapeHtml(futureGoal.trim()) : null

    // Create time capsule and update student's futureGoal within transaction
    const { capsule: newCapsule, student: updatedStudent } = await prisma.$transaction(async (tx) => {
      const capsule = await tx.timeCapsule.create({
        data: {
          studentId,
          message: escapedMessage || (escapedGoal ? `My 2031 Goal: ${escapedGoal}` : 'Locked memory'),
          title: escapedTitle,
          isPublic,
          voiceNoteUrl,
          attachmentUrls,
          unlockDate: new Date('2031-07-15T00:00:00Z'),
          isUnlocked: false,
        },
      })

      let studentRec = student
      if (escapedGoal) {
        studentRec = await tx.student.update({
          where: { id: studentId },
          data: { futureGoal: escapedGoal },
        })
      }

      return { capsule, student: studentRec }
    }, {
      timeout: 30000 // 30 seconds timeout to handle dev server cold starts and slow SQL compilation on Windows
    })

    // Trigger async confirmation email send via Resend
    await sendCapsuleConfirmationEmail(updatedStudent, newCapsule)

    return NextResponse.json({
      success: true,
      message: 'Your time capsule has been sealed. See you in 2031!',
    }, { status: 201 })
  } catch (error: any) {
    console.error('POST /api/timecapsule error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
