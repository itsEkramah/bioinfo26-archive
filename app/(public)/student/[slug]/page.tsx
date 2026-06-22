'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import useSWR from 'swr'

interface Student {
  id: string
  slug: string
  fullName: string
  registrationNumber: string
  profilePhoto: string | null
  firstYearPhoto: string | null
  coverPhoto: string | null
  shortBio: string | null
  fullBio: string | null
  favoriteMemory: string | null
  mostEmbarrassingMoment: string | null
  mostUsedPhrase: string | null
  adviceToJuniors: string | null
  messageToFutureSelf: string | null
  bestFriendTag: string | null
  futureGoal: string | null
  skills: string[]
  achievements: string[]
  socialLinks: {
    linkedin?: string
    github?: string
    email?: string
    instagram?: string
  } | null
  displayOrder: number | null
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function StudentProfile({ params }: { params: { slug: string } }) {
  const { slug } = params
  
  const defaultAvatar = 'https://res.cloudinary.com/bioinfo26/image/upload/v1/placeholders/avatar.jpg'

  // ALL hooks MUST be called before any conditional returns (React rules of hooks)
  // Fetch detailed student profile
  const { data: profileResponse, error: profileError, isLoading: isProfileLoading } = useSWR<{
    success: boolean
    data: Student
  }>(`/api/students/${slug}`, fetcher)

  // Fetch all students to build Previous/Next navigation links
  const { data: listResponse } = useSWR<{
    success: boolean
    data: { id: string; slug: string; fullName: string; displayOrder: number }[]
  }>('/api/students', fetcher)

  // Growth slider before/after state (0 = 2026/now, 100 = 2022/then)
  const [sliderValue, setSliderValue] = useState(50)

  // Image source state for error fallbacks
  const [profileImgSrc, setProfileImgSrc] = useState(defaultAvatar)
  const [firstYearImgSrc, setFirstYearImgSrc] = useState(defaultAvatar)

  // Time capsule sealing states
  const [showSealModal, setShowSealModal] = useState(false)
  const [isSealing, setIsSealing] = useState(false)
  const [capsuleGoal, setCapsuleGoal] = useState('')
  const [capsuleMessage, setCapsuleMessage] = useState('')
  const [isPublicCapsule, setIsPublicCapsule] = useState(false)
  const [sealError, setSealError] = useState<string | null>(null)
  const [sealSuccess, setSealSuccess] = useState<string | null>(null)

  // Countdown timer for 2031 time capsule
  const [timeLeft, setTimeLeft] = useState({
    years: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const targetDate = new Date('2031-07-15T00:00:00Z')
    
    const updateCountdown = () => {
      const now = new Date()
      const diff = targetDate.getTime() - now.getTime()
      
      if (diff <= 0) {
        setTimeLeft({ years: 0, days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }
      
      const msInSecond = 1000
      const msInMinute = 60 * 1000
      const msInHour = 60 * 60 * 1000
      const msInDay = 24 * 60 * 60 * 1000
      const msInYear = 365.25 * 24 * 60 * 60 * 1000
      
      let remaining = diff
      
      const years = Math.floor(remaining / msInYear)
      remaining %= msInYear
      
      const days = Math.floor(remaining / msInDay)
      remaining %= msInDay
      
      const hours = Math.floor(remaining / msInHour)
      remaining %= msInHour
      
      const minutes = Math.floor(remaining / msInMinute)
      remaining %= msInMinute
      
      const seconds = Math.floor(remaining / msInSecond)
      
      setTimeLeft({ years, days, hours, minutes, seconds })
    }
    
    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)
    return () => clearInterval(interval)
  }, [])

  // Sync image sources when student data loads
  const student = profileResponse?.success ? profileResponse.data : null

  // Fetch student's time capsule status
  const { data: capsuleResponse, mutate: mutateCapsule } = useSWR<{
    success: boolean
    data?: { sealed: boolean; unlockDate: string }
  }>(student ? `/api/timecapsule/${student.id}` : null, fetcher)

  const isSealed = !!(capsuleResponse?.success && capsuleResponse.data?.sealed)

  const handleSealSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSealError(null)
    setSealSuccess(null)
    
    const hasGoal = capsuleGoal.trim().length >= 3
    const hasMessage = capsuleMessage.trim().length >= 10
    
    if (!hasGoal && !hasMessage) {
      setSealError('Please fill out either a public future goal (min 3 characters) or a private capsule message (min 10 characters).')
      return
    }
    
    setIsSealing(true)
    
    try {
      const formData = new FormData()
      formData.append('studentId', student!.id)
      if (capsuleGoal.trim()) {
        formData.append('futureGoal', capsuleGoal.trim())
      }
      if (capsuleMessage.trim()) {
        formData.append('message', capsuleMessage.trim())
      }
      formData.append('isPublic', String(isPublicCapsule))
      
      const res = await fetch('/api/timecapsule', {
        method: 'POST',
        body: formData,
      })
      
      const result = await res.json()
      
      if (result.success) {
        setSealSuccess('Time capsule sealed successfully! See you in 2031!')
        // Optimistically mutate cache
        mutateCapsule({
          success: true,
          data: { sealed: true, unlockDate: '2031-07-15T00:00:00.000Z' }
        }, false)
        
        // Reload after success to refresh display
        setTimeout(() => {
          setShowSealModal(false)
          window.location.reload()
        }, 1500)
      } else {
        setSealError(result.error?.message || 'Failed to seal capsule.')
      }
    } catch (err: any) {
      setSealError('Error submitting capsule.')
    } finally {
      setIsSealing(false)
    }
  }

  useEffect(() => {
    if (student) {
      setProfileImgSrc(student.profilePhoto || defaultAvatar)
      setFirstYearImgSrc(student.firstYearPhoto || defaultAvatar)
    }
  }, [student])

  // Loading state
  if (isProfileLoading) {
    return (
      <div className="flex-grow w-full max-w-[1400px] mx-auto px-margin-mobile md:px-margin-desktop py-12 flex justify-center items-center">
        <div className="text-center font-headline-md text-2xl text-ink-black animate-pulse">
          Loading Mate Profile...
        </div>
      </div>
    )
  }

  // Error state
  if (profileError || !student) {
    return (
      <div className="flex-grow w-full max-w-[1400px] mx-auto px-margin-mobile md:px-margin-desktop py-12">
        <div className="border-[3px] border-ink-black bg-error-container text-on-error-container p-6 shadow-[4px_4px_0px_#1A1712] font-body-md font-bold text-center">
          Mate profile not found or failed to load.
          <div className="mt-4">
            <Link href="/meet-the-class" className="underline hover:text-tertiary">
              Back to Meet the Class
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Calculate Previous and Next classmates in the batch
  let prevStudent = null
  let nextStudent = null

  if (listResponse?.success && listResponse.data) {
    const list = listResponse.data
    const currentIndex = list.findIndex((s) => s.slug === slug)

    if (currentIndex !== -1) {
      const prevIndex = currentIndex === 0 ? list.length - 1 : currentIndex - 1
      const nextIndex = currentIndex === list.length - 1 ? 0 : currentIndex + 1
      prevStudent = list[prevIndex]
      nextStudent = list[nextIndex]
    }
  }

  // Extract social links securely
  const linkedin = student.socialLinks?.linkedin || ''
  const github = student.socialLinks?.github || ''
  const emailAddress = student.socialLinks?.email || ''
  const instagram = student.socialLinks?.instagram || ''

  return (
    <div className="flex-grow w-full bg-[#FAF1E1] pb-12">
      <title>{`${student.fullName} | Classmate Profile`}</title>
      <meta name="description" content={student.shortBio || `Digital archive profile for ${student.fullName} of BS Bioinformatics Batch 2022-2026.`} />
      {/* Subtle Paper Grain Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[url('https://www.transparenttextures.com/patterns/felt.png')] opacity-8"></div>

      <main className="max-w-[1400px] mx-auto px-margin-mobile md:px-margin-desktop py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
        
        {/* Left Panel: Sticky Student Info */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 h-fit">
          <div className="relative group">
            {/* Polaroid Frame */}
            <div className="bg-white p-6 pb-16 border-[2.5px] border-ink-black shadow-[8px_8px_0px_#1A1712] rotate-[-1.5deg] group-hover:rotate-[0deg] transition-all duration-300">
              {/* Washi Tape Decor */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-sunset-coral/80 backdrop-blur-[1px] -rotate-3 px-8 py-1 font-headline-md text-sm border-2 border-ink-black/20 text-ink-black select-none z-10">
                Batch of '26
              </div>

              {/* Photo Viewport */}
              <div className="aspect-square bg-surface-container overflow-hidden border-2 border-ink-black mb-6 relative">
                <Image
                  src={profileImgSrc}
                  alt={student.fullName}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                  className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
                  onError={() => {
                    setProfileImgSrc('https://res.cloudinary.com/bioinfo26/image/upload/v1/placeholders/avatar.jpg')
                  }}
                />
              </div>

              {/* Title Identity */}
              <div className="pt-2 text-center">
                <h1 className="font-headline-lg text-[44px] lg:text-[50px] leading-[0.9] text-ink-black mb-2 uppercase font-extrabold tracking-tighter">
                  {student.fullName}
                </h1>
                <p className="font-label-bold text-xs text-tertiary tracking-widest font-bold">
                  REG NO: {student.registrationNumber}
                </p>
              </div>
            </div>

            {/* Social / Contact Drawer */}
            <div className="mt-8 flex justify-center gap-4">
              {emailAddress && (
                <a
                  href={`mailto:${emailAddress}`}
                  title="Email"
                  className="w-12 h-12 flex items-center justify-center bg-white border-2 border-ink-black shadow-[2px_2px_0px_#1A1712] hover:translate-y-[-2px] hover:translate-x-[-2px] hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                >
                  <span className="material-symbols-outlined text-ink-black">alternate_email</span>
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn"
                  className="w-12 h-12 flex items-center justify-center bg-tertiary-fixed border-2 border-ink-black shadow-[2px_2px_0px_#1A1712] hover:translate-y-[-2px] hover:translate-x-[-2px] hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                >
                  <span className="material-symbols-outlined text-ink-black">share</span>
                </a>
              )}
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub"
                  className="w-12 h-12 flex items-center justify-center bg-secondary-container border-2 border-ink-black shadow-[2px_2px_0px_#1A1712] hover:translate-y-[-2px] hover:translate-x-[-2px] hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                >
                  <span className="material-symbols-outlined text-ink-black">link</span>
                </a>
              )}
            </div>
          </div>
        </aside>

        {/* Right Panel: Scrollable Scrapbook Content */}
        <section className="lg:col-span-7 space-y-12">
          
          {/* 1. THE STORY / BIOGRAPHY */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="bg-sunset-coral text-white font-label-bold px-2 py-1 border-2 border-ink-black">
                01
              </span>
              <h2 className="font-headline-md text-2xl text-ink-black uppercase font-bold">
                THE STORY
              </h2>
            </div>

            <div className="relative pl-6 border-l-2 border-ink-black/20 space-y-6">
              {/* Full Bio Story Beat */}
              <div className="bg-white p-6 border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] relative hover:rotate-1 transition-all duration-300">
                <h3 className="font-headline-md text-xl text-tertiary mb-2 italic">Biography</h3>
                <p className="font-body-md text-ink-black leading-relaxed whitespace-pre-wrap">
                  {student.fullBio || student.shortBio || 'Coming soon! A chronicle of the academic and personal achievements over these 4 years.'}
                </p>
              </div>

              {/* Personality Question: Advice to Juniors */}
              {student.adviceToJuniors && (
                <div className="bg-[#E6DEFF] p-6 border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] relative hover:-rotate-1 transition-all duration-300">
                  <h3 className="font-headline-md text-xl text-primary mb-2 italic">Advice to Juniors</h3>
                  <p className="font-body-md text-ink-black leading-relaxed">
                    "{student.adviceToJuniors}"
                  </p>
                </div>
              )}

              {/* Personality Question: Embarrassing Moment */}
              {student.mostEmbarrassingMoment && (
                <div className="bg-[#FFDAD6] p-6 border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] relative hover:rotate-1 transition-all duration-300">
                  <h3 className="font-headline-md text-xl text-error mb-2 italic">Most Embarrassing Moment</h3>
                  <p className="font-body-md text-ink-black leading-relaxed">
                    "{student.mostEmbarrassingMoment}"
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 2. THEN VS NOW GROWTH SLIDER */}
          <div className="bg-white p-6 border-2 border-ink-black shadow-[6px_6px_0px_#1A1712]">
            <h2 className="font-headline-md text-2xl text-ink-black uppercase tracking-tight mb-6">
              GROWTH ARC (2022 vs 2026)
            </h2>

            <div className="relative w-full aspect-[16/10] overflow-hidden border-2 border-ink-black bg-surface-dim select-none">
              {/* 2022 Image (Bottom Layer) */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={firstYearImgSrc}
                  alt="Then (2022)"
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="w-full h-full object-cover object-top"
                  onError={() => {
                    setFirstYearImgSrc('https://res.cloudinary.com/bioinfo26/image/upload/v1/placeholders/avatar.jpg')
                  }}
                />
              </div>

              {/* 2026 Image (Top Layer, Width Clipped) */}
              <div
                className="absolute inset-0 z-10"
                style={{ clipPath: `inset(0 ${sliderValue}% 0 0)` }}
              >
                <Image
                  src={profileImgSrc}
                  alt="Now (2026)"
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="w-full h-full object-cover object-top"
                  onError={() => {
                    setProfileImgSrc('https://res.cloudinary.com/bioinfo26/image/upload/v1/placeholders/avatar.jpg')
                  }}
                />
              </div>

              {/* Draggable Divider Handle */}
              <div
                className="absolute top-0 bottom-0 z-20 w-1 bg-ink-black cursor-ew-resize"
                style={{ left: `${100 - sliderValue}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-slime-lime border-2 border-ink-black rounded-full shadow-[2px_2px_0px_#1A1712] flex items-center justify-center pointer-events-none">
                  <span className="material-symbols-outlined text-ink-black text-sm">unfold_more</span>
                </div>
              </div>

              {/* Labels */}
              <div className="absolute top-4 left-4 z-30 bg-ink-black text-slime-lime font-label-bold text-xs px-2 py-1 border border-slime-lime">
                2026 (Now)
              </div>
              <div className="absolute top-4 right-4 z-30 bg-sunset-coral text-white font-label-bold text-xs px-2 py-1 border border-ink-black">
                2022 (Then)
              </div>

              {/* Range Slider for dragging overlay width */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderValue}
                onChange={(e) => setSliderValue(parseInt(e.target.value))}
                className="absolute inset-0 opacity-0 cursor-ew-resize z-40 w-full h-full"
              />
            </div>
            <p className="font-caption-hand text-right text-tertiary mt-2">
              Slide to review the growth
            </p>
          </div>

          {/* 3. STICKY NOTE: CORE MEMORY & VISION */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Memory Sticky Note */}
            <div className="bg-[#FEF2BA] p-6 border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] rotate-2 hover:rotate-0 transition-all duration-300 relative min-h-[220px] flex flex-col justify-between">
              {/* Paper Washi Tape Overlay at top */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-secondary-container/60 border border-ink-black/20 z-10"></div>
              
              <div>
                <h3 className="font-headline-md text-lg font-bold mb-2 text-ink-black uppercase">
                  FAVORITE MEMORY
                </h3>
                <p className="font-caption-hand text-lg text-ink-black/80 leading-snug">
                  {student.favoriteMemory ? `"${student.favoriteMemory}"` : '"No specific memory written yet. Looking forward to our graduation!"'}
                </p>
              </div>
              
              {student.mostUsedPhrase && (
                <div className="border-t border-ink-black/15 pt-2 mt-4 text-xs font-semibold text-ink-black/55 tracking-wider">
                  MOST USED PHRASE: "{student.mostUsedPhrase}"
                </div>
              )}
            </div>

            {/* Time Capsule Sticky Note */}
            <div className="bg-ink-black text-white p-6 border-4 border-ink-black shadow-[4px_4px_0px_#1A1712] relative min-h-[280px] flex flex-col justify-between overflow-hidden group -rotate-1 hover:rotate-0 transition-all duration-300">
              {/* Pulsating protection lasers overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slime-lime/5 via-transparent to-transparent pointer-events-none"></div>
              
              {isSealed ? (
                <>
                  <div className="z-10">
                    <h3 className="font-headline-md text-lg font-bold mb-2 uppercase text-slime-lime flex items-center gap-2">
                      <span className="material-symbols-outlined animate-pulse">lock</span>
                      TIME CAPSULE VAULT
                    </h3>
                    <p className="font-label-bold text-[10px] tracking-widest text-white/40 uppercase mb-4">
                      Sealed until July 15, 2031
                    </p>

                    {/* Cool capsule animation */}
                    <div className="flex justify-center items-center py-4 relative">
                      {/* Floating lock rays */}
                      <div className="absolute w-20 h-20 rounded-full border border-dashed border-slime-lime/20 animate-spin-slow"></div>
                      
                      {/* The Capsule Capsule shape */}
                      <div className="w-10 h-16 border-2 border-slime-lime rounded-full relative flex flex-col justify-between p-1 bg-ink-black overflow-hidden group-hover:scale-105 transition-transform duration-500 shadow-[0_0_15px_rgba(220,255,92,0.1)]">
                        {/* Top half representing medicine capsule */}
                        <div className="w-full h-1/2 bg-slime-lime/20 rounded-t-full border-b border-slime-lime/30 flex items-center justify-center">
                          <span className="material-symbols-outlined text-[10px] text-slime-lime animate-bounce">shield</span>
                        </div>
                        {/* Bottom half */}
                        <div className="w-full h-1/2 rounded-b-full bg-ink-black flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-slime-lime animate-ping"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Countdown grid */}
                  <div className="grid grid-cols-5 gap-1.5 text-center mt-2 z-10 border-t border-white/10 pt-4">
                    <div>
                      <div className="font-mono text-base md:text-lg font-bold text-slime-lime">{timeLeft.years}</div>
                      <div className="text-[8px] font-label-bold text-white/40 uppercase">Yrs</div>
                    </div>
                    <div>
                      <div className="font-mono text-base md:text-lg font-bold text-slime-lime">{timeLeft.days}</div>
                      <div className="text-[8px] font-label-bold text-white/40 uppercase">Days</div>
                    </div>
                    <div>
                      <div className="font-mono text-base md:text-lg font-bold text-slime-lime">{String(timeLeft.hours).padStart(2, '0')}</div>
                      <div className="text-[8px] font-label-bold text-white/40 uppercase">Hrs</div>
                    </div>
                    <div>
                      <div className="font-mono text-base md:text-lg font-bold text-slime-lime">{String(timeLeft.minutes).padStart(2, '0')}</div>
                      <div className="text-[8px] font-label-bold text-white/40 uppercase">Mins</div>
                    </div>
                    <div>
                      <div className="font-mono text-base md:text-lg font-bold text-[#FF8E7A]">{String(timeLeft.seconds).padStart(2, '0')}</div>
                      <div className="text-[8px] font-label-bold text-white/40 uppercase">Secs</div>
                    </div>
                  </div>

                  {student.futureGoal && (
                    <div className="border-t border-white/15 pt-3 mt-4 text-center z-10 select-text">
                      <span className="font-label-bold text-[9px] tracking-widest text-slime-lime uppercase block mb-1">
                        VISION 2031
                      </span>
                      <p className="font-caption-hand text-md text-white/95 leading-tight italic">
                        "{student.futureGoal}"
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <div className="z-10 flex flex-col justify-between h-full min-h-[250px]">
                  <div>
                    <h3 className="font-headline-md text-lg font-bold mb-2 uppercase text-[#FF8E7A] flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#FF8E7A]">lock_open</span>
                      TIME CAPSULE VAULT
                    </h3>
                    <p className="font-label-bold text-[10px] tracking-widest text-[#FF8E7A]/70 uppercase mb-4">
                      Capsule is currently open
                    </p>

                    {/* Open capsule animation */}
                    <div className="flex justify-center items-center py-4 relative">
                      <div className="flex flex-col gap-2 items-center relative">
                        <div className="w-10 h-7 border-2 border-dashed border-[#FF8E7A] rounded-t-full bg-[#FF8E7A]/10 flex items-center justify-center animate-bounce">
                          <span className="material-symbols-outlined text-[10px] text-[#FF8E7A]">mail</span>
                        </div>
                        <div className="w-10 h-7 border-2 border-[#FF8E7A] rounded-b-full bg-ink-black flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#FF8E7A] animate-ping"></div>
                        </div>
                      </div>
                    </div>

                    <p className="font-body-sm text-xs text-white/60 text-center px-2 mt-2 leading-relaxed">
                      Lock away your predictions, messages to your future self, and goals for 2031.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowSealModal(true)}
                    className="w-full bg-[#FF8E7A] hover:bg-[#ff7961] text-ink-black border-2 border-ink-black py-2.5 font-headline-md text-xs uppercase shadow-[2px_2px_0px_#1A1712] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all flex items-center justify-center gap-2 mt-4"
                  >
                    Write & Seal Capsule
                    <span className="material-symbols-outlined text-xs">key</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 4. STICKER WALL: ACHIEVEMENTS */}
          {student.achievements.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-headline-md text-xl text-ink-black uppercase flex items-center gap-2">
                ACHIEVEMENT UNLOCKED
                <span className="material-symbols-outlined text-tertiary">trophy</span>
              </h2>

              <div className="flex flex-wrap gap-6">
                {student.achievements.map((achievement, index) => {
                  const colors = ['bg-[#FFB4A3]', 'bg-[#D6CCFF]', 'bg-[#B5F0CE]', 'bg-[#FFDAD2]']
                  const rotations = ['rotate-[-10deg]', 'rotate-[15deg]', 'rotate-[-5deg]', 'rotate-[8deg]']
                  const icons = ['workspace_premium', 'volunteer_activism', 'sports_soccer', 'code']

                  return (
                    <div
                      key={index}
                      className={`w-24 h-24 rounded-full border-2 border-ink-black shadow-[2px_2px_0px_#1A1712] flex flex-col items-center justify-center p-2 text-center transition-all duration-300 hover:scale-110 ${
                        colors[index % colors.length]
                      } ${rotations[index % rotations.length]}`}
                    >
                      <span className="material-symbols-outlined text-ink-black mb-1">
                        {icons[index % icons.length]}
                      </span>
                      <p className="text-[9px] font-bold leading-none uppercase text-ink-black font-label-bold">
                        {achievement}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* 5. PREVIOUS / NEXT STUDENT NAVIGATION */}
          <div className="flex justify-between items-center py-8 border-t-2 border-ink-black select-none">
            {prevStudent ? (
              <Link href={`/student/${prevStudent.slug}`} className="flex items-center gap-2 group text-left">
                <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">
                  arrow_back
                </span>
                <div className="flex flex-col">
                  <span className="font-label-bold text-[9px] text-ink-black/45 tracking-widest uppercase">
                    PREVIOUS MATE
                  </span>
                  <span className="font-headline-md text-sm md:text-md uppercase font-extrabold text-ink-black group-hover:text-tertiary">
                    {prevStudent.fullName}
                  </span>
                </div>
              </Link>
            ) : (
              <div></div>
            )}

            {nextStudent ? (
              <Link href={`/student/${nextStudent.slug}`} className="flex items-center gap-2 group text-right">
                <div className="flex flex-col">
                  <span className="font-label-bold text-[9px] text-ink-black/45 tracking-widest uppercase">
                    NEXT MATE
                  </span>
                  <span className="font-headline-md text-sm md:text-md uppercase font-extrabold text-ink-black group-hover:text-tertiary">
                    {nextStudent.fullName}
                  </span>
                </div>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Link>
            ) : (
              <div></div>
            )}
          </div>
        </section>
      </main>

      {/* Time Capsule Sealing Modal */}
      {showSealModal && (
        <div className="fixed inset-0 bg-ink-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#FAF1E1] border-4 border-ink-black shadow-[8px_8px_0px_#1A1712] w-full max-w-lg p-6 relative select-text">
            {/* Close button */}
            <button 
              onClick={() => setShowSealModal(false)}
              className="absolute top-4 right-4 w-8 h-8 border-2 border-ink-black bg-[#FFDAD6] flex items-center justify-center hover:bg-sunset-coral transition-colors"
            >
              <span className="material-symbols-outlined text-sm font-bold text-ink-black">close</span>
            </button>
            
            <h3 className="font-headline-md text-xl uppercase font-extrabold text-ink-black mb-1 flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary">lock</span>
              Seal Capsule: {student.fullName}
            </h3>
            <p className="font-label-bold text-[10px] text-ink-black/60 tracking-wider uppercase mb-6">
              Unlock Date: July 15, 2031
            </p>

            {sealError && (
              <div className="mb-4 bg-[#FFDAD6] border-2 border-ink-black p-3 font-body-sm font-bold text-tertiary">
                {sealError}
              </div>
            )}

            {sealSuccess && (
              <div className="mb-4 bg-[#b5f0ce] border-2 border-ink-black p-3 font-body-sm font-bold text-[#175038]">
                {sealSuccess}
              </div>
            )}

            <form onSubmit={handleSealSubmit} className="space-y-4 font-body-md text-sm text-ink-black">
              {/* Goal input */}
              <div className="flex flex-col gap-1">
                <label className="font-label-bold text-xs uppercase text-ink-black/70">
                  1. My 2031 Future Goal / Vision (Public)
                </label>
                <input
                  type="text"
                  value={capsuleGoal}
                  onChange={(e) => setCapsuleGoal(e.target.value)}
                  placeholder="e.g. Zurich PhD student mapping genomic sequences..."
                  className="border-2 border-ink-black bg-white p-2.5 outline-none focus:ring-1 focus:ring-primary shadow-[2px_2px_0px_#1A1712]"
                  maxLength={500}
                />
                <span className="text-[10px] text-ink-black/45 italic">
                  This will be displayed publicly on your profile page and in classmate directory.
                </span>
              </div>

              {/* Message input */}
              <div className="flex flex-col gap-1">
                <label className="font-label-bold text-xs uppercase text-ink-black/70">
                  2. Message to Your Future Self (Private)
                </label>
                <textarea
                  value={capsuleMessage}
                  onChange={(e) => setCapsuleMessage(e.target.value)}
                  placeholder="Write a message to be locked in the capsule until July 15, 2031..."
                  rows={4}
                  className="border-2 border-ink-black bg-white p-2.5 outline-none focus:ring-1 focus:ring-primary shadow-[2px_2px_0px_#1A1712]"
                  maxLength={5000}
                />
                <span className="text-[10px] text-ink-black/45 italic">
                  This will be sealed and kept hidden from everyone until July 15, 2031.
                </span>
              </div>

              {/* Privacy options */}
              <div className="flex items-start gap-2 pt-2 select-none">
                <input
                  type="checkbox"
                  id="isPublicCapsule"
                  checked={isPublicCapsule}
                  onChange={(e) => setIsPublicCapsule(e.target.checked)}
                  className="w-4 h-4 border-2 border-ink-black accent-slime-lime cursor-pointer mt-0.5"
                />
                <label htmlFor="isPublicCapsule" className="font-label-bold text-xs uppercase tracking-wide cursor-pointer text-ink-black/80">
                  Make my capsule message public after unlocking in 2031
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSealing || !!sealSuccess}
                className="w-full bg-slime-lime hover:bg-[#b0f34c] text-ink-black border-4 border-ink-black py-3 font-headline-md text-sm uppercase shadow-[3px_3px_0px_#1A1712] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-4"
              >
                {isSealing ? (
                  <>
                    Sealing Capsule...
                    <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
                  </>
                ) : sealSuccess ? (
                  <>
                    Sealed! 🔒
                  </>
                ) : (
                  <>
                    Seal Capsule Lock 🔒
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
