'use client'

export const dynamic = 'force-dynamic'

import React, { useState } from 'react'
import useSWR from 'swr'

interface PendingMemory {
  id: string
  title: string
  coverImage: string | null
  uploadedBy: string
  createdAt: string
}

interface PendingThought {
  id: string
  message: string
  senderName: string
  receiverName: string
  noteColor: string
  createdAt: string
}

interface PendingGuestbook {
  id: string
  name: string
  role: string
  message: string
  photoUrl: string | null
  createdAt: string
}

interface PendingGallery {
  id: string
  imageUrl: string
  caption: string | null
  category: string | null
  year: number | null
  createdAt: string
}

interface PendingQueue {
  memories: PendingMemory[]
  thoughts: PendingThought[]
  guestbook: PendingGuestbook[]
  gallery: PendingGallery[]
}

interface ApiResponse {
  success: boolean
  data: PendingQueue
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function AdminPendingQueuePage() {
  const { data: response, error, isLoading, mutate } = useSWR<ApiResponse>('/api/admin/pending', fetcher)
  
  // Selection states for batch approval
  const [selectedItems, setSelectedItems] = useState<Record<string, { id: string; type: string }>>({})
  const [rejectionTarget, setRejectionTarget] = useState<{ id: string; type: string } | null>(null)
  const [rejectionReason, setRejectionReason] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const queue = response?.success ? response.data : { memories: [], thoughts: [], guestbook: [], gallery: [] }

  const totalPendingCount =
    queue.memories.length +
    queue.thoughts.length +
    queue.guestbook.length +
    queue.gallery.length

  const handleSelectItem = (id: string, type: string, checked: boolean) => {
    setSelectedItems((prev) => {
      const copy = { ...prev }
      if (checked) {
        copy[`${type}-${id}`] = { id, type }
      } else {
        delete copy[`${type}-${id}`]
      }
      return copy
    })
  }

  // Handle single moderation action (approve or reject)
  const handleModerate = async (id: string, type: string, action: 'approve' | 'reject', reason?: string) => {
    setIsProcessing(true)
    setFeedback(null)

    try {
      const res = await fetch('/api/admin/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          id,
          action,
          reason: action === 'reject' ? reason || 'Content does not meet guidelines' : undefined,
        }),
      })
      const result = await res.json()

      if (result.success) {
        setFeedback({ message: `Item successfully ${action}ed!`, type: 'success' })
        mutate() // Refresh queue
        setRejectionTarget(null)
        setRejectionReason('')
        
        // Remove from selection state if it was selected
        setSelectedItems((prev) => {
          const copy = { ...prev }
          delete copy[`${type}-${id}`]
          return copy
        })
      } else {
        setFeedback({ message: result.error?.message || 'Moderation action failed.', type: 'error' })
      }
    } catch (err) {
      setFeedback({ message: 'Error processing moderation action.', type: 'error' })
    } finally {
      setIsProcessing(false)
    }
  }

  // Handle batch approvals
  const handleBatchApprove = async () => {
    const items = Object.values(selectedItems)
    if (items.length === 0) return

    setIsProcessing(true)
    setFeedback(null)

    try {
      const promises = items.map((item) =>
        fetch('/api/admin/approve', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: item.type,
            id: item.id,
            action: 'approve',
          }),
        }).then((res) => res.json())
      )

      const results = await Promise.all(promises)
      const successCount = results.filter((r) => r.success).length
      
      setFeedback({ message: `Successfully approved ${successCount} items concurrently!`, type: 'success' })
      setSelectedItems({})
      mutate()
    } catch (err) {
      setFeedback({ message: 'Error running batch approvals.', type: 'error' })
    } finally {
      setIsProcessing(false)
    }
  }

  const isAllSelected = () => {
    const totalCount = Object.keys(selectedItems).length
    return totalCount > 0 && totalCount === totalPendingCount
  }

  const handleSelectAll = (checked: boolean) => {
    if (!checked) {
      setSelectedItems({})
      return
    }

    const all: Record<string, { id: string; type: string }> = {}
    queue.memories.forEach((m) => (all[`memory-${m.id}`] = { id: m.id, type: 'memory' }))
    queue.thoughts.forEach((t) => (all[`thought-${t.id}`] = { id: t.id, type: 'thought' }))
    queue.guestbook.forEach((g) => (all[`guestbook-${g.id}`] = { id: g.id, type: 'guestbook' }))
    queue.gallery.forEach((g) => (all[`gallery-${g.id}`] = { id: g.id, type: 'gallery' }))
    setSelectedItems(all)
  }

  return (
    <div className="flex-grow flex flex-col gap-6 select-none relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-headline-lg text-3xl uppercase font-extrabold tracking-tight text-ink-black">
            Moderation Queue
          </h1>
          <p className="font-accent-caption text-sm text-ink-black/60 uppercase tracking-widest mt-1">
            Evaluate public submissions and verify uploads
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => mutate()}
            className="bg-white border-2 border-ink-black p-3 hover:bg-surface-container-low transition-colors shadow-[2px_2px_0px_#1A1712] flex items-center justify-center"
            title="Refresh queue"
          >
            <span className="material-symbols-outlined text-lg">refresh</span>
          </button>
        </div>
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
          <div className="h-20 bg-surface-variant/20 w-full"></div>
          <div className="h-20 bg-surface-variant/20 w-full"></div>
        </div>
      )}

      {error && (
        <div className="border-4 border-ink-black bg-error-container text-on-error-container p-6 shadow-[4px_4px_0px_#1A1712] font-body-md font-bold text-center">
          Failed to fetch moderation queue. Please check server logs.
        </div>
      )}

      {!isLoading && !error && totalPendingCount === 0 && (
        <div className="border-4 border-ink-black bg-white p-12 text-center text-ink-black/50 font-body-md text-lg shadow-[4px_4px_0px_#1A1712]">
          No pending submissions. All queues are completely clear!
        </div>
      )}

      {!isLoading && !error && totalPendingCount > 0 && (
        <div className="space-y-8 pb-20">
          {/* Bulk Actions header */}
          <div className="border-4 border-ink-black bg-[#DCFF5C] p-4 shadow-[4px_4px_0px_#1A1712] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="selectAll"
                checked={isAllSelected()}
                onChange={(e) => handleSelectAll(e.target.checked)}
                className="w-5 h-5 border-2 border-ink-black text-secondary focus:ring-0 cursor-pointer"
              />
              <label htmlFor="selectAll" className="font-label-bold text-xs uppercase cursor-pointer select-none">
                Select All ({totalPendingCount} pending items)
              </label>
            </div>
            
            <button
              onClick={handleBatchApprove}
              disabled={Object.keys(selectedItems).length === 0 || isProcessing}
              className="bg-white border-2 border-ink-black px-6 py-2.5 font-headline-md text-xs uppercase shadow-[2px_2px_0px_#1A1712] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all disabled:opacity-50 flex items-center gap-2"
            >
              Approve Selected ({Object.keys(selectedItems).length})
              <span className="material-symbols-outlined text-xs">done_all</span>
            </button>
          </div>

          {/* Pending Memory Albums */}
          {queue.memories.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-headline-md text-xl uppercase font-extrabold text-ink-black border-l-4 border-tertiary pl-3">
                Pending Memories ({queue.memories.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {queue.memories.map((item) => (
                  <div key={item.id} className="bg-white border-4 border-ink-black p-5 shadow-[4px_4px_0px_#1A1712] flex flex-col justify-between gap-4">
                    <div className="flex gap-4">
                      <input
                        type="checkbox"
                        checked={!!selectedItems[`memory-${item.id}`]}
                        onChange={(e) => handleSelectItem(item.id, 'memory', e.target.checked)}
                        className="w-5 h-5 border-2 border-ink-black text-secondary focus:ring-0 cursor-pointer mt-1"
                      />
                      <div className="space-y-2 flex-grow">
                        {item.coverImage && (
                          <div className="w-full aspect-video border-2 border-ink-black overflow-hidden bg-surface-container mb-2">
                            <img src={item.coverImage} className="w-full h-full object-cover" alt="cover" />
                          </div>
                        )}
                        <h4 className="font-headline-md text-lg uppercase font-bold text-ink-black">{item.title}</h4>
                        <div className="text-xs font-label-bold text-ink-black/50 uppercase">
                          Uploaded By: {item.uploadedBy} • {new Date(item.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 border-t border-ink-black/10 pt-4">
                      <button
                        onClick={() => handleModerate(item.id, 'memory', 'approve')}
                        disabled={isProcessing}
                        className="bg-[#b5f0ce] text-[#175038] border-2 border-ink-black px-4 py-2 font-label-bold text-xs uppercase shadow-[2px_2px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all flex items-center gap-1"
                      >
                        Approve <span className="material-symbols-outlined text-xs">done</span>
                      </button>
                      <button
                        onClick={() => setRejectionTarget({ id: item.id, type: 'memory' })}
                        disabled={isProcessing}
                        className="bg-[#ffdad2] text-tertiary border-2 border-ink-black px-4 py-2 font-label-bold text-xs uppercase shadow-[2px_2px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all flex items-center gap-1"
                      >
                        Reject <span className="material-symbols-outlined text-xs">close</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pending Sticky Notes (Thoughts Wall) */}
          {queue.thoughts.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-headline-md text-xl uppercase font-extrabold text-ink-black border-l-4 border-tertiary pl-3">
                Pending Thoughts Wall ({queue.thoughts.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {queue.thoughts.map((item) => (
                  <div key={item.id} className="border-4 border-ink-black p-5 shadow-[4px_4px_0px_#1A1712] flex flex-col justify-between gap-4" style={{ backgroundColor: item.noteColor }}>
                    <div className="flex gap-4">
                      <input
                        type="checkbox"
                        checked={!!selectedItems[`thought-${item.id}`]}
                        onChange={(e) => handleSelectItem(item.id, 'thought', e.target.checked)}
                        className="w-5 h-5 border-2 border-ink-black text-secondary focus:ring-0 cursor-pointer mt-1"
                      />
                      <div className="space-y-3 flex-grow">
                        <p className="font-body-md italic text-sm text-ink-black font-semibold break-words">&quot;{item.message}&quot;</p>
                        <div className="border-t border-ink-black/10 pt-2 flex flex-col text-[11px] font-label-bold text-ink-black/60 uppercase">
                          <span>From: {item.senderName}</span>
                          <span>To: {item.receiverName}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 border-t border-ink-black/10 pt-4">
                      <button
                        onClick={() => handleModerate(item.id, 'thought', 'approve')}
                        disabled={isProcessing}
                        className="bg-[#b5f0ce] text-[#175038] border-2 border-ink-black px-4 py-2 font-label-bold text-xs uppercase shadow-[2px_2px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all flex items-center gap-1"
                      >
                        Approve <span className="material-symbols-outlined text-xs">done</span>
                      </button>
                      <button
                        onClick={() => setRejectionTarget({ id: item.id, type: 'thought' })}
                        disabled={isProcessing}
                        className="bg-[#ffdad2] text-tertiary border-2 border-ink-black px-4 py-2 font-label-bold text-xs uppercase shadow-[2px_2px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all flex items-center gap-1"
                      >
                        Reject <span className="material-symbols-outlined text-xs">close</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pending Guestbook Signatures */}
          {queue.guestbook.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-headline-md text-xl uppercase font-extrabold text-ink-black border-l-4 border-tertiary pl-3">
                Pending Guestbook Postcards ({queue.guestbook.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {queue.guestbook.map((item) => (
                  <div key={item.id} className="bg-white border-4 border-ink-black p-5 shadow-[4px_4px_0px_#1A1712] flex flex-col justify-between gap-4">
                    <div className="flex gap-4">
                      <input
                        type="checkbox"
                        checked={!!selectedItems[`guestbook-${item.id}`]}
                        onChange={(e) => handleSelectItem(item.id, 'guestbook', e.target.checked)}
                        className="w-5 h-5 border-2 border-ink-black text-secondary focus:ring-0 cursor-pointer mt-1"
                      />
                      <div className="space-y-3 flex-grow">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <span className="font-headline-md text-base text-ink-black">{item.name}</span>
                            <span className="text-[10px] bg-surface-variant border border-ink-black px-2 py-0.5 font-label-bold block uppercase tracking-wider">
                              {item.role}
                            </span>
                          </div>
                          {item.photoUrl && (
                            <div className="w-10 h-12 border-2 border-dashed border-ink-black bg-surface-container-low overflow-hidden flex items-center justify-center">
                              <img src={item.photoUrl} className="w-full h-full object-cover" alt="stamp" />
                            </div>
                          )}
                        </div>
                        <p className="font-body-md text-sm text-ink-black/85 italic break-words">&quot;{item.message}&quot;</p>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 border-t border-ink-black/10 pt-4">
                      <button
                        onClick={() => handleModerate(item.id, 'guestbook', 'approve')}
                        disabled={isProcessing}
                        className="bg-[#b5f0ce] text-[#175038] border-2 border-ink-black px-4 py-2 font-label-bold text-xs uppercase shadow-[2px_2px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all flex items-center gap-1"
                      >
                        Approve <span className="material-symbols-outlined text-xs">done</span>
                      </button>
                      <button
                        onClick={() => setRejectionTarget({ id: item.id, type: 'guestbook' })}
                        disabled={isProcessing}
                        className="bg-[#ffdad2] text-tertiary border-2 border-ink-black px-4 py-2 font-label-bold text-xs uppercase shadow-[2px_2px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all flex items-center gap-1"
                      >
                        Reject <span className="material-symbols-outlined text-xs">close</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pending Gallery Photos */}
          {queue.gallery.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-headline-md text-xl uppercase font-extrabold text-ink-black border-l-4 border-tertiary pl-3">
                Pending Gallery Uploads ({queue.gallery.length})
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {queue.gallery.map((item) => (
                  <div key={item.id} className="bg-white border-4 border-ink-black p-4 shadow-[4px_4px_0px_#1A1712] flex flex-col justify-between gap-3">
                    <div className="flex gap-2">
                      <input
                        type="checkbox"
                        checked={!!selectedItems[`gallery-${item.id}`]}
                        onChange={(e) => handleSelectItem(item.id, 'gallery', e.target.checked)}
                        className="w-5 h-5 border-2 border-ink-black text-secondary focus:ring-0 cursor-pointer mt-1"
                      />
                      <div className="w-full aspect-square border-2 border-ink-black overflow-hidden bg-surface-container relative">
                        <img src={item.imageUrl} className="w-full h-full object-cover" alt="gallery-item" />
                      </div>
                    </div>
                    <div>
                      <p className="font-accent-caption text-xs text-ink-black italic truncate">{item.caption || 'Untitled'}</p>
                      <div className="flex gap-2 mt-1">
                        {item.category && (
                          <span className="text-[9px] bg-slime-lime border border-ink-black px-1 uppercase font-bold">
                            {item.category}
                          </span>
                        )}
                        {item.year && (
                          <span className="text-[9px] bg-surface-variant border border-ink-black px-1 font-bold">
                            {item.year}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-1 border-t border-ink-black/10 pt-2 select-none">
                      <button
                        onClick={() => handleModerate(item.id, 'gallery', 'approve')}
                        disabled={isProcessing}
                        className="w-full bg-[#b5f0ce] text-[#175038] border-2 border-ink-black py-1.5 font-label-bold text-[10px] uppercase shadow-[1px_1px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all flex items-center justify-center"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleModerate(item.id, 'gallery', 'reject', 'Image not approved')}
                        disabled={isProcessing}
                        className="w-full bg-[#ffdad2] text-tertiary border-2 border-ink-black py-1.5 font-label-bold text-[10px] uppercase shadow-[1px_1px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all flex items-center justify-center"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Rejection Modal Box Dialog */}
      {rejectionTarget && (
        <div className="fixed inset-0 z-[100] bg-ink-black/40 backdrop-blur-sm flex items-center justify-center p-6 select-none animate-in fade-in duration-200">
          <div className="bg-white border-4 border-ink-black p-6 w-full max-w-md shadow-[8px_8px_0px_#1A1712] space-y-4">
            <h3 className="font-headline-md text-lg uppercase font-extrabold text-ink-black flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary">warning</span>
              Rejection Feedback
            </h3>
            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">
                Reason for rejection (Sends to admin log)
              </label>
              <textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Enter feedback details..."
                className="w-full bg-white border-2 border-ink-black p-3 font-body-md text-sm focus:ring-0 focus:border-tertiary min-h-[80px]"
                required
              />
            </div>
            <div className="flex justify-end gap-2 border-t border-ink-black/10 pt-4">
              <button
                onClick={() => setRejectionTarget(null)}
                className="bg-white border-2 border-ink-black px-4 py-2 font-label-bold text-xs uppercase"
              >
                Cancel
              </button>
              <button
                onClick={() => handleModerate(rejectionTarget.id, rejectionTarget.type, 'reject', rejectionReason)}
                disabled={rejectionReason.trim().length === 0 || isProcessing}
                className="bg-[#ffdad2] text-tertiary border-2 border-ink-black px-4 py-2 font-label-bold text-xs uppercase shadow-[2px_2px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all flex items-center gap-1 disabled:opacity-50"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
