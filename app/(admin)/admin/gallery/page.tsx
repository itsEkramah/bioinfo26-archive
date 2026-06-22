'use client'

export const dynamic = 'force-dynamic'

import React, { useState } from 'react'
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

export default function AdminGalleryPage() {
  const [limit, setLimit] = useState(48)
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [selectedYear, setSelectedYear] = useState<string>('')

  // Construct SWR request URL
  let queryUrl = `/api/admin/gallery?limit=${limit}&offset=0`
  if (selectedCategory) queryUrl += `&category=${selectedCategory}`
  if (selectedYear) queryUrl += `&year=${selectedYear}`

  const { data: response, error, isLoading, mutate } = useSWR<ApiResponse>(queryUrl, fetcher)

  const items = response?.success ? response.data : []
  const hasMore = response?.hasMore || false

  // Form states for uploads
  const [uploadCategory, setUploadCategory] = useState('group')
  const [uploadYear, setUploadYear] = useState('2026')
  const [uploadCaption, setUploadCaption] = useState('')
  const [uploadFiles, setUploadFiles] = useState<FileList | null>(null)
  
  const [isUploading, setIsUploading] = useState(false)
  const [isDeleting, setIsDeleting] = useState<Record<string, boolean>>({})
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadFiles(e.target.files)
  }

  // Handle Bulk Upload Form
  const handleBulkUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!uploadFiles || uploadFiles.length === 0) {
      setFeedback({ message: 'Please select one or more image files to upload.', type: 'error' })
      return
    }

    setIsUploading(true)
    setFeedback(null)

    const formData = new FormData()
    formData.append('category', uploadCategory)
    formData.append('year', uploadYear)
    if (uploadCaption) formData.append('caption', uploadCaption)

    // Append multiple files
    for (let i = 0; i < uploadFiles.length; i++) {
      formData.append('files', uploadFiles[i])
    }

    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'POST',
        body: formData,
      })
      const result = await res.json()

      if (result.success) {
        setFeedback({ message: `Successfully uploaded ${result.data?.length || uploadFiles.length} photos!`, type: 'success' })
        setUploadCaption('')
        setUploadFiles(null)
        // Reset file input element
        const fileInput = document.getElementById('bulkFileInput') as HTMLInputElement
        if (fileInput) fileInput.value = ''
        mutate() // Refresh gallery grid
      } else {
        setFeedback({ message: result.error?.message || 'Bulk upload failed.', type: 'error' })
      }
    } catch (err) {
      setFeedback({ message: 'Error uploading files to server.', type: 'error' })
    } finally {
      setIsUploading(false)
    }
  }

  // Handle Deletion calling DELETE /api/admin/gallery/[id]
  const handleDeletePhoto = async (id: string) => {
    if (!confirm('Are you sure you want to delete this photo from the gallery?')) return

    setIsDeleting((prev) => ({ ...prev, [id]: true }))
    setFeedback(null)

    try {
      const res = await fetch(`/api/admin/gallery/${id}`, {
        method: 'DELETE',
      })
      const result = await res.json()

      if (result.success) {
        setFeedback({ message: 'Photo deleted successfully!', type: 'success' })
        mutate()
      } else {
        setFeedback({ message: result.error?.message || 'Failed to delete photo.', type: 'error' })
      }
    } catch (err) {
      setFeedback({ message: 'Error deleting photo.', type: 'error' })
    } finally {
      setIsDeleting((prev) => ({ ...prev, [id]: false }))
    }
  }

  return (
    <div className="flex-grow flex flex-col gap-8 select-none">
      <div>
        <h1 className="font-headline-lg text-3xl md:text-4xl uppercase font-extrabold tracking-tight text-ink-black">
          Gallery Archives
        </h1>
        <p className="font-accent-caption text-sm text-ink-black/60 uppercase tracking-widest mt-1">
          Bulk upload photos and manage scrapbook assets
        </p>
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

      {/* Grid Layout splits Upload form vs Grid view */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start pb-20">
        
        {/* Left Upload Panel */}
        <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] space-y-4">
          <h2 className="font-headline-md text-lg uppercase font-extrabold text-ink-black border-b border-ink-black/10 pb-2">
            Bulk Uploader
          </h2>
          <form onSubmit={handleBulkUpload} className="space-y-4">
            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Select Photos</label>
              <input
                id="bulkFileInput"
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileChange}
                required
                className="w-full text-xs text-ink-black/60 file:mr-4 file:py-2 file:px-4 file:border-2 file:border-ink-black file:bg-surface-variant file:font-label-bold cursor-pointer"
              />
              {uploadFiles && (
                <p className="text-[11px] text-secondary font-bold uppercase mt-1">
                  {uploadFiles.length} files selected
                </p>
              )}
            </div>

            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Category</label>
              <select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value)}
                required
                className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-xs focus:ring-0 focus:border-tertiary"
              >
                <option value="group">Group Photos</option>
                <option value="trips">Trips</option>
                <option value="labs">Labs</option>
                <option value="classroom">Classroom</option>
                <option value="events">Events</option>
                <option value="graduation">Graduation</option>
              </select>
            </div>

            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Year (2022-2026)</label>
              <input
                type="number"
                value={uploadYear}
                onChange={(e) => setUploadYear(e.target.value)}
                min="2022"
                max="2026"
                required
                className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-xs focus:ring-0 focus:border-tertiary"
              />
            </div>

            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Caption (Optional)</label>
              <input
                type="text"
                value={uploadCaption}
                onChange={(e) => setUploadCaption(e.target.value)}
                placeholder="e.g. Day 01 in the lab"
                className="w-full bg-white border-2 border-ink-black p-3 font-body-md text-xs focus:ring-0 focus:border-tertiary"
              />
            </div>

            <button
              type="submit"
              disabled={isUploading}
              className="w-full bg-[#DCFF5C] hover:bg-slime-lime border-4 border-ink-black py-3 font-headline-md text-sm uppercase shadow-[3px_3px_0px_#1A1712] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center justify-center gap-2 disabled:opacity-50 font-bold"
            >
              {isUploading ? 'Uploading...' : 'Upload Photos'}
              <span className="material-symbols-outlined text-sm font-bold">cloud_upload</span>
            </button>
          </form>
        </div>

        {/* Right Photo Grid Section */}
        <div className="lg:col-span-3 space-y-6">
          {/* Query Filter row */}
          <div className="flex flex-wrap gap-3 bg-white border-4 border-ink-black p-4 shadow-[4px_4px_0px_#1A1712] items-center">
            <span className="text-[11px] font-label-bold text-ink-black/40 uppercase tracking-widest mr-2 select-none">
              Filter Archive:
            </span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#FAF1E1]/40 border-2 border-ink-black px-3 py-1.5 font-label-bold text-xs uppercase"
            >
              <option value="">All Categories</option>
              <option value="group">Group Photos</option>
              <option value="trips">Trips</option>
              <option value="labs">Labs</option>
              <option value="classroom">Classroom</option>
              <option value="events">Events</option>
              <option value="graduation">Graduation</option>
            </select>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-[#FAF1E1]/40 border-2 border-ink-black px-3 py-1.5 font-label-bold text-xs uppercase"
            >
              <option value="">All Years</option>
              <option value="2022">Year 1 (2022)</option>
              <option value="2023">Year 2 (2023)</option>
              <option value="2024">Year 3 (2024)</option>
              <option value="2025">Year 4 (2025)</option>
              <option value="2026">Year 5 (2026)</option>
            </select>
          </div>

          {isLoading && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-pulse">
              {Array.from({ length: 12 }).map((_, idx) => (
                <div key={idx} className="aspect-square bg-surface-variant/40 border-2 border-ink-black"></div>
              ))}
            </div>
          )}

          {/* Grid View */}
          {!isLoading && items.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {items.map((item) => (
                <div key={item.id} className="bg-white border-2 border-ink-black p-2 shadow-[3px_3px_0px_#1A1712] relative group flex flex-col justify-between">
                  <div className="w-full aspect-square border border-ink-black overflow-hidden bg-surface-container relative">
                    <img src={item.imageUrl} className="w-full h-full object-cover" alt="grid-item" />
                    {isDeleting[item.id] && (
                      <div className="absolute inset-0 bg-white/70 flex items-center justify-center font-label-bold text-[10px] uppercase animate-pulse">
                        Deleting...
                      </div>
                    )}
                  </div>
                  <div className="pt-2 flex justify-between items-center select-none">
                    <div className="truncate pr-2">
                      <p className="text-[10px] font-accent-caption italic truncate text-ink-black">
                        {item.caption || 'Untitled'}
                      </p>
                      <span className="text-[8px] bg-slime-lime border border-ink-black px-1 py-0.5 text-ink-black font-bold uppercase tracking-wider">
                        {item.category || 'general'}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDeletePhoto(item.id)}
                      disabled={isDeleting[item.id]}
                      className="bg-[#ffdad2] hover:bg-[#ff8a75] text-tertiary border border-ink-black p-1 hover:scale-105 active:scale-95 transition-all flex items-center justify-center flex-shrink-0"
                      title="Delete photo"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isLoading && items.length === 0 && (
            <div className="border-4 border-ink-black bg-white p-12 text-center text-ink-black/40 font-body-md text-lg shadow-[4px_4px_0px_#1A1712]">
              No archived gallery photos found for this filter selection.
            </div>
          )}

          {/* Load More Trigger */}
          {hasMore && !isLoading && (
            <div className="flex justify-center pt-6">
              <button
                onClick={() => setLimit((prev) => prev + 24)}
                className="bg-white border-2 border-ink-black px-6 py-2.5 font-label-bold text-xs uppercase shadow-[2px_2px_0px_#1A1712]"
              >
                Load More Photos
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
