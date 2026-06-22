'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error to console or external logger
    console.error('Unhandled application error:', error)
  }, [error])

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative">
      {/* Subtle Paper Grain Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[url('https://www.transparenttextures.com/patterns/felt.png')] opacity-4"></div>

      {/* Decorative DNA background element */}
      <div className="dna-bg bottom-10 left-10 w-64 h-64 pointer-events-none select-none opacity-5">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M40,20 C40,20 80,60 40,100 C0,140 40,180 40,180 M160,20 C160,20 120,60 160,100 C200,140 160,180 160,180"
            fill="none"
            stroke="#1A1712"
            strokeWidth="2"
          ></path>
        </svg>
      </div>

      <div className="w-full max-w-xl bg-white border-[3px] border-ink-black p-8 md:p-10 shadow-[10px_10px_0px_#1A1712] relative z-10 text-center">
        {/* Washi Tape */}
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-40 h-10 washi-tape -rotate-3 z-20 opacity-95 shadow-sm border-x border-ink-black/20 select-none flex items-center justify-center">
          <span className="font-label-bold text-xs uppercase text-ink-black tracking-widest">CRITICAL ERROR</span>
        </div>

        {/* Warning Icon/Badge */}
        <div className="mx-auto w-16 h-16 bg-error-container text-on-error-container border-2 border-ink-black flex items-center justify-center rounded-full mb-6 mt-4 shadow-sm select-none">
          <span className="material-symbols-outlined text-4xl">warning</span>
        </div>

        <h1 className="font-headline-lg text-3xl md:text-4xl text-ink-black font-extrabold uppercase tracking-tight leading-none mb-4">
          Something went wrong!
        </h1>
        
        <p className="font-body-md text-ink-black/70 mb-6">
          The memory archive encountered an unexpected issue while reading this page. We've logged the error, but feel free to retry or head back.
        </p>

        {/* Error Details */}
        <div className="bg-surface-container-low border-2 border-ink-black p-4 text-left font-mono text-sm text-error overflow-auto max-h-40 mb-8 rounded shadow-sm">
          <p className="font-bold mb-1">Error Message:</p>
          <p className="break-words">{error?.message || 'Unknown application error occurred.'}</p>
          {error?.digest && (
            <p className="text-ink-black/50 text-xs mt-2">Digest: {error.digest}</p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 bg-slime-lime border-[3px] border-ink-black px-6 py-3 neo-shadow neo-shadow-hover neo-shadow-active font-headline-md text-ink-black text-sm uppercase tracking-wide transition-all select-none"
          >
            <span className="material-symbols-outlined text-md">refresh</span>
            Try Again
          </button>
          
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-transparent border-[3px] border-ink-black px-6 py-3 neo-shadow neo-shadow-hover neo-shadow-active font-headline-md text-ink-black text-sm uppercase tracking-wide transition-all select-none"
          >
            <span className="material-symbols-outlined text-md">home</span>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
