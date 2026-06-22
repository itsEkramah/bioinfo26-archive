'use client'

export const dynamic = 'force-dynamic'

import React from 'react'
import Link from 'next/link'
import useSWR from 'swr'

interface DashboardStats {
  students: {
    total: number
    filled: number
    photoUploaded: number
  }
  memories: {
    total: number
    pending: number
    approved: number
  }
  gallery: {
    total: number
    pending: number
  }
  thoughts: {
    total: number
    pending: number
    approved: number
  }
  guestbook: {
    total: number
    pending: number
    approved: number
  }
  timeCapsules: {
    submitted: number
    total: number
  }
}

interface ApiResponse {
  success: boolean
  data: DashboardStats
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function AdminDashboardPage() {
  const { data: response, error, isLoading } = useSWR<ApiResponse>('/api/admin/dashboard', fetcher)

  const stats = response?.success ? response.data : null

  // Calculate total pending moderation items
  const totalPending = stats
    ? stats.memories.pending +
      stats.gallery.pending +
      stats.thoughts.pending +
      stats.guestbook.pending
    : 0

  return (
    <div className="flex-grow flex flex-col gap-8 select-none">
      <div>
        <h1 className="font-headline-lg text-3xl md:text-4xl uppercase font-extrabold tracking-tight text-ink-black">
          System Overview
        </h1>
        <p className="font-accent-caption text-sm text-ink-black/60 uppercase tracking-widest mt-1">
          Internal statistics and content moderation queue
        </p>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="bg-white border-4 border-ink-black p-6 min-h-[140px] shadow-[4px_4px_0px_#1A1712]">
              <div className="h-4 bg-surface-variant/40 w-1/3 mb-4"></div>
              <div className="h-8 bg-surface-variant/30 w-1/2"></div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="border-4 border-ink-black bg-error-container text-on-error-container p-6 shadow-[4px_4px_0px_#1A1712] font-body-md font-bold text-center">
          Failed to fetch dashboard metrics. Please reload page.
        </div>
      )}

      {stats && (
        <>
          {/* Moderation Alert Alert Block */}
          {totalPending > 0 ? (
            <div className="border-4 border-ink-black bg-[#ffdad2] p-6 shadow-[6px_6px_0px_#1A1712] flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 bg-tertiary rounded-full animate-ping"></span>
                  <span className="font-headline-md text-lg text-tertiary uppercase font-extrabold tracking-tight">
                    Attention Required
                  </span>
                </div>
                <p className="font-body-md text-sm text-ink-black/80 mt-1">
                  There are <strong className="text-tertiary font-extrabold">{totalPending} pending items</strong> in the moderation queue waiting for approval.
                </p>
              </div>
              <Link
                href="/admin/pending"
                className="bg-slime-lime text-ink-black border-2 border-ink-black px-6 py-3 font-headline-md text-sm uppercase shadow-[3px_3px_0px_#1A1712] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center gap-2"
              >
                Open Moderation Queue
                <span className="material-symbols-outlined text-sm">chevron_right</span>
              </Link>
            </div>
          ) : (
            <div className="border-4 border-ink-black bg-[#b5f0ce]/30 p-6 shadow-[4px_4px_0px_#1A1712] flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary text-2xl">verified</span>
              <p className="font-body-md text-sm text-ink-black/75">
                All queues are clear! All submitted memories, thoughts, and gallery photos have been moderated.
              </p>
            </div>
          )}

          {/* Stats Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Student Profiles */}
            <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] relative group">
              <div className="absolute top-4 right-4 text-ink-black/15 font-headline-md text-4xl uppercase select-none font-bold">
                Class
              </div>
              <h3 className="font-label-bold text-xs uppercase text-ink-black/45 tracking-widest mb-1">
                Students Profiles
              </h3>
              <p className="font-headline-md text-3xl font-extrabold text-ink-black">
                {stats.students.filled} <span className="text-base text-ink-black/40">/ {stats.students.total} filled</span>
              </p>
              <div className="mt-4 pt-4 border-t border-ink-black/10 flex justify-between text-[11px] font-label-bold text-ink-black/60 uppercase">
                <span>With Photo: {stats.students.photoUploaded}</span>
                <span>Active: {stats.students.total}</span>
              </div>
            </div>

            {/* Memories */}
            <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] relative group">
              <div className="absolute top-4 right-4 text-ink-black/15 font-headline-md text-4xl uppercase select-none font-bold">
                Album
              </div>
              <h3 className="font-label-bold text-xs uppercase text-ink-black/45 tracking-widest mb-1">
                Memories Albums
              </h3>
              <p className="font-headline-md text-3xl font-extrabold text-ink-black">
                {stats.memories.total} <span className="text-base text-ink-black/40">albums</span>
              </p>
              <div className="mt-4 pt-4 border-t border-ink-black/10 flex justify-between text-[11px] font-label-bold text-ink-black/60 uppercase">
                <span>Approved: {stats.memories.approved}</span>
                <span className={stats.memories.pending > 0 ? 'text-tertiary font-bold' : ''}>
                  Pending: {stats.memories.pending}
                </span>
              </div>
            </div>

            {/* Gallery Photos */}
            <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] relative group">
              <div className="absolute top-4 right-4 text-ink-black/15 font-headline-md text-4xl uppercase select-none font-bold">
                Photo
              </div>
              <h3 className="font-label-bold text-xs uppercase text-ink-black/45 tracking-widest mb-1">
                Gallery Photos
              </h3>
              <p className="font-headline-md text-3xl font-extrabold text-ink-black">
                {stats.gallery.total} <span className="text-base text-ink-black/40">images</span>
              </p>
              <div className="mt-4 pt-4 border-t border-ink-black/10 flex justify-between text-[11px] font-label-bold text-ink-black/60 uppercase">
                <span>Total uploads: {stats.gallery.total}</span>
                <span className={stats.gallery.pending > 0 ? 'text-tertiary font-bold' : ''}>
                  Pending: {stats.gallery.pending}
                </span>
              </div>
            </div>

            {/* Thoughts Wall */}
            <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] relative group">
              <div className="absolute top-4 right-4 text-ink-black/15 font-headline-md text-4xl uppercase select-none font-bold">
                Sticky
              </div>
              <h3 className="font-label-bold text-xs uppercase text-ink-black/45 tracking-widest mb-1">
                Thoughts Wall
              </h3>
              <p className="font-headline-md text-3xl font-extrabold text-ink-black">
                {stats.thoughts.total} <span className="text-base text-ink-black/40">notes</span>
              </p>
              <div className="mt-4 pt-4 border-t border-ink-black/10 flex justify-between text-[11px] font-label-bold text-ink-black/60 uppercase">
                <span>Approved: {stats.thoughts.approved}</span>
                <span className={stats.thoughts.pending > 0 ? 'text-tertiary font-bold' : ''}>
                  Pending: {stats.thoughts.pending}
                </span>
              </div>
            </div>

            {/* Guestbook Postcards */}
            <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] relative group">
              <div className="absolute top-4 right-4 text-ink-black/15 font-headline-md text-4xl uppercase select-none font-bold">
                Guest
              </div>
              <h3 className="font-label-bold text-xs uppercase text-ink-black/45 tracking-widest mb-1">
                Guestbook Signatures
              </h3>
              <p className="font-headline-md text-3xl font-extrabold text-ink-black">
                {stats.guestbook.total} <span className="text-base text-ink-black/40">postcards</span>
              </p>
              <div className="mt-4 pt-4 border-t border-ink-black/10 flex justify-between text-[11px] font-label-bold text-ink-black/60 uppercase">
                <span>Approved: {stats.guestbook.approved}</span>
                <span className={stats.guestbook.pending > 0 ? 'text-tertiary font-bold' : ''}>
                  Pending: {stats.guestbook.pending}
                </span>
              </div>
            </div>

            {/* Time Capsules */}
            <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] relative group">
              <div className="absolute top-4 right-4 text-ink-black/15 font-headline-md text-4xl uppercase select-none font-bold">
                Lock
              </div>
              <h3 className="font-label-bold text-xs uppercase text-ink-black/45 tracking-widest mb-1">
                Time Capsules
              </h3>
              <p className="font-headline-md text-3xl font-extrabold text-ink-black">
                {stats.timeCapsules.submitted} <span className="text-base text-ink-black/40">/ {stats.timeCapsules.total} sealed</span>
              </p>
              <div className="mt-4 pt-4 border-t border-ink-black/10 flex justify-between text-[11px] font-label-bold text-ink-black/60 uppercase">
                <span>Unlock Date: July 15, 2031</span>
                <span>Unsubmitted: {stats.timeCapsules.total - stats.timeCapsules.submitted}</span>
              </div>
            </div>
          </div>

          {/* Quick Links Section */}
          <div className="space-y-4">
            <h2 className="font-headline-md text-xl uppercase font-extrabold tracking-tight text-ink-black">
              Quick Shortcuts
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Link
                href="/admin/students"
                className="bg-white border-2 border-ink-black p-4 text-center font-headline-md text-sm uppercase shadow-[3px_3px_0px_#1A1712] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                Class Directory
              </Link>
              <Link
                href="/admin/memories"
                className="bg-white border-2 border-ink-black p-4 text-center font-headline-md text-sm uppercase shadow-[3px_3px_0px_#1A1712] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                Curate Memories
              </Link>
              <Link
                href="/admin/gallery"
                className="bg-white border-2 border-ink-black p-4 text-center font-headline-md text-sm uppercase shadow-[3px_3px_0px_#1A1712] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                Gallery Bulk Upload
              </Link>
              <Link
                href="/admin/timeline"
                className="bg-white border-2 border-ink-black p-4 text-center font-headline-md text-sm uppercase shadow-[3px_3px_0px_#1A1712] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                Sequence Timeline
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
