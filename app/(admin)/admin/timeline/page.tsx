'use client'

export const dynamic = 'force-dynamic'

import React, { useState } from 'react'
import useSWR from 'swr'

interface TimelineEvent {
  id: string
  year: number
  month: number | null
  title: string
  description: string
  coverImage: string | null
  eventDate: string | null
  isPublished: boolean
  displayOrder: number | null
}

interface ApiResponse {
  success: boolean
  data: TimelineEvent[]
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function AdminTimelinePage() {
  const { data: response, error, isLoading, mutate } = useSWR<ApiResponse>('/api/admin/timeline', fetcher)
  const events = response?.success ? response.data : []

  // Modal / Form state management
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  // Sub-form state
  const [year, setYear] = useState(2026)
  const [month, setMonth] = useState<string>('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [coverImage, setCoverImage] = useState<string | null>(null)
  const [eventDate, setEventDate] = useState('')
  const [isPublished, setIsPublished] = useState(true)
  const [displayOrder, setDisplayOrder] = useState<string>('')

  const openCreateModal = () => {
    setEditingId(null)
    setYear(2026)
    setMonth('')
    setTitle('')
    setDescription('')
    setCoverImage(null)
    setEventDate('')
    setIsPublished(true)
    setDisplayOrder('')
    setFeedback(null)
    setModalOpen(true)
  }

  const openEditModal = (event: TimelineEvent) => {
    setEditingId(event.id)
    setYear(event.year)
    setMonth(event.month ? String(event.month) : '')
    setTitle(event.title)
    setDescription(event.description)
    setCoverImage(event.coverImage)
    setEventDate(event.eventDate ? event.eventDate.substring(0, 10) : '')
    setIsPublished(event.isPublished)
    setDisplayOrder(event.displayOrder ? String(event.displayOrder) : '')
    setFeedback(null)
    setModalOpen(true)
  }

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    setFeedback(null)

    const formData = new FormData()
    formData.append('file', file)
    formData.append('folder', 'timeline')
    const fileSlug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') || 'timeline'
    formData.append('fileName', `${fileSlug}-cover-${Date.now()}`)

    try {
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      })
      const result = await res.json()

      if (result.success && result.url) {
        setCoverImage(result.url)
        setFeedback({ message: 'Cover image uploaded successfully!', type: 'success' })
      } else {
        setFeedback({ message: result.error?.message || 'File upload failed.', type: 'error' })
      }
    } catch (err) {
      setFeedback({ message: 'Error uploading cover image.', type: 'error' })
    } finally {
      setIsUploading(false)
    }
  }

  // Handle Save
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setFeedback(null)

    const payload = {
      year: Number(year),
      month: month ? Number(month) : null,
      title,
      description,
      coverImage: coverImage || null,
      eventDate: eventDate ? new Date(eventDate).toISOString() : null,
      isPublished,
      displayOrder: displayOrder ? Number(displayOrder) : null,
    }

    try {
      const apiUrl = editingId ? `/api/admin/timeline/${editingId}` : '/api/admin/timeline'
      const method = editingId ? 'PUT' : 'POST'

      const res = await fetch(apiUrl, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await res.json()

      if (result.success) {
        setFeedback({ message: `Timeline event successfully ${editingId ? 'updated' : 'created'}!`, type: 'success' })
        setModalOpen(false)
        mutate() // Refresh list
      } else {
        setFeedback({ message: result.error?.message || 'Failed to save event.', type: 'error' })
      }
    } catch (err) {
      setFeedback({ message: 'Error saving timeline event.', type: 'error' })
    } finally {
      setIsSaving(false)
    }
  }

  // Handle Delete
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return

    setFeedback(null)
    try {
      const res = await fetch(`/api/admin/timeline/${id}`, {
        method: 'DELETE',
      })
      const result = await res.json()

      if (result.success) {
        setFeedback({ message: 'Timeline event deleted successfully!', type: 'success' })
        mutate()
      } else {
        setFeedback({ message: result.error?.message || 'Failed to delete event.', type: 'error' })
      }
    } catch (err) {
      setFeedback({ message: 'Error deleting event.', type: 'error' })
    }
  }

  // Handle manual order changes inline
  const handleOrderChange = async (id: string, newOrder: number) => {
    try {
      const res = await fetch(`/api/admin/timeline/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ displayOrder: newOrder }),
      })
      if (res.ok) {
        mutate()
      }
    } catch (error) {
      console.error('Failed to change display order:', error)
    }
  }

  return (
    <div className="flex-grow flex flex-col gap-6 select-none relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-headline-lg text-3xl uppercase font-extrabold tracking-tight text-ink-black">
            Timeline Events
          </h1>
          <p className="font-accent-caption text-sm text-ink-black/60 uppercase tracking-widest mt-1">
            Reorder and manage key class historical events (2022-2026)
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="bg-[#DCFF5C] hover:bg-slime-lime border-4 border-ink-black px-6 py-3 font-headline-md text-sm uppercase shadow-[3px_3px_0px_#1A1712] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center gap-2"
        >
          Add Event
          <span className="material-symbols-outlined font-extrabold">add</span>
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
          Failed to fetch timeline event records. Please try again.
        </div>
      )}

      {/* Events List table */}
      {!isLoading && !error && (
        <div className="border-4 border-ink-black bg-white shadow-[6px_6px_0px_#1A1712] overflow-x-auto pb-20">
          <table className="w-full border-collapse text-left text-sm min-w-[700px]">
            <thead>
              <tr className="border-b-4 border-ink-black bg-[#DCFF5C] font-label-bold text-xs uppercase text-ink-black select-none">
                <th className="p-4 border-r-2 border-ink-black w-24 text-center">Display Order</th>
                <th className="p-4 border-r-2 border-ink-black w-20">Cover</th>
                <th className="p-4 border-r-2 border-ink-black w-28">Date</th>
                <th className="p-4 border-r-2 border-ink-black">Event Title</th>
                <th className="p-4 border-r-2 border-ink-black">Description</th>
                <th className="p-4 border-r-2 border-ink-black w-24 text-center">Status</th>
                <th className="p-4 w-28 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-ink-black font-body-md">
              {events.length > 0 ? (
                events.map((event) => (
                  <tr key={event.id} className="hover:bg-surface-container-low transition-colors">
                    {/* Manual Order input */}
                    <td className="p-4 border-r-2 border-ink-black text-center font-bold">
                      <input
                        type="number"
                        value={event.displayOrder || 0}
                        onChange={(e) => handleOrderChange(event.id, Number(e.target.value))}
                        className="w-16 border-2 border-ink-black p-1 text-center font-bold font-mono focus:ring-0"
                      />
                    </td>
                    <td className="p-4 border-r-2 border-ink-black text-center">
                      {event.coverImage ? (
                        <div className="w-12 h-12 border border-ink-black overflow-hidden mx-auto bg-surface-container">
                          <img src={event.coverImage} className="w-full h-full object-cover" alt="cover" />
                        </div>
                      ) : (
                        <div className="text-ink-black/25 text-center">None</div>
                      )}
                    </td>
                    <td className="p-4 border-r-2 border-ink-black font-mono font-bold select-none text-xs">
                      {event.year}-{event.month ? String(event.month).padStart(2, '0') : '00'}
                    </td>
                    <td className="p-4 border-r-2 border-ink-black font-bold text-ink-black">
                      {event.title}
                    </td>
                    <td className="p-4 border-r-2 border-ink-black text-xs text-ink-black/75 max-w-[240px] truncate">
                      {event.description}
                    </td>
                    <td className="p-4 border-r-2 border-ink-black text-center select-none">
                      {event.isPublished ? (
                        <span className="bg-[#b5f0ce] text-[#175038] border border-ink-black px-2 py-0.5 text-xs font-label-bold">
                          PUBLISHED
                        </span>
                      ) : (
                        <span className="bg-[#ffdad2] text-tertiary border border-ink-black px-2 py-0.5 text-xs font-label-bold">
                          DRAFT
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex gap-1 justify-center">
                        <button
                          onClick={() => openEditModal(event)}
                          className="bg-[#E6DEFF] border border-ink-black p-1 hover:scale-105"
                          title="Edit"
                        >
                          <span className="material-symbols-outlined text-sm block">edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(event.id)}
                          className="bg-[#ffdad2] text-tertiary border border-ink-black p-1 hover:scale-105"
                          title="Delete"
                        >
                          <span className="material-symbols-outlined text-sm block">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-ink-black/40 font-body-md text-lg">
                    No timeline events created yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Timeline Event modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] bg-ink-black/40 backdrop-blur-sm flex items-center justify-center p-6 select-none animate-in fade-in duration-200">
          <div className="bg-[#fff8f0] border-4 border-ink-black p-8 w-full max-w-lg shadow-[10px_10px_0px_#1A1712] max-h-[85vh] overflow-y-auto space-y-6 relative bg-[url('https://www.transparenttextures.com/patterns/felt.png')]">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-ink-black hover:rotate-90 transition-transform"
            >
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>

            <h2 className="font-headline-lg text-2xl uppercase font-extrabold text-ink-black flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary">edit_square</span>
              {editingId ? 'Edit Event' : 'Add Timeline Event'}
            </h2>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Year (e.g. 2022)</label>
                  <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    required
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
                  />
                </div>
                <div>
                  <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Month (1-12, Optional)</label>
                  <input
                    type="number"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    min="1"
                    max="12"
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
                  />
                </div>
              </div>

              <div>
                <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Event Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
                />
              </div>

              <div>
                <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Description (Brief)</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  className="w-full bg-white border-2 border-ink-black p-3 font-body-md text-sm focus:ring-0 focus:border-tertiary min-h-[80px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Specific Event Date (Optional)</label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
                  />
                </div>
                <div>
                  <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Display Order</label>
                  <input
                    type="number"
                    value={displayOrder}
                    onChange={(e) => setDisplayOrder(e.target.value)}
                    placeholder="e.g. 1"
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 py-2">
                <input
                  type="checkbox"
                  id="isPublished"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="w-5 h-5 border-2 border-ink-black text-secondary focus:ring-0"
                />
                <label htmlFor="isPublished" className="font-label-bold text-xs uppercase select-none cursor-pointer">
                  Publish to Main website timeline
                </label>
              </div>

              {/* Cover Image Upload widget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center border-t border-ink-black/10 pt-4">
                <div className="space-y-2">
                  <label className="font-label-bold text-xs uppercase block text-ink-black/60">Cover Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    disabled={isUploading}
                    className="w-full text-xs text-ink-black/60 file:mr-4 file:py-2 file:px-4 file:border-2 file:border-ink-black file:bg-surface-variant file:font-label-bold cursor-pointer"
                  />
                </div>
                {coverImage && (
                  <div className="w-full aspect-video border-2 border-ink-black overflow-hidden bg-surface-container relative">
                    <img src={coverImage} className="w-full h-full object-cover" alt="cover-preview" />
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 border-t border-ink-black/10 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="bg-white border-2 border-ink-black px-6 py-2.5 font-label-bold text-xs uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving || isUploading}
                  className="bg-[#DCFF5C] hover:bg-slime-lime border-2 border-ink-black px-6 py-2.5 font-headline-md text-xs uppercase shadow-[2px_2px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all disabled:opacity-50 flex items-center gap-1"
                >
                  {isSaving ? 'Saving...' : 'Save Event'}
                  <span className="material-symbols-outlined text-xs">save</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
