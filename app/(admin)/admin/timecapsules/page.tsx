'use client'

export const dynamic = 'force-dynamic'

import React, { useState } from 'react'
import useSWR from 'swr'

interface Student {
  id: string
  fullName: string
  registrationNumber: string
  slug: string
  profilePhoto: string | null
}

interface CapsuleItem {
  id: string
  studentId: string
  unlockDate: string
  emailReminderSent: boolean
  reminderSentAt: string | null
  isUnlocked: boolean
}

interface CapsulesData {
  totalStudents: number
  submittedCount: number
  capsules: CapsuleItem[]
}

interface ApiResponse {
  success: boolean
  data: CapsulesData
}

interface StudentsResponse {
  success: boolean
  data: Student[]
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function AdminTimeCapsulesPage() {
  const { data: response, error, isLoading, mutate } = useSWR<ApiResponse>('/api/admin/timecapsules', fetcher)
  const { data: studentsResponse } = useSWR<StudentsResponse>('/api/admin/students', fetcher)

  const [isSending, setIsSending] = useState(false)
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const stats = response?.success ? response.data : { totalStudents: 36, submittedCount: 0, capsules: [] }
  const students = studentsResponse?.success ? studentsResponse.data : []
  const capsules = stats.capsules

  // Map students to whether they have a sealed capsule
  const studentsWithStatus = students.map((student) => {
    const capsule = capsules.find((c) => c.studentId === student.id)
    return {
      ...student,
      hasSubmitted: !!capsule,
      emailReminderSent: capsule?.emailReminderSent || false,
      reminderSentAt: capsule?.reminderSentAt || null,
      unlockDate: capsule?.unlockDate || null,
      isUnlocked: capsule?.isUnlocked || false,
    }
  })

  // Trigger reminders
  const handleSendReminders = async () => {
    setIsSending(true)
    setFeedback(null)

    try {
      const res = await fetch('/api/admin/timecapsules/remind', {
        method: 'POST',
      })
      const result = await res.json()

      if (result.success) {
        setFeedback({
          message: `Successfully broadcasted time capsule reminders to ${result.count} students!`,
          type: 'success',
        })
        mutate() // Refresh capsules stats
      } else {
        setFeedback({ message: result.error?.message || 'Failed to send reminders.', type: 'error' })
      }
    } catch (err) {
      setFeedback({ message: 'Error triggering reminder emails.', type: 'error' })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="flex-grow flex flex-col gap-8 select-none">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b-2 border-ink-black/10 pb-4">
        <div>
          <h1 className="font-headline-lg text-3xl uppercase font-extrabold tracking-tight text-ink-black">
            Time Capsules Auditing
          </h1>
          <p className="font-accent-caption text-sm text-ink-black/60 uppercase tracking-widest mt-1">
            Monitor submissions and broadcast alerts (Capsule content remains private)
          </p>
        </div>
        
        <button
          onClick={handleSendReminders}
          disabled={isSending || stats.submittedCount === stats.totalStudents}
          className="bg-sunset-coral hover:bg-[#ff8a75] text-ink-black border-4 border-ink-black px-6 py-3 font-headline-md text-sm uppercase shadow-[3px_3px_0px_#1A1712] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center gap-2 disabled:opacity-50"
        >
          Send Reminders
          <span className="material-symbols-outlined font-extrabold text-sm">notifications_active</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`border-4 border-ink-black p-4 font-label-bold text-sm uppercase shadow-[3px_3px_0px_#1A1712] ${
            feedback.type === 'success' ? 'bg-[#b5f0ce] text-[#175038]' : 'bg-[#ffdad2] text-tertiary'
          }`}
        >
          {feedback.message}
        </div>
      )}

      {/* Sealed stats panel */}
      {!isLoading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#DCFF5C] border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] flex flex-col justify-between min-h-[120px]">
            <span className="font-label-bold text-xs uppercase text-ink-black/45 tracking-widest">
              Capsules Sealed
            </span>
            <p className="font-headline-md text-4xl font-extrabold text-ink-black">
              {stats.submittedCount} <span className="text-lg font-bold text-ink-black/40">/ {stats.totalStudents}</span>
            </p>
          </div>
          <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] flex flex-col justify-between min-h-[120px]">
            <span className="font-label-bold text-xs uppercase text-ink-black/45 tracking-widest">
              Unsubmitted Count
            </span>
            <p className="font-headline-md text-4xl font-extrabold text-tertiary">
              {stats.totalStudents - stats.submittedCount} <span className="text-lg font-bold text-ink-black/40">classmates</span>
            </p>
          </div>
          <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] flex flex-col justify-between min-h-[120px]">
            <span className="font-label-bold text-xs uppercase text-ink-black/45 tracking-widest">
              Unlock Date Target
            </span>
            <p className="font-headline-md text-2xl font-extrabold text-ink-black uppercase">
              July 15, 2031
            </p>
          </div>
        </div>
      )}

      {isLoading && (
        <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] animate-pulse space-y-4">
          <div className="h-6 bg-surface-variant/40 w-1/4"></div>
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="h-10 bg-surface-variant/20 w-full"></div>
          ))}
        </div>
      )}

      {error && (
        <div className="border-4 border-ink-black bg-error-container text-on-error-container p-6 shadow-[4px_4px_0px_#1A1712] font-body-md font-bold text-center">
          Failed to load time capsules information. Please reload the page.
        </div>
      )}

      {/* Directory with capsules statuses */}
      {!isLoading && !error && (
        <div className="border-4 border-ink-black bg-white shadow-[6px_6px_0px_#1A1712] overflow-x-auto pb-20">
          <table className="w-full border-collapse text-left text-sm min-w-[700px]">
            <thead>
              <tr className="border-b-4 border-ink-black bg-[#DCFF5C] font-label-bold text-xs uppercase text-ink-black select-none">
                <th className="p-4 border-r-2 border-ink-black w-20 text-center">Photo</th>
                <th className="p-4 border-r-2 border-ink-black">Classmate Name</th>
                <th className="p-4 border-r-2 border-ink-black w-40">Registration Number</th>
                <th className="p-4 border-r-2 border-ink-black w-36 text-center">Sealed Status</th>
                <th className="p-4 border-r-2 border-ink-black w-40 text-center">Capsule Locked?</th>
                <th className="p-4 w-44 text-center">Reminder Mail Status</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-ink-black font-body-md">
              {studentsWithStatus.length > 0 ? (
                studentsWithStatus.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="p-4 border-r-2 border-ink-black text-center">
                      <div className="w-10 h-10 rounded-full border border-ink-black bg-surface-container overflow-hidden mx-auto">
                        {item.profilePhoto ? (
                          <img src={item.profilePhoto} className="w-full h-full object-cover" alt="avatar" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-ink-black/25">
                            <span className="material-symbols-outlined text-base">person</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="p-4 border-r-2 border-ink-black font-bold text-ink-black">
                      {item.fullName}
                    </td>
                    <td className="p-4 border-r-2 border-ink-black font-mono font-bold text-xs text-ink-black/70">
                      {item.registrationNumber}
                    </td>
                    <td className="p-4 border-r-2 border-ink-black text-center font-label-bold">
                      {item.hasSubmitted ? (
                        <span className="bg-[#b5f0ce] text-[#175038] border border-ink-black px-2.5 py-0.5 text-xs select-none">
                          SEALED 🔒
                        </span>
                      ) : (
                        <span className="bg-[#ffdad2] text-tertiary border border-ink-black px-2.5 py-0.5 text-xs select-none">
                          EMPTY 📤
                        </span>
                      )}
                    </td>
                    <td className="p-4 border-r-2 border-ink-black text-center font-label-bold">
                      {item.hasSubmitted ? (
                        item.isUnlocked ? (
                          <span className="text-secondary select-none font-bold text-xs">UNLOCKED 📬</span>
                        ) : (
                          <span className="text-ink-black/45 select-none font-bold text-xs">LOCKED UNTIL 2031</span>
                        )
                      ) : (
                        <span className="text-ink-black/20 select-none font-bold text-xs">—</span>
                      )}
                    </td>
                    <td className="p-4 text-center font-label-bold text-xs">
                      {item.hasSubmitted ? (
                        <span className="text-ink-black/35 font-bold">—</span>
                      ) : item.reminderSentAt ? (
                        <span className="text-secondary block font-bold">
                          SENT ({new Date(item.reminderSentAt).toLocaleDateString()})
                        </span>
                      ) : (
                        <span className="text-ink-black/40 block font-bold">NOT SENT</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-ink-black/40 font-body-md text-lg">
                    No student directory records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
