export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'
import { rateLimit } from '../../../lib/rateLimit'
import { guestbookCreateSchema } from '../../../lib/validators/guestbook'
import { uploadToCloudinary } from '../../../lib/cloudinary'
import { validateUploadFile } from '../../../lib/validators/upload'
import { escapeHtml } from '../../../lib/utils/escape'

export async function GET(request: NextRequest) {
  try {
    const entries = await prisma.guestbookEntry.findMany({
      where: {
        status: 'APPROVED',
      },
      select: {
        id: true,
        name: true,
        role: true,
        institution: true,
        message: true,
        photoUrl: true,
        signatureUrl: true,
        noteColor: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json({
      success: true,
      data: entries,
    })
  } catch (error: any) {
    console.error('GET /api/guestbook error:', error)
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
    
    // Rate limit: 2 per IP per day (24 hours) - relaxed to 100 in development
    const isDev = process.env.NODE_ENV === 'development'
    const limitCount = isDev ? 100 : 2
    const { allowed } = rateLimit(ip, 'submit_guestbook', limitCount, 24 * 60 * 60 * 1000)
    if (!allowed) {
      return NextResponse.json(
        {
          success: false,
          error: { code: 'RATE_LIMITED', message: `Rate limit exceeded. Max ${limitCount} guestbook entries per day.` },
        },
        { status: 429 }
      )
    }

    let name = ''
    let role = ''
    let institution: string | null = null
    let message = ''
    let email: string | null = null
    let photoUrl: string | null = null
    let signatureUrl: string | null = null
    let noteColor = '#ffffff'

    const contentType = request.headers.get('content-type') || ''
    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData()
      name = formData.get('name')?.toString() || ''
      role = formData.get('role')?.toString() || ''
      institution = formData.get('institution')?.toString() || null
      message = formData.get('message')?.toString() || ''
      email = formData.get('email')?.toString() || null
      noteColor = formData.get('noteColor')?.toString() || '#ffffff'

      const photoFile = formData.get('photo')
      if (photoFile && photoFile instanceof File && photoFile.size > 0) {
        try {
          validateUploadFile(photoFile, false) // enforces 5MB limit
        } catch (err: any) {
          return NextResponse.json(
            { success: false, error: { code: 'VALIDATION_ERROR', message: `Photo: ${err.message}` } },
            { status: 400 }
          )
        }
        const photoBuffer = Buffer.from(await photoFile.arrayBuffer())
        const uniqueId = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
        photoUrl = await uploadToCloudinary(photoBuffer, 'guestbook', `gb-photo-${uniqueId}`)
      }

      const signatureFile = formData.get('signature')
      if (signatureFile && signatureFile instanceof File && signatureFile.size > 0) {
        try {
          validateUploadFile(signatureFile, false)
        } catch (err: any) {
          return NextResponse.json(
            { success: false, error: { code: 'VALIDATION_ERROR', message: `Signature: ${err.message}` } },
            { status: 400 }
          )
        }
        const signatureBuffer = Buffer.from(await signatureFile.arrayBuffer())
        const uniqueId = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
        signatureUrl = await uploadToCloudinary(signatureBuffer, 'guestbook', `gb-sig-${uniqueId}`)
      }
    } else {
      const body = await request.json()
      name = body.name || ''
      role = body.role || ''
      institution = body.institution || null
      message = body.message || ''
      email = body.email || null
      photoUrl = body.photoUrl || null
      signatureUrl = body.signatureUrl || null
      noteColor = body.noteColor || '#ffffff'
    }

    const validation = guestbookCreateSchema.safeParse({
      name,
      role,
      institution,
      message,
      email,
      photoUrl,
      signatureUrl,
      noteColor,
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

    // Escape HTML inputs for XSS prevention
    const escapedName = escapeHtml(name.trim())
    const escapedInstitution = institution ? escapeHtml(institution.trim()) : null
    const escapedMessage = escapeHtml(message.trim())
    const escapedEmail = email ? escapeHtml(email.trim()) : null

    const newEntry = await prisma.guestbookEntry.create({
      data: {
        name: escapedName,
        role: role as any,
        institution: escapedInstitution,
        message: escapedMessage,
        email: escapedEmail,
        photoUrl,
        signatureUrl,
        noteColor,
        status: 'PENDING',
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Your guestbook entry has been submitted and will appear after admin approval.',
      data: { id: newEntry.id },
    })
  } catch (error: any) {
    console.error('POST /api/guestbook error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
