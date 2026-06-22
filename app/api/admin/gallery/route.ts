export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'
import { verifyAdminSession } from '../../../../lib/auth'
import { uploadToCloudinary } from '../../../../lib/cloudinary'
import { validateUploadFile } from '../../../../lib/validators/upload'

export async function GET(request: NextRequest) {
  try {
    const session = await verifyAdminSession()
    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Unauthorized access' } },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const yearStr = searchParams.get('year')
    const status = searchParams.get('status')
    const limit = parseInt(searchParams.get('limit') || '50', 10)
    const offset = parseInt(searchParams.get('offset') || '0', 10)

    const where: any = {}

    if (category) {
      where.category = category
    }

    if (yearStr) {
      const year = parseInt(yearStr, 10)
      if (!isNaN(year)) {
        where.year = year
      }
    }

    if (status) {
      where.status = status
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
    console.error('GET /api/admin/gallery error:', error)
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
    const session = await verifyAdminSession()
    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Unauthorized access' } },
        { status: 401 }
      )
    }

    const formData = await request.formData()
    const files = [
      ...formData.getAll('files'),
      ...formData.getAll('file'),
    ].filter((f) => f instanceof File) as File[]

    if (files.length === 0) {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: 'No valid image files provided' } },
        { status: 400 }
      )
    }

    const categoryEntry = formData.get('category')
    const yearEntry = formData.get('year')
    const captionEntry = formData.get('caption')
    const memoryIdEntry = formData.get('memoryId')

    const category = categoryEntry ? String(categoryEntry) : 'group'
    const year = yearEntry ? parseInt(String(yearEntry), 10) : null
    const caption = captionEntry ? String(captionEntry) : null
    const memoryId = memoryIdEntry ? String(memoryIdEntry) : null

    // Validate category
    const allowedCategories = ['group', 'trips', 'labs', 'classroom', 'events', 'graduation']
    if (category && !allowedCategories.includes(category)) {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: `Invalid category: ${category}` } },
        { status: 400 }
      )
    }

    // Validate year
    if (year !== null && (isNaN(year) || year < 2022 || year > 2026)) {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: 'Year must be between 2022 and 2026' } },
        { status: 400 }
      )
    }

    // Validate memoryId
    if (memoryId) {
      const memoryExists = await prisma.memory.findUnique({
        where: { id: memoryId },
      })
      if (!memoryExists) {
        return NextResponse.json(
          { success: false, error: { code: 'VALIDATION_ERROR', message: 'Linked memory not found' } },
          { status: 400 }
        )
      }
    }

    // Validate all upload files before performing network operations
    for (const file of files) {
      try {
        validateUploadFile(file, true)
      } catch (err: any) {
        return NextResponse.json(
          { success: false, error: { code: 'VALIDATION_ERROR', message: `File validation failed: ${err.message}` } },
          { status: 400 }
        )
      }
    }

    // Concurrently upload to Cloudinary and insert records into database
    const uploadPromises = files.map(async (file) => {
      const uniqueId = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
      const fileName = `gallery-${category}-${uniqueId}`
      const fileBuffer = Buffer.from(await file.arrayBuffer())

      const folderPath = `gallery/${category}`
      const secureUrl = await uploadToCloudinary(fileBuffer, folderPath, fileName)

      return prisma.galleryItem.create({
        data: {
          imageUrl: secureUrl,
          caption,
          year,
          category,
          memoryId,
          status: 'APPROVED', // Admin uploads are approved by default
          approvedAt: new Date(),
        },
      })
    })

    const createdItems = await Promise.all(uploadPromises)

    return NextResponse.json({
      success: true,
      data: createdItems,
    }, { status: 201 })
  } catch (error: any) {
    console.error('POST /api/admin/gallery error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
