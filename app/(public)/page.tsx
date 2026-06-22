'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import useSWR from 'swr'

interface GroupPhoto {
  id: string
  year: number
  imageUrl: string
  caption: string | null
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function HomePage() {
  const { data: response } = useSWR<{ success: boolean; data: GroupPhoto[] }>('/api/group-photos', fetcher)
  const [currentYearIndex, setCurrentYearIndex] = useState(0)

  // Predefined default group photos for fallback/seeding representation
  const defaultPhotos: GroupPhoto[] = [
    {
      id: 'default-2022',
      year: 2022,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFWLZlsWhsKmDNB4-4RidO3kMMW6bytWByIe6qGusXPfxDB9J23v-cho2bdK4Pg9N0eABpd-gQ6dPNUfjXaXa3C_ZjNiwTUC6n0zQcPLf_9p8BhdlLP1J2rDVNG5RRI35ThUiY2yrJ9-BbgYLGaOty1rD9200VXrHMK7hhJNrxnDVxcNsBXT3XYcNrDoZZjGRU-KJgBIgeer_wazP-slWozLzpL5mFJ8MW0uXIffdsRYO__5D3qmrt62mzdM_rQ_CzSazG__P1a8A',
      caption: 'Day One orientation - 36 strangers walked into building C.',
    },
    {
      id: 'default-2023',
      year: 2023,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDetDuwyn69mbTgKegU2EByJkGESVxSWeSNk1nalFiQeg4xbNbA-mFwv48jjRLKCustxxJGVydmMRooFUv10dGzxE0ISKT1IzueBBbznLXTmBKTzuWrg4ra2W42AVeG9TFqTWKdlUce_WKRIiHYUPmmus4Ux_dkpZVvSgHDsYw6Nb4loQ9GlTHY3XjYUxudLE8D-taWTe5gj1Db5Wt1FcHx2LiPXChzffYvEYl4Ik0E_7zP-ZZhbsWmCj4dR4sm3ZniY8A1vP01xes',
      caption: 'Pizza & Proteomics - Friday night coding sprints.',
    },
    {
      id: 'default-2024',
      year: 2024,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1bAExcjnJkJfnJ8HGwxbODYdxoGkdO9hN6lR8bQH8YBVkQ1QfzgOVfSpX8Nm1qWzMgvkpF24TVir4Yf_fNoQ8pIL2O85qk_cMPUSlTLdjHGIADlCZSGN1GzhLoIMTOri0avVq0JdsmlelfkHCZqjCoIhVYoQSwqL5i18dWQuBwGPw-kIFXYcDA3dCBbfkfUMM9ptQl-YWUgIKAb-Um7CCr-hFFgvBoKwp4t3Zk5-JgafRIcgjnnCvV98Oc5w-xTcmMoBCiZ57kU4',
      caption: 'Exploring northern valleys during department trip.',
    },
    {
      id: 'default-2025',
      year: 2025,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAA7GYDobOLLMAH50qdMzvl4OqAUnRg6YHec-WNvcFEDGqJpXbhWFd-dp5Es5L_ZDNUMbme7kRrVqb2-P70IVyYPZpb_-YoiiRiVTzTjlgIywNomcHr0cX0v_LTXUJw_5e4-Wk1pKj1I1qFlMwQ3IjeUKSihz2qorzYzSbSJsWJbpi3IA2AEMi_sdTDF8UqfuFsYYwpQ7_NOQEbRLLoGYnp1TaenpCCopyjgD_XxWX9WuGDZi7F5e6dE90I30SXLL5D04lZZpvkhpQ',
      caption: 'Final Year project kickoff - research begins.',
    },
    {
      id: 'default-2026',
      year: 2026,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcqPjAbKeHdhbKHHRK2Xvmvz4mKVpDI8pt32Hi6qn8DaXwTkfl1StQy8JYFND0-MrHd3TL04EcafBJjukbImnXNESBmLGl7hrqRNWTK3LqM9SzwbHHHU9nsAiUIGdDxgOcahyG0CzcvvOXx1CAJFUiW1lVsIz98nDoKpTsAKLEajrBbV-HL3HA0EORyIP7LrwdLA1YXb587r6t50o49MILSg0lKESaLH9AbJ1FSCMz145dQr1Z4Hw-GO0FDJ_SJA-30b6NW7_DMNo',
      caption: 'Graduation convocation rehearsals - we made it out alive!',
    },
  ]

  const photos = response?.success && response.data && response.data.length > 0
    ? response.data
    : defaultPhotos

  const currentPhoto = photos[currentYearIndex] || defaultPhotos[0]

  const handlePrev = () => {
    setCurrentYearIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentYearIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1))
  }

  return (
    <main className="relative flex-grow w-full flex items-center px-margin-mobile md:px-margin-desktop py-12 lg:py-16 overflow-hidden bg-background">
      <title>BS Bioinformatics Batch 2022-2026 | Digital Yearbook & Memory Archive</title>
      <meta name="description" content="Welcome to the Digital Archive for BS Bioinformatics Batch 22-26. Explore our classmates, memories, gallery, thoughts, and time capsules." />
      {/* Decorative DNA background element */}
      <div className="dna-bg bottom-10 left-1/4 w-96 h-96 pointer-events-none select-none opacity-5">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M40,20 C40,20 80,60 40,100 C0,140 40,180 40,180 M160,20 C160,20 120,60 160,100 C200,140 160,180 160,180"
            fill="none"
            stroke="#1A1712"
            strokeWidth="2"
          ></path>
          <line stroke="#1A1712" strokeWidth="1" x1="45" x2="155" y1="40" y2="40"></line>
          <line stroke="#1A1712" strokeWidth="1" x1="60" x2="140" y1="70" y2="70"></line>
          <line stroke="#1A1712" strokeWidth="1" x1="60" x2="140" y1="130" y2="130"></line>
          <line stroke="#1A1712" strokeWidth="1" x1="45" x2="155" y1="160" y2="160"></line>
        </svg>
      </div>

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left text column */}
        <div className="lg:col-span-5 flex flex-col items-start text-left space-y-8 z-10 min-w-0">
          <div className="space-y-3 w-full">
            <h1 className="text-3xl md:text-4xl lg:text-[2.2rem] xl:text-[2.8rem] font-extrabold text-ink-black tracking-tighter leading-[1.05] uppercase font-headline-lg block">
              BS <span className="block lg:mt-1">BIOINFORMATICS</span>
            </h1>
            <h2 className="font-headline-lg text-headline-lg text-tertiary italic">
              Batch 2022–2026
            </h2>
          </div>

          {/* Asymmetric badges */}
          <div className="flex flex-wrap gap-3 select-none">
            <div className="bg-slime-lime border-[3px] border-ink-black px-4 py-2 neo-shadow -rotate-2 hover:rotate-0 transition-transform cursor-default">
              <span className="font-label-bold text-ink-black">36 Students</span>
            </div>
            <div className="bg-tertiary-fixed-dim border-[3px] border-ink-black px-4 py-2 neo-shadow rotate-3 hover:rotate-0 transition-transform cursor-default">
              <span className="font-label-bold text-ink-black">1 Journey</span>
            </div>
            <div className="bg-secondary-container border-[3px] border-ink-black px-4 py-2 neo-shadow -rotate-1 hover:rotate-0 transition-transform cursor-default">
              <span className="font-label-bold text-ink-black">Countless Memories</span>
            </div>
          </div>

          <p className="font-body-lg text-on-surface-variant max-w-md">
            A community of explorers bridging biology and computation. This is our digital home—a scrapbook of the milestones, the late-night debugging, and the friendships that defined our four-year journey.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
            <Link
              href="/meet-the-class"
              className="inline-flex items-center justify-center gap-2 bg-sunset-coral border-[3px] border-ink-black px-6 py-3.5 neo-shadow neo-shadow-hover neo-shadow-active font-headline-md text-ink-black text-md tracking-wide uppercase transition-all"
            >
              Meet the Class
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
            <Link
              href="/memories"
              className="inline-flex items-center justify-center gap-2 bg-transparent border-[3px] border-ink-black px-6 py-3.5 neo-shadow neo-shadow-hover neo-shadow-active font-headline-md text-ink-black text-md tracking-wide uppercase transition-all"
            >
              View Memories
            </Link>
          </div>
        </div>

        {/* Right slider column */}
        <div className="lg:col-span-7 flex justify-center lg:justify-end z-10 w-full">
          <div className="relative w-full max-w-[620px] bg-white p-5 lg:p-7 pb-16 lg:pb-20 border-[3px] border-ink-black shadow-[12px_12px_0px_#1A1712] rotate-1 hover:rotate-0 transition-all duration-700 group">
            {/* Class of 2026 Rotating Stamp Badge */}
            <div className="absolute -top-8 -right-8 lg:-top-12 lg:-right-12 z-30 animate-rotate-slow select-none">
              <div className="w-24 h-24 lg:w-32 lg:h-32 bg-slime-lime border-[3px] border-ink-black rounded-full flex items-center justify-center p-4 text-center neo-shadow">
                <span className="font-label-bold text-[10px] lg:text-xs leading-tight text-ink-black font-extrabold uppercase">
                  CLASS OF {currentPhoto.year} • BINF '26 •
                </span>
              </div>
            </div>

            {/* Washi Tape */}
            <div className="absolute -top-4 left-1/4 w-32 h-10 washi-tape -rotate-6 z-40 opacity-95 shadow-sm border-x border-ink-black/20 select-none"></div>

            {/* Image viewport */}
            <div className="w-full aspect-[4/3] bg-surface-variant overflow-hidden border-2 border-ink-black/10 relative">
              <Image
                src={currentPhoto.imageUrl}
                alt={`Batch Year ${currentPhoto.year}`}
                fill
                sizes="(max-width: 768px) 100vw, 620px"
                priority
                className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-105"
              />
              
              {/* Year badge indicator overlay */}
              <div className="absolute bottom-4 left-4 bg-ink-black text-slime-lime font-headline-md text-xl px-4 py-2 border-2 border-slime-lime neo-shadow select-none">
                {currentPhoto.year === 2022 ? 'Year 1' :
                 currentPhoto.year === 2023 ? 'Year 2' :
                 currentPhoto.year === 2024 ? 'Year 3' :
                 (currentPhoto.year === 2025 || currentPhoto.year === 2026) ? 'Final Chapter' :
                 currentPhoto.year}
              </div>
            </div>

            {/* Photo captions and slide controls */}
            <div className="mt-8 flex justify-between items-end">
              <div className="max-w-[75%]">
                <p className="font-accent-caption text-ink-black text-2xl lg:text-3xl font-bold tracking-tight">
                  {currentPhoto.year === 2026 ? 'The Whole Squad' : `${currentPhoto.year}–${String(currentPhoto.year + 1).slice(-2)}`}
                </p>
                <p className="font-body-md text-sm mt-1 font-semibold tracking-wider text-primary">
                  {currentPhoto.caption || 'Capturing the steps of our scientific journey.'}
                </p>
              </div>

              {/* Slider Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 border-2 border-ink-black bg-white flex items-center justify-center hover:bg-slime-lime transition-all active:translate-x-[2px] active:translate-y-[2px]"
                >
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 border-2 border-ink-black bg-white flex items-center justify-center hover:bg-slime-lime transition-all active:translate-x-[2px] active:translate-y-[2px]"
                >
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
