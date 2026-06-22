import React from 'react'

export default function Loading() {
  return (
    <div className="flex-grow w-full min-h-[60vh] flex items-center justify-center px-6 relative">
      {/* Decorative Washi Tape Decor */}
      <div className="w-full max-w-sm bg-white border-[3px] border-ink-black p-8 shadow-[6px_6px_0px_#1A1712] relative text-center">
        {/* Washi Tape */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-slime-lime/90 border border-ink-black/20 rotate-1 z-10 mix-blend-multiply"></div>

        {/* Loading Spinner */}
        <div className="flex justify-center items-center gap-2 mt-4 mb-4 select-none">
          <div className="w-4 h-4 bg-tertiary border-2 border-ink-black rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-4 h-4 bg-slime-lime border-2 border-ink-black rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
          <div className="w-4 h-4 bg-sunset-coral border-2 border-ink-black rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
        </div>

        <p className="font-headline-md text-xl text-ink-black font-bold uppercase tracking-tight">
          Opening Archive...
        </p>
        <p className="font-body-md text-xs text-ink-black/55 mt-1 font-semibold">
          Fetching Bioinformatics Batch '26 data
        </p>
      </div>
    </div>
  )
}
