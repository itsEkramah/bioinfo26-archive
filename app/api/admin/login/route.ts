export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '../../../../lib/prisma'
import { createAdminSession } from '../../../../lib/auth'
import { rateLimit } from '../../../../lib/rateLimit'

export async function POST(request: NextRequest) {
  try {
    // 1. Get Client IP for Rate Limiting
    const ip = request.headers.get('x-forwarded-for') || '127.0.0.1'
    
    // Rate limit: 5 attempts per 15 minutes
    const limitResult = rateLimit(ip, 'admin-login', 5, 15 * 60 * 1000)
    if (!limitResult.allowed) {
      const resetMin = Math.ceil((limitResult.resetAt! - Date.now()) / 1000 / 60)
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'RATE_LIMITED',
            message: `Too many login attempts. Please try again in ${resetMin} minutes.`,
          },
        },
        { status: 429 }
      )
    }

    // 2. Parse Request Body
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Email and password are required' },
        },
        { status: 400 }
      )
    }

    // 3. Find Admin User in Database
    const admin = await prisma.adminUser.findUnique({
      where: { email },
    })

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          error: { code: 'UNAUTHORIZED', message: 'Invalid email or password' },
        },
        { status: 401 }
      )
    }

    // 4. Compare Hashed Password
    const passwordMatch = await bcrypt.compare(password, admin.passwordHash)
    if (!passwordMatch) {
      return NextResponse.json(
        {
          success: false,
          error: { code: 'UNAUTHORIZED', message: 'Invalid email or password' },
        },
        { status: 401 }
      )
    }

    // 5. Create Session Cookie
    await createAdminSession(admin.id)

    return NextResponse.json({
      success: true,
      message: 'Login successful',
    })
  } catch (error: any) {
    console.error('Admin login error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
