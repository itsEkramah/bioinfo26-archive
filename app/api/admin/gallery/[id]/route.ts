export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../../lib/prisma'
import { verifyAdminSession } from '../../../../../lib/auth'
import { deleteFromCloudinary } from '../../../../../lib/cloudinary'

// Helper to extract Cloudinary public ID from URL
function getPublicIdFromUrl(url: string): string | null {
  try {
    const parts = url.split('/image/upload/')
    if (parts.length < 2) return null
    const resourcePath = parts[1]
    const pathParts = resourcePath.split('/')
    
    // Remove the version tag (e.g. v17823901/) if present
    if (pathParts[0].startsWith('v') && !isNaN(Number(pathParts[0].substring(1)))) {
      pathParts.shift()
    }
    
    // Remove the file extension (e.g. .jpg, .png)
    const lastPart = pathParts[pathParts.length - 1]
    const dotIndex = lastPart.lastIndexOf('.')
    if (dotIndex !== -1) {
      pathParts[pathParts.length - 1] = lastPart.substring(0, dotIndex)
    }
    
    return pathParts.join('/')
  } catch (error) {
    return null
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
    const item = await prisma.galleryItem.findUnique({
      where: { id },
    })

    if (!item) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Gallery item not found' } },
        { status: 404 }
      )
    }

    // Try to delete from Cloudinary if possible
    const publicId = getPublicIdFromUrl(item.imageUrl)
    if (publicId) {
      try {
        await deleteFromCloudinary(publicId)
      } catch (cloudinaryError) {
        console.warn(`Could not delete asset ${publicId} from Cloudinary:`, cloudinaryError)
        // We will still proceed to delete from database even if Cloudinary fails
      }
    }

    // Delete from database
    await prisma.galleryItem.delete({
      where: { id },
    })

    return NextResponse.json({
      success: true,
      message: 'Gallery item deleted successfully',
    })
  } catch (error: any) {
    console.error('DELETE /api/admin/gallery/[id] error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
