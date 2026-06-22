'use client'

export const dynamic = 'force-dynamic'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import useSWR from 'swr'

interface GalleryItem {
  id: string
  imageUrl: string
  caption: string | null
  year: number | null
  category: string | null
  uploadedAt: string
}

interface ApiResponse {
  success: boolean
  data: GalleryItem[]
  total: number
  hasMore: boolean
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

function GalleryCard({ item, index, onClick, getTapeStyle }: { item: GalleryItem; index: number; onClick: () => void; getTapeStyle: any }) {
  const [imgSrc, setImgSrc] = useState(
    item.imageUrl || 'https://res.cloudinary.com/bioinfo26/image/upload/v1/placeholders/memory.jpg'
  )
  const tapeStyle = getTapeStyle(index)
  const rotation = index % 3 === 0 ? '-rotate-1' : index % 3 === 1 ? 'rotate-1' : 'rotate-0'

  return (
    <div
      className={`masonry-item group cursor-pointer ${rotation}`}
      onClick={onClick}
    >
      <div className="bg-white border-2 border-ink-black p-3 pb-8 shadow-[4px_4px_0px_#1A1712] group-hover:shadow-[8px_8px_0px_#1A1712] group-hover:-translate-y-1 transition-all relative">
        {/* Washi tape overlay */}
        {index % 2 === 0 && (
          <div
            className={`absolute -top-3 w-20 h-6 opacity-80 z-10 mix-blend-multiply border border-ink-black/10 ${tapeStyle.rotationClass} ${tapeStyle.positionClass}`}
            style={{ backgroundColor: tapeStyle.colorClass }}
          ></div>
        )}

        <Image
          className="w-full h-auto border border-ink-black mb-3 grayscale group-hover:grayscale-0 transition-all"
          src={imgSrc}
          alt={item.caption || 'Gallery photo'}
          width={500}
          height={500}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 350px"
          style={{ height: 'auto' }}
          onError={() => {
            setImgSrc('https://res.cloudinary.com/bioinfo26/image/upload/v1/placeholders/memory.jpg')
          }}
        />
        
        <p className="font-accent-caption text-sm text-ink-black italic">
          {item.caption || 'Untitled Memory'}
        </p>

        {item.year && (
          <div className="absolute bottom-4 right-4 bg-slime-lime border-2 border-ink-black px-2 py-0.5 text-[10px] font-bold uppercase select-none">
            {item.year}
          </div>
        )}
      </div>
    </div>
  )
}

export default function GalleryPage() {
  const [selectedFilterIdx, setSelectedFilterIdx] = useState(0)
  const [limit, setLimit] = useState(12)
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null)
  const [lightboxSrc, setLightboxSrc] = useState('')

  useEffect(() => {
    if (activeItem) {
      setLightboxSrc(activeItem.imageUrl)
    }
  }, [activeItem])

  const filters = [
    { label: 'All Photos', category: null, year: null },
    { label: 'Group Photos', category: 'group', year: null },
    { label: 'Trips', category: 'trips', year: null },
    { label: 'Labs', category: 'labs', year: null },
    { label: 'Events', category: 'events', year: null },
    { label: 'Graduation', category: 'graduation', year: null },
    { label: '2022–23', category: null, year: 2022 },
    { label: '2023–24', category: null, year: 2023 },
    { label: '2024–25', category: null, year: 2024 },
    { label: '2025–26', category: null, year: 2025 },
  ]

  const activeFilter = filters[selectedFilterIdx]

  // Construct API url
  let apiUrl = `/api/gallery?limit=${limit}&offset=0`
  if (activeFilter.category) {
    apiUrl += `&category=${activeFilter.category}`
  }
  if (activeFilter.year) {
    apiUrl += `&year=${activeFilter.year}`
  }

  const { data: response, error, isLoading } = useSWR<ApiResponse>(apiUrl, fetcher)

  const items = response?.success ? response.data : []
  const hasMore = response?.hasMore || false

  // Helper for washi tape colors and positioning
  const getTapeStyle = (index: number) => {
    const colors = ['#DCFF5C', '#ffb4a3', '#b5f0ce', '#ffdad2']
    const rotations = ['-rotate-3', 'rotate-3', '-rotate-6', 'rotate-6']
    const leftPositions = ['left-1/4', 'left-1/2', 'right-1/4', 'left-1/3']
    
    return {
      colorClass: colors[index % colors.length],
      rotationClass: rotations[index % rotations.length],
      positionClass: leftPositions[index % leftPositions.length]
    }
  }

  return (
    <div className="flex-grow w-full bg-[#fff8f0] pb-20 select-none relative">
      <title>Class Gallery | BS Bioinformatics Batch 2022-2026</title>
      <meta name="description" content="View the photo gallery for BS Bioinformatics Batch 2022-2026 classmates. Trips, labs, graduation, and group pictures." />
      {/* DNA Background Accent */}
      <div className="dna-bg">
        <svg height="100%" preserveAspectRatio="none" viewBox="0 0 100 100" width="100%">
          <path d="M0,50 Q25,0 50,50 T100,50" fill="none" stroke="#1A1712" strokeWidth="0.1"></path>
          <path d="M0,60 Q25,10 50,60 T100,60" fill="none" stroke="#1A1712" strokeWidth="0.1"></path>
        </svg>
      </div>

      <main className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-12">
        {/* Header */}
        <header className="mb-12">
          <h1 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-ink-black uppercase tracking-tight mb-4">
            Gallery<span className="text-tertiary">.</span>
          </h1>
          <p className="font-accent-caption text-accent-caption text-secondary max-w-2xl border-l-4 border-secondary pl-4">
            A digital scrapbook of late-night coding, sequence alignments, and the chaotic beauty of bioinformatics life.
          </p>
        </header>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-3 mb-16 overflow-x-auto pb-4 scrollbar-hide">
          {filters.map((filter, index) => {
            const isSelected = selectedFilterIdx === index
            return (
              <button
                key={filter.label}
                onClick={() => {
                  setSelectedFilterIdx(index)
                  setLimit(12) // Reset limit on filter change
                }}
                className={`px-6 py-2 border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] font-label-bold text-label-bold uppercase active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all ${
                  isSelected
                    ? 'bg-tertiary text-white'
                    : 'bg-surface-container-high text-ink-black hover:bg-[#b5f0ce]'
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>

        {/* Loading skeleton wrapper */}
        {isLoading && items.length === 0 && (
          <div className="masonry-grid">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="masonry-item bg-white border-2 border-ink-black p-3 pb-8 shadow-[4px_4px_0px_#1A1712] animate-pulse">
                <div className="w-full aspect-[4/3] bg-surface-variant/40 border border-ink-black/10 mb-3"></div>
                <div className="h-4 bg-surface-variant/40 w-2/3"></div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="border-[3px] border-ink-black bg-error-container text-on-error-container p-6 mb-12 shadow-[4px_4px_0px_#1A1712] font-body-md font-bold text-center">
            Failed to fetch gallery items. Please check your connection and retry.
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && items.length === 0 && (
          <div className="border-[3px] border-ink-black bg-white p-12 text-center text-ink-black/60 font-body-md text-lg shadow-[4px_4px_0px_#1A1712] mb-12">
            No gallery photos found for this selection.
          </div>
        )}

        {/* Photo Grid */}
        {!error && items.length > 0 && (
          <div className="masonry-grid">
            {items.map((item, index) => (
              <GalleryCard
                key={item.id}
                item={item}
                index={index}
                onClick={() => setActiveItem(item)}
                getTapeStyle={getTapeStyle}
              />
            ))}
          </div>
        )}

        {/* Load More Button */}
        {hasMore && !isLoading && (
          <div className="mt-20 flex justify-center">
            <button
              onClick={() => setLimit((prev) => prev + 12)}
              className="group relative px-12 py-4 bg-slime-lime border-2 border-ink-black shadow-[6px_6px_0px_#1A1712] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all"
            >
              <span className="font-headline-md text-headline-md uppercase text-ink-black">
                Load More Memories
              </span>
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-tertiary border-2 border-ink-black rounded-full flex items-center justify-center animate-bounce">
                <span className="material-symbols-outlined text-white text-sm">expand_more</span>
              </div>
            </button>
          </div>
        )}
      </main>

      {/* Lightbox Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <div
            className="absolute inset-0 bg-ink-black/90 backdrop-blur-sm cursor-pointer"
            onClick={() => setActiveItem(null)}
          ></div>
          <div className="relative max-w-5xl w-full bg-white border-4 border-tertiary shadow-[12px_12px_0px_#1A1712] p-4 flex flex-col items-center gap-4 animate-in zoom-in duration-300">
            <button
              className="absolute -top-6 -right-6 w-12 h-12 bg-tertiary text-white border-2 border-ink-black flex items-center justify-center shadow-[4px_4px_0px_#1A1712] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all z-10"
              onClick={() => setActiveItem(null)}
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div className="w-full h-[60vh] max-h-[70vh] flex items-center justify-center overflow-hidden border-2 border-ink-black bg-surface-container relative">
              <Image
                className="object-contain"
                src={lightboxSrc}
                alt={activeItem.caption || 'Expanded image'}
                fill
                sizes="(max-width: 1200px) 100vw, 1024px"
                onError={() => {
                  setLightboxSrc('https://res.cloudinary.com/bioinfo26/image/upload/v1/placeholders/memory.jpg')
                }}
              />
            </div>

            <div className="w-full py-4 px-2">
              <p className="font-headline-md text-ink-black italic border-l-4 border-tertiary pl-4">
                {activeItem.caption || 'Untitled Memory'}
              </p>
              <div className="mt-4 flex gap-4">
                {activeItem.category && (
                  <span className="px-3 py-1 bg-slime-lime border border-ink-black text-[10px] font-bold uppercase">
                    {activeItem.category}
                  </span>
                )}
                {activeItem.year && (
                  <span className="px-3 py-1 bg-surface-variant border border-ink-black text-[10px] font-bold uppercase">
                    Year {activeItem.year}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
