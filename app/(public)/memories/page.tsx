'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import useSWR from 'swr'

interface Student {
  fullName: string
  slug: string
  profilePhoto: string | null
}

interface Memory {
  id: string
  title: string
  description: string
  year: number
  coverImage: string | null
  images: string[]
  category: string | null
  tags: string[]
  eventDate: string | null
  students: Student[]
}

interface ApiResponse {
  success: boolean
  data: Memory[]
  total: number
  hasMore: boolean
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

function MemoryCard({ memory, tapeColor, rotation, dateStr }: { memory: Memory; tapeColor: string; rotation: string; dateStr: string }) {
  const [coverSrc, setCoverSrc] = useState(
    memory.coverImage || 'https://res.cloudinary.com/bioinfo26/image/upload/v1/placeholders/memory.jpg'
  )

  return (
    <article
      className={`bg-white border-2 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] relative hover:-translate-y-1 hover:shadow-[6px_6px_0px_#1A1712] transition-all duration-300 group flex flex-col justify-between ${rotation}`}
    >
      {/* Washi Tape overlay */}
      <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 ${tapeColor} border border-ink-black/20 rotate-2 z-10 mix-blend-multiply`}></div>

      <div>
        {/* Cover Photo Frame */}
        <div className="w-full aspect-square overflow-hidden border-2 border-ink-black mb-4 relative bg-surface-variant">
          <Image
            src={coverSrc}
            alt={memory.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            onError={() => {
              setCoverSrc('https://res.cloudinary.com/bioinfo26/image/upload/v1/placeholders/memory.jpg')
            }}
          />
        </div>

        <h3 className="font-headline-md text-[22px] md:text-[24px] leading-tight mb-2 uppercase font-extrabold text-ink-black">
          {memory.title}
        </h3>

        <p className="font-body-md text-sm text-ink-black/80 mb-4 leading-relaxed line-clamp-4">
          {memory.description}
        </p>
      </div>

      <div>
        {/* Tagged student avatars layout */}
        {memory.students.length > 0 && (
          <div className="border-t border-ink-black/10 pt-3 pb-4 flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] font-label-bold text-ink-black/45 tracking-widest mr-1">
              TAGGED:
            </span>
            {memory.students.slice(0, 4).map((student, sIdx) => (
              <Link
                key={sIdx}
                href={`/student/${student.slug}`}
                title={student.fullName}
                className="w-6 h-6 rounded-full border border-ink-black overflow-hidden hover:scale-115 transition-transform relative"
              >
                <Image
                  src={student.profilePhoto || 'https://res.cloudinary.com/bioinfo26/image/upload/v1/placeholders/avatar.jpg'}
                  alt={student.fullName}
                  fill
                  sizes="24px"
                  className="w-full h-full object-cover"
                />
              </Link>
            ))}
            {memory.students.length > 4 && (
              <span className="text-[9px] font-label-bold text-ink-black/60 bg-surface-container px-1.5 py-0.5 border border-ink-black">
                +{memory.students.length - 4} MORE
              </span>
            )}
          </div>
        )}

        {/* Metadata Footer */}
        <div className="flex justify-between items-center border-t border-ink-black/10 pt-3 select-none">
          <span className="bg-secondary-container text-on-secondary-container border-2 border-ink-black px-3 py-1 font-label-bold text-[10px] uppercase">
            {memory.category || 'general'}
          </span>
          <span className="font-label-bold text-ink-black/40 text-[11px] tracking-wider font-bold">
            {dateStr}
          </span>
        </div>
      </div>
    </article>
  )
}

export default function MemoriesPage() {
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [limit, setLimit] = useState(12)

  // Construct API url dynamically
  let apiUrl = `/api/memories?limit=${limit}&offset=0`
  if (selectedYear) {
    apiUrl += `&year=${selectedYear}`
  }
  if (selectedCategory) {
    apiUrl += `&category=${selectedCategory}`
  }

  const { data: response, error, isLoading } = useSWR<ApiResponse>(apiUrl, fetcher)

  const memories = response?.success ? response.data : []
  const hasMore = response?.hasMore || false

  const categories = [
    { label: 'All Categories', value: null },
    { label: 'Labs', value: 'labs' },
    { label: 'Trips', value: 'trips' },
    { label: 'Events', value: 'events' },
    { label: 'Graduation', value: 'graduation' },
    { label: 'Group', value: 'group' },
    { label: 'General', value: 'general' },
  ]

  const years = [
    { label: 'All Years', value: null },
    { label: 'Year 1 (2022)', value: 2022 },
    { label: 'Year 2 (2023)', value: 2023 },
    { label: 'Year 3 (2024)', value: 2024 },
    { label: 'Year 4 (2025)', value: 2025 },
    { label: 'Year 5 (2026)', value: 2026 },
  ]

  // Scrapbook colors and styles for tape overlays
  const tapeColors = ['bg-slime-lime/80', 'bg-sunset-coral/80', 'bg-secondary-container/80', 'bg-[#D6CCFF]/80']

  return (
    <div className="flex-grow w-full bg-[#fff8f0] pb-20 select-none">
      <title>Memories Album | BS Bioinformatics Batch 2022-2026</title>
      <meta name="description" content="Relive the journey of BS Bioinformatics Batch 2022-2026 classmates. Stories, events, trips, and graduation memories." />
      {/* Subtle Paper Grain Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] opacity-4"></div>

      <main className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-12">
        {/* Page title and taglines */}
        <header className="mb-12">
          <h1 className="font-headline-lg text-4xl md:text-5xl lg:text-[4rem] text-ink-black leading-none uppercase font-extrabold tracking-tighter">
            Memories
          </h1>
          <p className="font-headline-lg text-lg md:text-xl text-tertiary italic mt-2">
            The moments that made the batch — from long lab nights to the loudest graduation cheers.
          </p>
        </header>

        {/* Filter Chips row */}
        <div className="flex flex-wrap gap-4 mb-10 items-center">
          {/* Year Filters */}
          <div className="flex flex-wrap gap-2 border-r-[2.5px] border-ink-black/20 pr-4">
            {years.map((y) => (
              <button
                key={y.label}
                onClick={() => {
                  setSelectedYear(y.value)
                  setLimit(12) // reset page limit on filter change
                }}
                className={`px-4 py-2 border-2 border-ink-black font-label-bold text-xs uppercase shadow-[2px_2px_0px_#1A1712] transition-all hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                  selectedYear === y.value ? 'bg-slime-lime text-ink-black' : 'bg-white text-ink-black/60'
                }`}
              >
                {y.label}
              </button>
            ))}
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.label}
                onClick={() => {
                  setSelectedCategory(cat.value)
                  setLimit(12)
                }}
                className={`px-4 py-2 border-2 border-ink-black font-label-bold text-xs uppercase shadow-[2px_2px_0px_#1A1712] transition-all hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                  selectedCategory === cat.value ? 'bg-[#D6CCFF] text-ink-black' : 'bg-white text-ink-black/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Loading skeleton wrapper */}
        {isLoading && memories.length === 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="bg-white border-2 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] animate-pulse">
                <div className="w-full aspect-square bg-surface-variant/40 border border-ink-black/10 mb-4"></div>
                <div className="h-6 bg-surface-variant/40 w-3/4 mb-2"></div>
                <div className="h-4 bg-surface-variant/30 w-full mb-4"></div>
                <div className="h-6 bg-surface-variant/20 w-1/3"></div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="border-[3px] border-ink-black bg-error-container text-on-error-container p-6 mb-12 shadow-[4px_4px_0px_#1A1712] font-body-md font-bold text-center">
            Failed to fetch memories. Please check your connection and retry.
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && memories.length === 0 && (
          <div className="border-[3px] border-ink-black bg-white p-12 text-center text-ink-black/60 font-body-md text-lg shadow-[4px_4px_0px_#1A1712] mb-12">
            No approved memory records matching your filter criteria.
          </div>
        )}

        {/* Masonry-like grid container */}
        {!error && memories.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {memories.map((memory, index) => {
              const tapeColor = tapeColors[index % tapeColors.length]
              
              // Random rotation angle for Scrapbook look
              const rotation = (index % 3 === 0 ? '-rotate-1' : index % 3 === 1 ? 'rotate-1' : 'rotate-0')

              // Parse event date label
              const dateStr = memory.eventDate 
                ? new Date(memory.eventDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase()
                : `YEAR ${memory.year - 2021}`

              return (
                <MemoryCard
                  key={memory.id}
                  memory={memory}
                  tapeColor={tapeColor}
                  rotation={rotation}
                  dateStr={dateStr}
                />
              )
            })}
          </div>
        )}

        {/* Load More Button */}
        {hasMore && !isLoading && (
          <div className="flex justify-center mb-12">
            <button
              onClick={() => setLimit((prev) => prev + 12)}
              className="group flex items-center gap-3 bg-slime-lime border-2 border-ink-black px-10 py-5 font-headline-md text-[18px] font-bold shadow-[6px_6px_0px_#1A1712] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none transition-all"
            >
              LOAD MORE MEMORIES
              <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">
                add_circle
              </span>
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
