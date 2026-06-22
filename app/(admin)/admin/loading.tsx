import React from 'react'

export default function AdminLoading() {
  return (
    <div className="w-full min-h-[60vh] flex flex-col justify-center items-center p-8">
      <div className="w-full max-w-md bg-white border-2 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] animate-pulse">
        {/* Skeleton structure */}
        <div className="h-8 bg-surface-variant/50 w-1/3 mb-6"></div>
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="h-20 bg-surface-variant/40 border border-ink-black/5 p-4 rounded"></div>
          <div className="h-20 bg-surface-variant/40 border border-ink-black/5 p-4 rounded"></div>
          <div className="h-20 bg-surface-variant/40 border border-ink-black/5 p-4 rounded"></div>
        </div>
        <div className="h-4 bg-surface-variant/30 w-full mb-3"></div>
        <div className="h-4 bg-surface-variant/30 w-5/6 mb-3"></div>
        <div className="h-4 bg-surface-variant/30 w-4/5 mb-3"></div>
        <div className="h-10 bg-surface-variant/20 w-full mt-6"></div>
      </div>
    </div>
  )
}
