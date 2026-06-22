'use client'

export const dynamic = 'force-dynamic'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import useSWR from 'swr'

interface GuestbookEntry {
  id: string
  name: string
  role: 'TEACHER' | 'FACULTY' | 'JUNIOR' | 'ALUMNI' | 'GUEST'
  institution: string | null
  message: string
  photoUrl: string | null
  signatureUrl: string | null
  noteColor?: string | null
  createdAt: string
  isPendingLocal?: boolean
}

interface ApiResponse {
  success: boolean
  data: GuestbookEntry[]
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

function GuestbookPostcard({ entry, index, formatRole }: { entry: GuestbookEntry; index: number; formatRole: (role: string) => string }) {
  const rotationStyle = { transform: `rotate(${index % 2 === 0 ? 1.5 : -1}deg)` }
  const bgStyle = entry.noteColor || (index % 3 === 0 ? '#ffffff' : index % 3 === 1 ? '#FAF1E1' : '#E0F2FE')

  const [photoSrc, setPhotoSrc] = useState<string | null>(entry.photoUrl)
  const [sigSrc, setSigSrc] = useState<string | null>(entry.signatureUrl)

  return (
    <div
      className="p-6 border-2 border-ink-black shadow-[6px_6px_0px_#1A1712] hover:shadow-[10px_10px_0px_#1A1712] hover:-translate-y-1 relative flex flex-col min-h-[320px] hover:rotate-0 hover:scale-[1.01] transition-all duration-300"
      style={{ backgroundColor: bgStyle, ...rotationStyle }}
    >
      {/* Washi Tape overlay */}
      <div className="absolute -top-3 left-1/4 w-16 h-6 washi-tape opacity-80 -rotate-2 border border-ink-black/10 z-10 mix-blend-multiply"></div>

      {/* Pending Local Indicator */}
      {entry.isPendingLocal && (
        <div className="absolute top-4 left-4 bg-yellow-400 border border-ink-black px-1.5 py-0.5 text-[8px] font-extrabold uppercase animate-pulse select-none z-20">
          PENDING MODERATION
        </div>
      )}

      {/* Card Header & Stamp */}
      <div className="mb-6 flex justify-between select-none">
        <span className="material-symbols-outlined text-tertiary">
          {entry.isPendingLocal ? 'hourglass_empty' : 'favorite'}
        </span>
        <div className="text-right">
          <p className="text-[10px] font-label-bold uppercase tracking-widest text-on-surface-variant">Stamp</p>
          <div className="w-10 h-12 border border-dashed border-ink-black flex items-center justify-center bg-surface-container-low overflow-hidden relative">
            {photoSrc ? (
              <Image
                src={photoSrc}
                fill
                sizes="40px"
                className="w-full h-full object-cover"
                alt="stamp"
                onError={() => setPhotoSrc(null)}
              />
            ) : (
              <span className="material-symbols-outlined text-sm text-ink-black/30">science</span>
            )}
          </div>
        </div>
      </div>

      {/* Message Body */}
      <p className="font-body-md text-ink-black leading-relaxed flex-grow italic break-words">
        &quot;{entry.message}&quot;
      </p>

      {/* Signature and Author Footer */}
      <div className="mt-8 text-right self-end border-t border-ink-black/10 pt-4 w-full flex flex-col items-end">
        {sigSrc && (
          <div className="h-10 mb-1 relative w-24">
            <Image
              src={sigSrc}
              fill
              sizes="96px"
              className="h-full w-full object-contain mix-blend-multiply"
              alt="signature"
              onError={() => setSigSrc(null)}
            />
          </div>
        )}
        <p className="font-headline-md text-[18px] text-ink-black">{entry.name}</p>
        <p className="font-label-bold text-[12px] text-on-surface-variant">
          {formatRole(entry.role)}
          {entry.institution ? ` (${entry.institution})` : ''}
        </p>
      </div>
    </div>
  )
}

export default function GuestbookPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedColor, setSelectedColor] = useState('#ffffff')
  const [localPendingEntries, setLocalPendingEntries] = useState<GuestbookEntry[]>([])
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Fetch entries
  const { data: response, error, isLoading } = useSWR<ApiResponse>('/api/guestbook', fetcher)

  const entries = response?.success ? response.data : []
  const allEntries = [...localPendingEntries, ...entries]

  // Auto-clear toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type })
  }

  // Format roles for human-friendly output
  const formatRole = (role: string) => {
    const mapping: Record<string, string> = {
      TEACHER: 'Teacher',
      FACULTY: 'Faculty Member',
      JUNIOR: 'Junior Student',
      ALUMNI: 'Alumnus',
      GUEST: 'Guest Speaker / Friend',
    }
    return mapping[role] || role
  }

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) return

    setIsSubmitting(true)
    const form = e.currentTarget
    const formData = new FormData(form)
    formData.append('noteColor', selectedColor)

    try {
      const res = await fetch('/api/guestbook', {
        method: 'POST',
        body: formData, // Automatically sets correct content-type header for multipart/form-data
      })
      const result = await res.json()

      if (result.success) {
        showToast('Guestbook entry submitted for approval!', 'success')

        // Read files locally to preview in the pending state
        const name = formData.get('name') as string
        const role = formData.get('role') as any
        const institution = formData.get('institution') as string || null
        const message = formData.get('message') as string
        const email = formData.get('email') as string || null

        // Try reading files as local object URLs for preview
        let photoUrl: string | null = null
        const photoFile = formData.get('photo')
        if (photoFile && photoFile instanceof File && photoFile.size > 0) {
          photoUrl = URL.createObjectURL(photoFile)
        }

        let signatureUrl: string | null = null
        const signatureFile = formData.get('signature')
        if (signatureFile && signatureFile instanceof File && signatureFile.size > 0) {
          signatureUrl = URL.createObjectURL(signatureFile)
        }

        const pendingEntry: GuestbookEntry = {
          id: `local-pending-gb-${Date.now()}`,
          name,
          role,
          institution,
          message,
          photoUrl,
          signatureUrl,
          noteColor: selectedColor,
          createdAt: new Date().toISOString(),
          isPendingLocal: true,
        }

        setLocalPendingEntries((prev) => [pendingEntry, ...prev])
        setModalOpen(false)
        form.reset()
        setSelectedColor('#ffffff')
      } else {
        showToast(result.error?.message || 'Failed to submit guestbook entry.', 'error')
      }
    } catch (err: any) {
      showToast('An unexpected error occurred during submission.', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex-grow w-full bg-[#fff8f0] pb-24 relative select-none">
      <title>Class Guestbook | BS Bioinformatics Batch 2022-2026</title>
      <meta name="description" content="Congratulatory wishes, memories, and signatures from teachers, faculty, juniors, and guests for BS Bioinformatics Batch 2022-2026." />
      {/* Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[url('https://www.transparenttextures.com/patterns/felt.png')] opacity-3"></div>

      {/* Floating Science Accents */}
      <div className="absolute top-20 -left-10 opacity-20 rotate-12 select-none pointer-events-none text-ink-black/20">
        <span className="material-symbols-outlined text-[120px]">dns</span>
      </div>
      <div className="absolute bottom-40 -right-10 opacity-20 -rotate-12 select-none pointer-events-none text-ink-black/20">
        <span className="material-symbols-outlined text-[150px]">science</span>
      </div>

      <main className="relative z-10 max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Hero Section */}
        <header className="pt-16 pb-12 text-center">
          <h1 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-ink-black mb-4 leading-tight tracking-tighter uppercase font-extrabold">
            Guestbook
          </h1>
          <p className="font-accent-caption text-accent-caption text-on-surface-variant max-w-2xl mx-auto mb-10 italic">
            wishes from the people who watched us grow
          </p>

          <button
            onClick={() => setModalOpen(true)}
            className="bg-tertiary-fixed-dim text-tertiary font-headline-md text-[20px] font-bold px-10 py-4 border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all group"
          >
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined">edit_note</span>
              Sign the Guestbook
            </span>
          </button>
        </header>

        {/* Loading Skeletons */}
        {isLoading && allEntries.length === 0 && (
          <section className="pb-24">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-white p-6 border-2 border-ink-black shadow-[6px_6px_0px_#1A1712] min-h-[320px] animate-pulse"
                >
                  <div className="flex justify-between mb-6">
                    <div className="w-8 h-8 rounded-full bg-surface-variant/40"></div>
                    <div className="w-12 h-14 bg-surface-variant/40 border border-dashed border-ink-black/10"></div>
                  </div>
                  <div className="h-4 bg-surface-variant/40 w-full mb-3"></div>
                  <div className="h-4 bg-surface-variant/40 w-5/6 mb-3"></div>
                  <div className="h-4 bg-surface-variant/30 w-2/3 mb-12"></div>
                  <div className="h-6 bg-surface-variant/20 w-1/2 ml-auto"></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Error State */}
        {error && (
          <div className="border-[3px] border-ink-black bg-error-container text-on-error-container p-6 mb-12 shadow-[4px_4px_0px_#1A1712] font-body-md font-bold text-center">
            Failed to load guestbook entries. Please try again.
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && allEntries.length === 0 && (
          <div className="border-[3px] border-ink-black bg-white p-12 text-center text-ink-black/60 font-body-md text-lg shadow-[4px_4px_0px_#1A1712] mb-12">
            The guestbook is currently empty. Be the first to write a congratulatory message!
          </div>
        )}

        {/* Postcard Grid */}
        {!error && allEntries.length > 0 && (
          <section className="pb-24">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {allEntries.map((entry, index) => (
                <GuestbookPostcard
                  key={entry.id}
                  entry={entry}
                  index={index}
                  formatRole={formatRole}
                />
              ))}
            </div>
          </section>
        )}

        {/* Interactive Stamp Accent */}
        <div className="absolute bottom-10 left-10 animate-pulse select-none pointer-events-none">
          <div className="w-32 h-32 border-4 border-dashed border-tertiary-fixed-dim rounded-full flex items-center justify-center text-center p-4 -rotate-12 opacity-30">
            <span className="font-headline-md text-[14px] text-tertiary-fixed-dim leading-tight">
              CLASS OF 2026 OFFICIAL
            </span>
          </div>
        </div>
      </main>

      {/* Guestbook Submission Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-ink-black/40 backdrop-blur-sm">
          <div className="bg-[#fff8f0] border-2 border-ink-black w-full max-w-xl shadow-[10px_10px_0px_#1A1712] p-8 relative overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/felt.png')] max-h-[90vh] overflow-y-auto">
            <button
              className="absolute top-4 right-4 text-ink-black hover:rotate-90 transition-transform z-10"
              onClick={() => setModalOpen(false)}
            >
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>

            <h2 className="font-headline-lg text-[32px] uppercase mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary">edit_square</span>
              Sign the Guestbook
            </h2>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-label-bold text-label-bold uppercase block mb-1.5">Your Name</label>
                  <input
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold focus:ring-0 focus:border-tertiary"
                    name="name"
                    placeholder="e.g. Dr. John Doe"
                    required
                    minLength={2}
                    maxLength={100}
                    type="text"
                  />
                </div>

                <div>
                  <label className="font-label-bold text-label-bold uppercase block mb-1.5">Your Role</label>
                  <select
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold focus:ring-0 focus:border-tertiary text-sm"
                    name="role"
                    required
                  >
                    <option value="TEACHER">Teacher</option>
                    <option value="FACULTY">Faculty Member</option>
                    <option value="JUNIOR">Junior Student</option>
                    <option value="ALUMNI">Alumnus</option>
                    <option value="GUEST">Guest Speaker / Friend</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-label-bold text-label-bold uppercase block mb-1.5">Institution / Dept (Optional)</label>
                  <input
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold focus:ring-0 focus:border-tertiary"
                    name="institution"
                    placeholder="e.g. Dept of Bioinfo"
                    maxLength={200}
                    type="text"
                  />
                </div>

                <div>
                  <label className="font-label-bold text-label-bold uppercase block mb-1.5">Email (Optional, Private)</label>
                  <input
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold focus:ring-0 focus:border-tertiary"
                    name="email"
                    placeholder="e.g. prof@university.edu"
                    type="email"
                  />
                </div>
              </div>

              <div>
                <label className="font-label-bold text-label-bold uppercase block mb-1.5">Your Congratulatory Message</label>
                <textarea
                  className="w-full bg-white border-2 border-ink-black p-4 font-body-md focus:ring-0 focus:border-tertiary shadow-[4px_4px_0px_#1A1712] min-h-[120px] placeholder:opacity-30"
                  name="message"
                  placeholder="Leave your wishes and advice for the graduating batch..."
                  required
                  minLength={20}
                  maxLength={1000}
                ></textarea>
              </div>

              <div>
                <label className="font-label-bold text-label-bold uppercase block mb-2">Postcard Color</label>
                <div className="flex gap-2 h-[40px]">
                  {['#ffffff', '#E6DEFF', '#D1FAE5', '#fcf3e3', '#ffdad2', '#FEF08A', '#FECACA', '#FED7AA'].map((color) => (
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-ink-black/10 pt-4">
                <div>
                  <label className="font-label-bold text-[11px] uppercase tracking-wider block mb-1">
                    Upload Photo / Stamp (Optional, max 5MB)
                  </label>
                  <input
                    className="w-full text-xs text-ink-black/60 file:mr-4 file:py-2 file:px-4 file:border-2 file:border-ink-black file:bg-surface-variant file:font-label-bold cursor-pointer"
                    name="photo"
                    accept="image/png, image/jpeg, image/webp"
                    type="file"
                  />
                </div>

                <div>
                  <label className="font-label-bold text-[11px] uppercase tracking-wider block mb-1">
                    Upload Digital Signature (Optional, max 5MB)
                  </label>
                  <input
                    className="w-full text-xs text-ink-black/60 file:mr-4 file:py-2 file:px-4 file:border-2 file:border-ink-black file:bg-surface-variant file:font-label-bold cursor-pointer"
                    name="signature"
                    accept="image/png, image/jpeg, image/webp"
                    type="file"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  disabled={isSubmitting}
                  className="bg-slime-lime text-ink-black px-8 py-3 border-2 border-ink-black font-headline-md text-[18px] shadow-[4px_4px_0px_#1A1712] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none flex items-center gap-2 transition-all disabled:opacity-50"
                  type="submit"
                >
                  {isSubmitting ? 'SIGNING...' : 'SIGN GUESTBOOK'}
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Alert */}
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
