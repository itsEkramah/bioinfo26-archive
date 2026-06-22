'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import useSWR from 'swr'

interface Student {
  id: string
  slug: string
  fullName: string
  registrationNumber: string
  shortBio: string | null
  profilePhoto: string | null
  futureGoal: string | null
  skills: string[]
  displayOrder: number | null
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

function StudentCard({ student, tapeStyle, badgeStyle }: { student: Student; tapeStyle: string; badgeStyle: string }) {
  const [imgSrc, setImgSrc] = useState(
    student.profilePhoto || 'https://res.cloudinary.com/bioinfo26/image/upload/v1/placeholders/avatar.jpg'
  )

  return (
    <Link
      href={`/student/${student.slug}`}
      className="group cursor-pointer block"
    >
      <div className="bg-white border-2 border-ink-black p-4 pb-8 shadow-[4px_4px_0px_#1A1712] transition-all duration-300 group-hover:-translate-y-2 group-hover:rotate-1 group-hover:shadow-[8px_8px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none relative h-full flex flex-col justify-between">
        {/* Washi Tape sticker overlay */}
        <div className={tapeStyle}></div>

        <div>
          {/* Image Frame */}
          <div className="aspect-[4/5] w-full bg-surface-variant overflow-hidden border-2 border-ink-black mb-4 relative">
            <Image
              src={imgSrc}
              alt={student.fullName}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 250px"
              className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
              onError={() => {
                setImgSrc('https://res.cloudinary.com/bioinfo26/image/upload/v1/placeholders/avatar.jpg')
              }}
            />
          </div>

          {/* Info and Tags */}
          <div className="space-y-2">
            <h3 className="font-headline-md text-accent-caption text-ink-black text-xl font-bold leading-tight">
              {student.fullName}
            </h3>
            <p className="font-body-md text-ink-black/70 text-sm line-clamp-2 italic font-medium">
              {student.shortBio ? `"${student.shortBio}"` : '"No bio written yet."'}
            </p>
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <span className={`px-3 py-1 rounded-full text-[12px] font-label-bold border border-ink-black ${badgeStyle}`}>
            {student.futureGoal || (student.skills.length > 0 ? student.skills[0] : 'Bioinformatician')}
          </span>
        </div>
      </div>
    </Link>
  )
}

export default function MeetTheClass() {
  const { data: response, error, isLoading } = useSWR<{ success: boolean; data: Student[] }>('/api/students', fetcher)
  const [searchTerm, setSearchTerm] = useState('')

  const students = response?.success ? response.data : []

  // Filter students based on search term (name, regNo, skills, or goal)
  const filteredStudents = students.filter((student) => {
    const term = searchTerm.toLowerCase()
    return (
      student.fullName.toLowerCase().includes(term) ||
      student.registrationNumber.toLowerCase().includes(term) ||
      (student.shortBio && student.shortBio.toLowerCase().includes(term)) ||
      (student.futureGoal && student.futureGoal.toLowerCase().includes(term)) ||
      student.skills.some((skill) => skill.toLowerCase().includes(term))
    )
  })

  // Predefined decorative layouts for Washi Tape (scrapbook feel)
  const washiTapes = [
    'absolute -top-4 right-4 w-16 h-8 bg-tertiary-container/80 border border-ink-black/20 -rotate-12 z-10 mix-blend-multiply',
    'absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-8 bg-slime-lime/80 border border-ink-black/20 rotate-3 z-10 mix-blend-multiply',
    'absolute bottom-20 -left-2 w-16 h-6 bg-secondary-container/80 border border-ink-black/20 rotate-45 z-10 mix-blend-multiply',
    'absolute -top-4 left-6 w-16 h-8 bg-sunset-coral/80 border border-ink-black/20 rotate-6 z-10 mix-blend-multiply',
  ]

  const badgeColors = [
    'bg-secondary-container text-on-secondary-container',
    'bg-primary-container text-on-primary-container',
    'bg-tertiary-fixed text-on-tertiary-fixed-variant',
    'bg-secondary-fixed text-on-secondary-fixed-variant',
  ]

  return (
    <main className="flex-grow w-full bg-background px-margin-mobile md:px-margin-desktop py-12">
      <title>Meet the Class | BS Bioinformatics Batch 2022-2026</title>
      <meta name="description" content="View profile cards for all 36 classmates of the BS Bioinformatics Batch 2022-2026." />
      <div className="max-w-[1440px] mx-auto">
        
        {/* Header Title Section */}
        <header className="mb-12">
          <h1 className="font-headline-lg text-4xl md:text-5xl lg:text-[4rem] text-ink-black leading-none uppercase font-extrabold tracking-tighter">
            Meet the Class
          </h1>
          <p className="font-headline-lg text-lg md:text-xl text-tertiary italic mt-2">
            36 names, 1 unforgettable batch
          </p>
        </header>

        {/* Search Bar (No filters requested) */}
        <div className="max-w-xl mb-12">
          <div className="relative border-[3px] border-ink-black bg-white shadow-[4px_4px_0px_#1A1712] focus-within:scale-[1.01] transition-all flex items-center px-4">
            <span className="material-symbols-outlined text-ink-black/60 select-none mr-3">search</span>
            <input
              type="text"
              placeholder="Search a classmate by name, skill, or goal..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full py-4 border-0 focus:ring-0 text-ink-black font-body-md placeholder-ink-black/40 outline-none"
            />
          </div>
        </div>

        {/* Loading State Skeleton */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="bg-white border-2 border-ink-black p-4 pb-8 shadow-[4px_4px_0px_#1A1712] animate-pulse">
                <div className="aspect-[4/5] w-full bg-surface-variant/40 border border-ink-black/10 mb-4"></div>
                <div className="h-6 bg-surface-variant/40 w-2/3 mb-2"></div>
                <div className="h-4 bg-surface-variant/30 w-full mb-3"></div>
                <div className="h-8 bg-surface-variant/20 w-1/3 rounded-full"></div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="border-[3px] border-ink-black bg-error-container text-on-error-container p-6 mb-12 shadow-[4px_4px_0px_#1A1712] font-body-md font-bold">
            Failed to load classmates profiles. Please check your network connection and try again.
          </div>
        )}

        {/* No Results Fallback */}
        {!isLoading && !error && filteredStudents.length === 0 && (
          <div className="border-[3px] border-ink-black bg-surface-container-low p-8 text-center text-ink-black/60 font-body-md text-lg shadow-[4px_4px_0px_#1A1712] mb-20">
            No classmate profiles match your search filter "{searchTerm}".
          </div>
        )}

        {/* Grid layout for cards */}
        {!isLoading && !error && filteredStudents.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {filteredStudents.map((student, idx) => {
              // Assign distinct tape shapes and colors systematically using indices
              const tapeStyle = washiTapes[idx % washiTapes.length]
              const badgeStyle = badgeColors[idx % badgeColors.length]
              
              return (
                <StudentCard
                  key={student.id}
                  student={student}
                  tapeStyle={tapeStyle}
                  badgeStyle={badgeStyle}
                />
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
