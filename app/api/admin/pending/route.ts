export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'
import { verifyAdminSession } from '../../../../lib/auth'

export async function GET(request: NextRequest) {
  try {
    const session = await verifyAdminSession()
    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Unauthorized access' } },
        { status: 401 }
      )
    }

    const [memories, thoughts, guestbook, gallery] = await Promise.all([
      prisma.memory.findMany({
        where: { status: 'PENDING' },
        select: {
          id: true,
          title: true,
          coverImage: true,
          createdAt: true,
          uploadedBy: {
            select: {
              fullName: true,
              slug: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.thoughtsWall.findMany({
        where: { status: 'PENDING' },
        select: {
          id: true,
          message: true,
          noteColor: true,
          senderNamePublic: true,
          isAnonymousToPublic: true,
          createdAt: true,
          sender: {
            select: {
              fullName: true,
              slug: true,
            },
          },
          receiver: {
            select: {
              fullName: true,
              slug: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.guestbookEntry.findMany({
        where: { status: 'PENDING' },
        select: {
          id: true,
          name: true,
          role: true,
          message: true,
          photoUrl: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.galleryItem.findMany({
        where: { status: 'PENDING' },
        select: {
          id: true,
          imageUrl: true,
          caption: true,
          category: true,
          year: true,
          uploadedAt: true,
        },
        orderBy: { uploadedAt: 'desc' },
      }),
    ])

    const formattedMemories = memories.map((m) => ({
      id: m.id,
      title: m.title,
      coverImage: m.coverImage,
      uploadedBy: m.uploadedBy ? m.uploadedBy.fullName : 'System/Admin',
      createdAt: m.createdAt,
    }))

    const formattedThoughts = thoughts.map((t) => ({
      id: t.id,
      message: t.message,
      senderName: t.sender ? `${t.sender.fullName}${t.isAnonymousToPublic ? ' (Anonymous)' : ''}` : (t.senderNamePublic || 'Anonymous'),
      receiverName: t.receiver ? t.receiver.fullName : 'General Wall',
      noteColor: t.noteColor,
      createdAt: t.createdAt,
    }))

    const formattedGuestbook = guestbook.map((g) => ({
      id: g.id,
      name: g.name,
      role: g.role,
      message: g.message,
      photoUrl: g.photoUrl,
      createdAt: g.createdAt,
    }))

    const formattedGallery = gallery.map((g) => ({
      id: g.id,
      imageUrl: g.imageUrl,
      caption: g.caption,
      category: g.category,
      year: g.year,
      createdAt: g.uploadedAt,
    }))

    return NextResponse.json({
      success: true,
      data: {
        memories: formattedMemories,
        thoughts: formattedThoughts,
        guestbook: formattedGuestbook,
        gallery: formattedGallery,
      },
    })
  } catch (error: any) {
    console.error('GET /api/admin/pending error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
