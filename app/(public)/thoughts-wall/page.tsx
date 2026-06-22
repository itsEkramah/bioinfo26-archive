'use client'

export const dynamic = 'force-dynamic'

import React, { useState, useEffect } from 'react'
import useSWR from 'swr'

interface StudentStub {
  id: string
  fullName: string
  slug: string
  profilePhoto: string | null
}

interface Thought {
  id: string
  message: string
  noteColor: string
  senderNamePublic: string | null
  isAnonymousToPublic: boolean
  receiver: {
    fullName: string
    slug: string
    profilePhoto: string | null
  } | null
  createdAt: string
  isPendingLocal?: boolean
}

interface ApiResponse {
  success: boolean
  data: Thought[]
}

interface StudentsResponse {
  success: boolean
  data: StudentStub[]
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function ThoughtsWallPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedColor, setSelectedColor] = useState('#fcf3e3')
  const [localPendingThoughts, setLocalPendingThoughts] = useState<Thought[]>([])
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  
  // Form submission state
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Fetch thoughts & student list (for receiver dropdown)
  const { data: response, error, isLoading, mutate } = useSWR<ApiResponse>('/api/thoughts', fetcher)
  const { data: studentsResponse } = useSWR<StudentsResponse>('/api/students', fetcher)

  const thoughts = response?.success ? response.data : []
  const students = studentsResponse?.success ? studentsResponse.data : []

  // Combine remote approved thoughts with local pending ones
  const allThoughts = [...localPendingThoughts, ...thoughts]

  // Auto-clear toast after 4 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type })
  }

  // Handle Note Submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) return

    setIsSubmitting(true)
    const formData = new FormData(e.currentTarget)
    const message = formData.get('message') as string
    const authorName = formData.get('author') as string
    const receiverId = formData.get('receiverId') as string || null
    const isAnonymous = formData.get('isAnonymous') === 'true'

    const payload = {
      message,
      senderNamePublic: isAnonymous ? null : authorName || 'Anonymous',
      isAnonymousToPublic: isAnonymous,
      noteColor: selectedColor,
      receiverId: receiverId || null,
      senderId: null // public guest submission has no authenticated sender student ID
    }

    try {
      const res = await fetch('/api/thoughts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const result = await res.json()

      if (result.success) {
        showToast('Thought submitted for approval!', 'success')
        
        // Find selected receiver student details if any
        const selectedReceiver = students.find(s => s.id === receiverId)

        // Prepend a local pending card
        const pendingThought: Thought = {
          id: `local-pending-${Date.now()}`,
          message: message,
          noteColor: selectedColor,
          senderNamePublic: isAnonymous ? null : authorName,
          isAnonymousToPublic: isAnonymous,
          receiver: selectedReceiver ? {
            fullName: selectedReceiver.fullName,
            slug: selectedReceiver.slug,
            profilePhoto: selectedReceiver.profilePhoto
          } : null,
          createdAt: new Date().toISOString(),
          isPendingLocal: true
        }

        setLocalPendingThoughts((prev) => [pendingThought, ...prev])
        setModalOpen(false)
        e.currentTarget.reset()
        setSelectedColor('#fcf3e3')
      } else {
        showToast(result.error?.message || 'Failed to submit thought.', 'error')
      }
    } catch (err: any) {
      showToast('An unexpected error occurred.', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Tape overlays styling
  const getTapeStyle = (index: number) => {
    const tapes = [
      'bg-secondary-container -top-3 left-1/2 -translate-x-1/2 rotate-3',
      'bg-sunset-coral/60 -top-2 right-4 -rotate-12',
      'bg-slime-lime -top-4 left-6 rotate-1',
      'bg-ink-black/10 -top-3 left-1/4 -rotate-6'
    ]
    return tapes[index % tapes.length]
  }

  // Icons matching content type
  const getIcon = (index: number) => {
    const icons = ['fingerprint', 'science', 'auto_awesome', 'memory', 'terminal', 'coffee', 'cloud_upload', 'groups']
    return icons[index % icons.length]
  }

  return (
    <div className="flex-grow w-full bg-[#fff8f0] pb-20 select-none relative min-h-screen">
      <title>Thoughts Wall | BS Bioinformatics Batch 2022-2026</title>
      <meta name="description" content="Read or post a sticky note memory, inside joke, or message on the BS Bioinformatics Batch 2022-2026 Thoughts Wall." />
      {/* Global Canvas Background */}
      <div className="dna-bg">
        <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 100 Q 250 50 500 100 T 1000 100" fill="transparent" stroke="#1A1712" strokeWidth="1"></path>
          <path d="M0 150 Q 250 100 500 150 T 1000 150" fill="transparent" stroke="#1A1712" strokeWidth="1"></path>
        </svg>
      </div>

      <main className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-12 relative overflow-hidden">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 relative">
          <div>
            <h1 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-ink-black uppercase leading-none">
              Thoughts Wall
            </h1>
            <p className="font-accent-caption text-accent-caption text-secondary mt-2">
              leave something for someone to find later
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="group relative bg-sunset-coral text-ink-black px-8 py-4 border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none font-headline-md text-[20px] transition-all flex items-center gap-3"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              edit_note
            </span>
            LEAVE A THOUGHT
          </button>

          {/* Decorative Sticker */}
          <div className="absolute -top-12 right-0 hidden lg:block animate-rotate-slow">
            <div className="bg-slime-lime border-2 border-ink-black p-4 rotate-12 flex flex-col items-center justify-center shadow-[4px_4px_0px_#1A1712]">
              <span className="font-label-bold text-label-bold text-center leading-tight">
                BIOINFORMATICS
                <br />
                CLASS OF &apos;26
              </span>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && allThoughts.length === 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-x-12 md:gap-y-16">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="bg-white border-2 border-ink-black p-6 min-h-[220px] shadow-[4px_4px_0px_#1A1712] animate-pulse">
                <div className="h-4 bg-surface-variant/40 w-full mb-3"></div>
                <div className="h-4 bg-surface-variant/40 w-5/6 mb-3"></div>
                <div className="h-4 bg-surface-variant/30 w-2/3 mb-10"></div>
                <div className="h-4 bg-surface-variant/20 w-1/3"></div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="border-[3px] border-ink-black bg-error-container text-on-error-container p-6 mb-12 shadow-[4px_4px_0px_#1A1712] font-body-md font-bold text-center">
            Failed to load thoughts. Please try again.
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && allThoughts.length === 0 && (
          <div className="border-[3px] border-ink-black bg-white p-12 text-center text-ink-black/60 font-body-md text-lg shadow-[4px_4px_0px_#1A1712] mb-12">
            The wall is empty! Be the first to leave a thought.
          </div>
        )}

        {/* The Wall Grid */}
        {!error && allThoughts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-x-12 md:gap-y-16 relative" id="wall">
            {allThoughts.map((thought, index) => {
              const tapeStyle = getTapeStyle(index)
              const iconName = getIcon(index)
              const rotation = index % 4 === 0 ? '-rotate-2' : index % 4 === 1 ? 'rotate-3' : index % 4 === 2 ? '-rotate-1' : 'rotate-2'
              const authorLabel = thought.isAnonymousToPublic 
                ? 'ANONYMOUS'
                : thought.senderNamePublic ? thought.senderNamePublic.toUpperCase() : 'ANONYMOUS'

              return (
                <div
                  key={thought.id}
                  className={`relative group transition-all ${rotation}`}
                >
                  <div className={`washi-tape ${tapeStyle}`}></div>
                  
                  <div
                    className="border-2 border-ink-black p-6 pt-10 min-h-[220px] flex flex-col justify-between shadow-[4px_4px_0px_#1A1712] hover:shadow-[8px_8px_0px_#1A1712] hover:-translate-y-1 transition-all relative"
                    style={{ backgroundColor: thought.noteColor }}
                  >
                    {/* Pending Badge */}
                    {thought.isPendingLocal && (
                      <div className="absolute top-2 right-2 bg-yellow-400 border border-ink-black px-1.5 py-0.5 text-[8px] font-extrabold uppercase animate-pulse select-none">
                        PENDING MODERATION
                      </div>
                    )}

                    <div>
                      {/* Classmate Dedication Badge */}
                      {thought.receiver && (
                        <div className="mb-2 text-[10px] font-bold text-ink-black/50 border border-dashed border-ink-black/20 bg-white/40 px-2 py-0.5 inline-block">
                          To: {thought.receiver.fullName}
                        </div>
                      )}
                      <p className="font-handwritten text-xl leading-snug break-words">
                        &quot;{thought.message}&quot;
                      </p>
                    </div>

                    <div className="mt-6 flex justify-between items-center select-none">
                      <span className="font-label-bold text-[12px] uppercase tracking-widest text-ink-black/60">
                        — {authorLabel}
                      </span>
                      <span className="material-symbols-outlined text-ink-black/20">
                        {iconName}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Decorative Science Doodle */}
        <div className="hidden xl:block absolute bottom-0 right-10 pointer-events-none opacity-20 select-none">
          <svg fill="none" height="200" viewBox="0 0 200 200" width="200" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 160C40 160 50 140 80 140C110 140 120 160 150 160C180 160 190 140 190 140" stroke="#1A1712" strokeLinecap="round" strokeWidth="3"></path>
            <circle cx="50" cy="50" r="15" stroke="#1A1712" strokeWidth="3"></circle>
            <circle cx="150" cy="40" r="10" stroke="#1A1712" strokeWidth="3"></circle>
            <path d="M100 20L100 60" stroke="#1A1712" strokeDasharray="8 8" strokeWidth="3"></path>
          </svg>
        </div>
      </main>

      {/* Thought Modal Form */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-ink-black/40 backdrop-blur-sm">
          <div className="bg-[#fff8f0] border-2 border-ink-black w-full max-w-lg shadow-[10px_10px_0px_#1A1712] p-8 relative overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/felt.png')]">
            <button
              className="absolute top-4 right-4 text-ink-black hover:rotate-90 transition-transform"
              onClick={() => setModalOpen(false)}
            >
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>

            <h2 className="font-headline-lg text-[32px] uppercase mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary">edit_square</span>
              Leave a Thought
            </h2>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="font-label-bold text-label-bold uppercase block mb-2">The Message</label>
                <textarea
                  className="w-full bg-white border-2 border-ink-black p-4 font-handwritten text-xl focus:ring-0 focus:border-tertiary shadow-[4px_4px_0px_#1A1712] min-h-[120px] placeholder:opacity-30"
                  name="message"
                  placeholder="Type your heartfelt memory here..."
                  required
                  minLength={10}
                  maxLength={500}
                ></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-label-bold text-label-bold uppercase block mb-2">Your Name</label>
                  <input
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold focus:ring-0 focus:border-tertiary"
                    name="author"
                    placeholder="e.g. CodeWiz &apos;26"
                    type="text"
                  />
                </div>

                <div>
                  <label className="font-label-bold text-label-bold uppercase block mb-2">Dedicate to Classmate (Optional)</label>
                  <select
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold focus:ring-0 focus:border-tertiary text-sm"
                    name="receiverId"
                  >
                    <option value="">-- General Wall --</option>
                    {students.map((student) => (
                      <option key={student.id} value={student.id}>
                        {student.fullName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-label-bold text-label-bold uppercase block mb-2">Anonymity</label>
                  <select
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold focus:ring-0 focus:border-tertiary text-sm"
                    name="isAnonymous"
                  >
                    <option value="false">Show my name publicly</option>
                    <option value="true">Keep me anonymous</option>
                  </select>
                </div>

                <div>
                  <label className="font-label-bold text-label-bold uppercase block mb-2">Note Color</label>
                  <div className="flex gap-2 h-[48px]">
                    {['#E6DEFF', '#D1FAE5', '#fcf3e3', '#ffdad2', '#FEF08A', '#FECACA', '#FED7AA'].map((color) => (
                      <button
                        key={color}
                        className={`w-full h-full border-2 border-ink-black cursor-pointer hover:scale-105 transition-transform ${
                          selectedColor === color ? 'scale-110 ring-2 ring-tertiary' : ''
                        }`}
                        style={{ backgroundColor: color }}
                        onClick={() => setSelectedColor(color)}
                        type="button"
                      ></button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  disabled={isSubmitting}
                  className="bg-slime-lime text-ink-black px-8 py-3 border-2 border-ink-black font-headline-md text-[18px] shadow-[4px_4px_0px_#1A1712] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none flex items-center gap-2 transition-all disabled:opacity-50"
                  type="submit"
                >
                  {isSubmitting ? 'POSTING...' : 'POST TO WALL'}
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Floating Neobrutalist Toast Messages */}
      {toast && (
        <div className="fixed bottom-8 right-8 z-[150] animate-in slide-in-from-bottom duration-300">
          <div
            className={`border-4 border-ink-black px-6 py-4 font-headline-md text-lg shadow-[6px_6px_0px_#1A1712] flex items-center gap-3 uppercase select-none ${
              toast.type === 'success' ? 'bg-slime-lime text-ink-black' : 'bg-red-400 text-white'
            }`}
          >
            <span className="material-symbols-outlined">
              {toast.type === 'success' ? 'check_circle' : 'warning'}
            </span>
            {toast.message}
          </div>
        </div>
      )}
    </div>
  )
}
