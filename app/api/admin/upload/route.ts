export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { verifyAdminSession } from '../../../../lib/auth'
import { uploadToCloudinary } from '../../../../lib/cloudinary'
import { uploadInputSchema, validateUploadFile } from '../../../../lib/validators/upload'

export async function POST(request: NextRequest) {
  try {
    // 1. Verify Admin Session
    const session = await verifyAdminSession()
    if (!session || session.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Unauthorized access' } },
        { status: 401 }
      )
    }

    // 2. Parse Multipart Form Data
    const formData = await request.formData()
    const fileEntry = formData.get('file')
    const folderEntry = formData.get('folder')
    const fileNameEntry = formData.get('fileName')

    if (!fileEntry || !(fileEntry instanceof File)) {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: 'No valid file uploaded' } },
        { status: 400 }
      )
    }

    // Validate folder and fileName input via Zod
    const inputValidation = uploadInputSchema.safeParse({
      folder: folderEntry,
      fileName: fileNameEntry,
    })

    if (!inputValidation.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: inputValidation.error.issues[0].message,
          },
        },
        { status: 400 }
      )
    }

    const { folder, fileName } = inputValidation.data

    // 3. Validate File Size & Type (MIME, Max 10MB for Admin)
    try {
      validateUploadFile(fileEntry, true)
    } catch (validationErr: any) {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: validationErr.message } },
        { status: 400 }
      )
    }

    // 4. Read File to Buffer and Upload to Cloudinary
    const fileBuffer = Buffer.from(await fileEntry.arrayBuffer())
    const secureUrl = await uploadToCloudinary(fileBuffer, folder, fileName)

    return NextResponse.json({
      success: true,
      url: secureUrl,
    })
  } catch (error: any) {
    console.error('Upload route error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
