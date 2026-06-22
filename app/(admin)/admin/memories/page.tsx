'use client'

export const dynamic = 'force-dynamic'

import React, { useState } from 'react'
import useSWR from 'swr'

interface TaggedStudent {
  id: string
  fullName: string
  slug: string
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
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  eventDate: string | null
  students: TaggedStudent[]
}

interface ApiResponse {
  success: boolean
  data: Memory[]
}

interface StudentsResponse {
  success: boolean
  data: TaggedStudent[]
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function AdminMemoriesPage() {
  const { data: response, error, isLoading, mutate } = useSWR<ApiResponse>('/api/admin/memories', fetcher)
  const { data: studentsResponse } = useSWR<StudentsResponse>('/api/admin/students', fetcher)

  const memories = response?.success ? response.data : []
  const students = studentsResponse?.success ? studentsResponse.data : []

  // Modal / Form state management
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  // Sub-form state
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [year, setYear] = useState(2026)
  const [category, setCategory] = useState('labs')
  const [coverImage, setCoverImage] = useState<string | null>(null)
  const [eventDate, setEventDate] = useState('')
  const [tagsInput, setTagsInput] = useState('')
  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>([])

  const openCreateModal = () => {
    setEditingId(null)
    setTitle('')
    setDescription('')
    setYear(2026)
    setCategory('labs')
    setCoverImage(null)
    setEventDate('')
    setTagsInput('')
    setSelectedStudentIds([])
    setFeedback(null)
    setModalOpen(true)
  }

  const openEditModal = (memory: Memory) => {
    setEditingId(memory.id)
    setTitle(memory.title)
    setDescription(memory.description)
    setYear(memory.year)
    setCategory(memory.category || 'labs')
    setCoverImage(memory.coverImage)
    setEventDate(memory.eventDate ? memory.eventDate.substring(0, 10) : '')
    setTagsInput(memory.tags.join(', '))
    setSelectedStudentIds(memory.students.map((s) => s.id))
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
    formData.append('folder', 'memories')
    const fileSlug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') || 'memory'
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

  const handleStudentCheckbox = (studentId: string, checked: boolean) => {
    setSelectedStudentIds((prev) => {
      if (checked) {
        return [...prev, studentId]
      } else {
        return prev.filter((id) => id !== studentId)
      }
    })
  }

  // Handle Save (Create / Update)
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setFeedback(null)

    const tagsArray = tagsInput.split(',').map((t) => t.trim()).filter(Boolean)
    const payload = {
      title,
      description,
      year: Number(year) || 2026,
      category,
      coverImage: coverImage || null,
      images: [], // additional images can be empty initially
      tags: tagsArray,
      eventDate: eventDate ? new Date(eventDate).toISOString() : null,
      studentIds: selectedStudentIds,
    }

    try {
      const apiUrl = editingId ? `/api/admin/memories/${editingId}` : '/api/admin/memories'
      const method = editingId ? 'PUT' : 'POST'

      const res = await fetch(apiUrl, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await res.json()

      if (result.success) {
        setFeedback({ message: `Memory successfully ${editingId ? 'updated' : 'created'}!`, type: 'success' })
        setModalOpen(false)
        mutate() // Refresh memories list
      } else {
        setFeedback({ message: result.error?.message || 'Failed to save memory.', type: 'error' })
      }
    } catch (err) {
      setFeedback({ message: 'Error saving memory.', type: 'error' })
    } finally {
      setIsSaving(false)
    }
  }

  // Handle Delete
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this memory? This action is permanent.')) return

    setFeedback(null)
    try {
      const res = await fetch(`/api/admin/memories/${id}`, {
        method: 'DELETE',
      })
      const result = await res.json()

      if (result.success) {
        setFeedback({ message: 'Memory deleted successfully!', type: 'success' })
        mutate()
      } else {
        setFeedback({ message: result.error?.message || 'Failed to delete memory.', type: 'error' })
      }
    } catch (err) {
      setFeedback({ message: 'Error deleting memory.', type: 'error' })
    }
  }

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      APPROVED: 'bg-[#b5f0ce] text-[#175038]',
      PENDING: 'bg-yellow-400 text-ink-black animate-pulse',
      REJECTED: 'bg-[#ffdad2] text-tertiary',
    }
    return styles[status] || 'bg-white text-ink-black'
  }

  return (
    <div className="flex-grow flex flex-col gap-6 select-none relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-headline-lg text-3xl uppercase font-extrabold tracking-tight text-ink-black">
            Memory Albums
          </h1>
          <p className="font-accent-caption text-sm text-ink-black/60 uppercase tracking-widest mt-1">
            Create stories and tag classmates in graduation memories
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="bg-[#DCFF5C] hover:bg-slime-lime border-4 border-ink-black px-6 py-3 font-headline-md text-sm uppercase shadow-[3px_3px_0px_#1A1712] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center gap-2"
        >
          Add New Memory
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="bg-white border-4 border-ink-black p-6 min-h-[160px] shadow-[4px_4px_0px_#1A1712]">
              <div className="h-6 bg-surface-variant/40 w-2/3 mb-4"></div>
              <div className="h-4 bg-surface-variant/20 w-full mb-2"></div>
              <div className="h-4 bg-surface-variant/20 w-5/6"></div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="border-4 border-ink-black bg-error-container text-on-error-container p-6 shadow-[4px_4px_0px_#1A1712] font-body-md font-bold text-center">
          Failed to fetch memories list. Please try again later.
        </div>
      )}

      {/* Memories Listing */}
      {!isLoading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
          {memories.length > 0 ? (
            memories.map((memory) => (
              <div key={memory.id} className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] flex flex-col justify-between gap-4 relative">
                <div>
                  <div className="flex justify-between items-start gap-4">
                    <span className={`px-2 py-0.5 border border-ink-black font-label-bold text-[9px] uppercase tracking-wider ${getStatusBadge(memory.status)}`}>
                      {memory.status}
                    </span>
                    {memory.category && (
                      <span className="text-[10px] uppercase font-label-bold text-ink-black/45 tracking-widest">
                        {memory.category} • Year {memory.year}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex gap-4 mt-4">
                    {memory.coverImage && (
                      <div className="w-20 h-20 border-2 border-ink-black overflow-hidden bg-surface-container flex-shrink-0">
                        <img src={memory.coverImage} className="w-full h-full object-cover" alt="thumbnail" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-headline-md text-lg uppercase font-bold text-ink-black leading-tight">
                        {memory.title}
                      </h3>
                      <p className="font-body-md text-xs text-ink-black/60 line-clamp-3 mt-1 leading-normal">
                        {memory.description}
                      </p>
                    </div>
                  </div>

                  {/* Tagged student list */}
                  {memory.students.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-ink-black/5 flex flex-wrap gap-1 items-center">
                      <span className="text-[9px] font-label-bold text-ink-black/35 mr-1 uppercase">Tagged:</span>
                      {memory.students.map((student) => (
                        <span key={student.id} className="bg-surface-container border border-ink-black px-1.5 py-0.5 text-[10px] font-label-bold uppercase">
                          {student.fullName}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-2 border-t border-ink-black/10 pt-4">
                  <button
                    onClick={() => openEditModal(memory)}
                    className="bg-[#E6DEFF] hover:bg-primary-container text-ink-black border-2 border-ink-black px-4 py-1.5 font-label-bold text-xs uppercase shadow-[2px_2px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all flex items-center gap-1"
                  >
                    Edit <span className="material-symbols-outlined text-xs">edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(memory.id)}
                    className="bg-[#ffdad2] text-tertiary border-2 border-ink-black px-4 py-1.5 font-label-bold text-xs uppercase shadow-[2px_2px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all flex items-center gap-1"
                  >
                    Delete <span className="material-symbols-outlined text-xs">delete</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 border-4 border-ink-black bg-white p-12 text-center text-ink-black/40 font-body-md text-lg shadow-[4px_4px_0px_#1A1712]">
              No memories created yet. Click &quot;Add New Memory&quot; to get started.
            </div>
          )}
        </div>
      )}

      {/* Memory Form Modal Dialog */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] bg-ink-black/40 backdrop-blur-sm flex items-center justify-center p-6 select-none animate-in fade-in duration-200">
          <div className="bg-[#fff8f0] border-4 border-ink-black p-8 w-full max-w-2xl shadow-[10px_10px_0px_#1A1712] max-h-[85vh] overflow-y-auto space-y-6 relative bg-[url('https://www.transparenttextures.com/patterns/felt.png')]">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-ink-black hover:rotate-90 transition-transform"
            >
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>

            <h2 className="font-headline-lg text-2xl uppercase font-extrabold text-ink-black flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary">edit_square</span>
              {editingId ? 'Edit Memory Details' : 'Create Memory Album'}
            </h2>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Memory Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
                  />
                </div>
                <div>
                  <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Event Date (Optional)</label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Year (e.g. 2022-2026)</label>
                  <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    required
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
                  />
                </div>
                <div>
                  <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                    className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
                  >
                    <option value="labs">Labs</option>
                    <option value="trips">Trips</option>
                    <option value="events">Events</option>
                    <option value="graduation">Graduation</option>
                    <option value="group">Group Photos</option>
                    <option value="general">General</option>
                  </select>
                </div>
                <div>
                  <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="tag1, tag2, tag3"
                    className="w-full bg-white border-2 border-ink-black p-3 font-mono text-xs focus:ring-0 focus:border-tertiary"
                  />
                </div>
              </div>

              <div>
                <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Story Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  className="w-full bg-white border-2 border-ink-black p-3 font-body-md text-sm focus:ring-0 focus:border-tertiary min-h-[100px]"
                />
              </div>

              {/* Cover Photo Upload Frame */}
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
                    <button
                      type="button"
                      onClick={() => setCoverImage(null)}
                      className="absolute top-2 right-2 bg-tertiary text-white border border-ink-black p-1 text-xs"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Student Tagging Selection list */}
              {students.length > 0 && (
                <div className="border-t border-ink-black/10 pt-4">
                  <label className="font-label-bold text-xs uppercase block mb-2 text-ink-black/60">
                    Tag Classmates (Select checkboxes)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 border-2 border-ink-black p-4 bg-white max-h-[140px] overflow-y-auto">
                    {students.map((student) => (
                      <div key={student.id} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id={`tag-student-${student.id}`}
                          checked={selectedStudentIds.includes(student.id)}
                          onChange={(e) => handleStudentCheckbox(student.id, e.target.checked)}
                          className="w-4 h-4 border border-ink-black text-secondary focus:ring-0 cursor-pointer"
                        />
                        <label
                          htmlFor={`tag-student-${student.id}`}
                          className="text-xs font-label-bold uppercase select-none cursor-pointer truncate"
                        >
                          {student.fullName}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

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
                  {isSaving ? 'Saving...' : 'Save Album'}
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
