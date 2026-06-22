export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || searchParams.get('q') || ''
    const sortBy = searchParams.get('sortBy') || ''
    const limit = parseInt(searchParams.get('limit') || '36')
    const offset = parseInt(searchParams.get('offset') || '0')

    const where: any = {
      isActive: true,
    }

    if (search) {
      where.OR = [
        { fullName: { contains: search, mode: 'insensitive' } },
        { registrationNumber: { contains: search, mode: 'insensitive' } },
      ]
    }

    // Fetch matching students from the database
    const students = await prisma.student.findMany({
      where,
      select: {
        id: true,
        slug: true,
        fullName: true,
        registrationNumber: true,
        shortBio: true,
        profilePhoto: true,
        futureGoal: true,
        skills: true,
        displayOrder: true,
      },
    })

    // Helper functions to determine profile completeness
    const hasCustomPhoto = (student: any) => {
      return !!(student.profilePhoto && 
                student.profilePhoto.trim() !== '' && 
                !student.profilePhoto.includes('placeholders/avatar.jpg'))
    }
    const hasBioText = (student: any) => {
      return !!(student.shortBio && student.shortBio.trim() !== '')
    }

    // Classify students into three priority groups:
    // 1. Fully Populated: Has custom photo AND short bio
    // 2. Half Populated: Has custom photo OR short bio
    // 3. Totally Empty: Has NEITHER custom photo nor bio
    const fullyPopulated: any[] = []
    const halfPopulated: any[] = []
    const totallyEmpty: any[] = []

    for (const s of students) {
      const hasPhoto = hasCustomPhoto(s)
      const hasBio = hasBioText(s)

      if (hasPhoto && hasBio) {
        fullyPopulated.push(s)
      } else if (hasPhoto || hasBio) {
        halfPopulated.push(s)
      } else {
        totallyEmpty.push(s)
      }
    }

    // Define comparison logic based on chosen sortBy parameter
    const compareStudents = (a: any, b: any) => {
      if (sortBy === 'regNoAsc') {
        return a.registrationNumber.localeCompare(b.registrationNumber, undefined, { numeric: true })
      } else if (sortBy === 'regNoDesc') {
        return b.registrationNumber.localeCompare(a.registrationNumber, undefined, { numeric: true })
      } else if (sortBy === 'alphabetical') {
        return a.fullName.localeCompare(b.fullName)
      } else {
        // Default sorting: fallback to displayOrder first, then registration number
        const orderA = a.displayOrder ?? 9999
        const orderB = b.displayOrder ?? 9999
        if (orderA !== orderB) return orderA - orderB
        return a.registrationNumber.localeCompare(b.registrationNumber, undefined, { numeric: true })
      }
    }

    // Sort all three groups independently and concatenate them in priority order
    const sortedStudents = [
      ...fullyPopulated.sort(compareStudents),
      ...halfPopulated.sort(compareStudents),
      ...totallyEmpty.sort(compareStudents),
    ]

    const total = sortedStudents.length
    const paginatedStudents = sortedStudents.slice(offset, offset + limit)

    const formattedStudents = paginatedStudents.map((student) => ({
      ...student,
      skills: Array.isArray(student.skills) ? student.skills : [],
    }))

    return NextResponse.json({
      success: true,
      data: formattedStudents,
      total,
    })
  } catch (error: any) {
    console.error('GET /api/students error:', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: error.message || 'Internal Server Error' },
      },
      { status: 500 }
    )
  }
}

