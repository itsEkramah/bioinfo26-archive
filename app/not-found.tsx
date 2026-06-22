import React from 'react'
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative">
      {/* Subtle Paper Grain Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[url('https://www.transparenttextures.com/patterns/felt.png')] opacity-4"></div>

      {/* Background DNA decor */}
      <div className="dna-bg top-10 right-10 w-64 h-64 pointer-events-none select-none opacity-5">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M40,20 C40,20 80,60 40,100 C0,140 40,180 40,180 M160,20 C160,20 120,60 160,100 C200,140 160,180 160,180"
            fill="none"
            stroke="#1A1712"
            strokeWidth="2"
          ></path>
        </svg>
      </div>

      <div className="w-full max-w-xl bg-white border-[3px] border-ink-black p-8 md:p-10 shadow-[10px_10px_0px_#1A1712] relative z-10 text-center rotate-1 hover:rotate-0 transition-transform duration-500">
        {/* Washi Tape */}
        <div className="absolute -top-5 left-1/4 w-36 h-10 washi-tape -rotate-6 z-20 opacity-95 shadow-sm border-x border-ink-black/20 select-none flex items-center justify-center">
          <span className="font-label-bold text-xs uppercase text-ink-black tracking-widest">404 NOT FOUND</span>
        </div>

        {/* 404 Giant Badge */}
        <div className="mx-auto w-24 h-24 bg-slime-lime border-2 border-ink-black flex items-center justify-center rounded-full mb-6 mt-4 shadow-sm rotate-6 select-none">
          <span className="font-headline-lg text-4xl text-ink-black font-extrabold">404</span>
        </div>

        <h1 className="font-headline-lg text-2xl md:text-3xl text-ink-black font-extrabold uppercase tracking-tight leading-none mb-4">
          Lost in the Sequence?
        </h1>
        
        <p className="font-body-md text-ink-black/70 mb-8">
          The page or memory capsule you are looking for doesn't exist, was renamed, or has traveled forward in time. Let's get you back to class.
        </p>

        {/* Quick Links */}
        <div className="grid grid-cols-2 gap-4 mb-8 text-left">
          <Link
            href="/meet-the-class"
            className="border-2 border-ink-black p-3 bg-surface-container hover:bg-slime-lime transition-all flex items-center gap-2 font-label-bold text-xs uppercase text-ink-black"
          >
            <span className="material-symbols-outlined text-sm">groups</span>
            Class Directory
          </Link>
          <Link
            href="/memories"
            className="border-2 border-ink-black p-3 bg-surface-container hover:bg-[#D6CCFF] transition-all flex items-center gap-2 font-label-bold text-xs uppercase text-ink-black"
          >
            <span className="material-symbols-outlined text-sm">photo_album</span>
            Memories
          </Link>
          <Link
            href="/gallery"
            className="border-2 border-ink-black p-3 bg-surface-container hover:bg-tertiary-fixed-dim transition-all flex items-center gap-2 font-label-bold text-xs uppercase text-ink-black"
          >
            <span className="material-symbols-outlined text-sm">gallery_thumbnail</span>
            Photo Gallery
          </Link>
          <Link
            href="/thoughts-wall"
            className="border-2 border-ink-black p-3 bg-surface-container hover:bg-sunset-coral transition-all flex items-center gap-2 font-label-bold text-xs uppercase text-ink-black"
          >
            <span className="material-symbols-outlined text-sm">chat_bubble</span>
            Thoughts Wall
          </Link>
        </div>

        {/* Action Button */}
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 bg-ink-black text-white px-8 py-3.5 hover:bg-tertiary border-[3px] border-ink-black transition-colors font-headline-md text-sm uppercase tracking-wider"
        >
          <span className="material-symbols-outlined text-md">home</span>
          Back to Home Page
        </Link>
      </div>
    </div>
  )
}
