export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'
import { sendCapsuleUnlockEmail } from '../../../../lib/email'

export async function GET(request: NextRequest) {
  try {
    // Verify Vercel Cron authorization header
    const authHeader = request.headers.get('authorization')
    const expectedToken = `Bearer ${process.env.CRON_SECRET || 'your-cron-secret-here'}`
    
    if (process.env.NODE_ENV === 'production' || process.env.CRON_SECRET) {
      if (authHeader !== expectedToken) {
        return NextResponse.json(
          { success: false, error: { code: 'UNAUTHORIZED', message: 'Unauthorized cron access' } },
          { status: 401 }
        )
      }
    }

    const now = new Date()

    // Find time capsules where unlockDate is past and isUnlocked is false
    const capsulesToUnlock = await prisma.timeCapsule.findMany({
      where: {
        unlockDate: {
          lte: now,
        },
        isUnlocked: false,
      },
      include: {
        student: true,
      },
    })

    let unlockedCount = 0

    for (const capsule of capsulesToUnlock) {
      // Mark as unlocked and update reminder metadata
      await prisma.timeCapsule.update({
        where: { id: capsule.id },
        data: {
          isUnlocked: true,
          unlockedAt: now,
          emailReminderSent: true,
          reminderSentAt: now,
        },
      })

      // Send notification email to the student
      if (capsule.student) {
        await sendCapsuleUnlockEmail(capsule.student)
      }
      
      unlockedCount++
    }

    return NextResponse.json({
      success: true,
      message: `Checked and processed capsules. Unlocked ${unlockedCount} capsules.`,
      unlockedCount,
    })
  } catch (error: any) {
    console.error('Cron job error check-capsules:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}
