'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Meet the Class', href: '/meet-the-class' },
    { label: 'Memories', href: '/memories' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Thoughts Wall', href: '/thoughts-wall' },
    { label: 'Guestbook', href: '/guestbook' },
  ]

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Header */}
      <nav className="sticky top-0 w-full z-50 bg-background border-b-[3px] border-ink-black shadow-[4px_4px_0px_#1A1712] flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 select-none">
        <Link href="/" className="font-headline-md text-headline-md font-bold text-ink-black hover:text-tertiary transition-colors">
          Batch '26
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-label-bold pb-1 transition-all ${
                isActive(link.href)
                  ? 'text-tertiary border-b-4 border-tertiary'
                  : 'text-ink-black hover:text-tertiary'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 border-[3px] border-ink-black neo-shadow bg-slime-lime active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
        >
          <span className="material-symbols-outlined block">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="absolute top-[calc(100%+3px)] left-0 w-full bg-background border-b-[3px] border-ink-black shadow-[4px_4px_0px_#1A1712] flex flex-col p-6 gap-4 md:hidden z-50">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`font-label-bold py-2 text-lg border-b border-ink-black/10 last:border-0 ${
                  isActive(link.href) ? 'text-tertiary font-extrabold' : 'text-ink-black'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow w-full relative flex flex-col">
        {children}
      </main>

      {/* Footer */}
      <footer className="w-full mt-auto bg-ink-black flex flex-col items-center gap-6 py-12 px-margin-mobile md:px-margin-desktop border-t-4 border-ink-black relative z-40 text-surface-container-low select-none">
        <div className="font-headline-md text-headline-md text-surface-container-low tracking-tighter">
          Batch '26
        </div>

        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-body-md text-body-md transition-colors ${
                isActive(link.href)
                  ? 'text-slime-lime underline'
                  : 'text-surface-container-low/80 hover:text-slime-lime'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex gap-6">
          <a
            className="w-12 h-12 border border-surface-container-low/30 rounded-full flex items-center justify-center hover:bg-surface-container-low hover:text-ink-black transition-all"
            href="#"
          >
            <span className="material-symbols-outlined">link</span>
          </a>
          <a
            className="w-12 h-12 border border-surface-container-low/30 rounded-full flex items-center justify-center hover:bg-surface-container-low hover:text-ink-black transition-all"
            href="#"
          >
            <span className="material-symbols-outlined">school</span>
          </a>
          <a
            className="w-12 h-12 border border-surface-container-low/30 rounded-full flex items-center justify-center hover:bg-surface-container-low hover:text-ink-black transition-all"
            href="#"
          >
            <span className="material-symbols-outlined">mail</span>
          </a>
        </div>

        <div className="pt-10 border-t border-surface-container-low/20 w-full font-body-md text-surface-container-low/60 text-sm text-center">
          © Class of 2026 • BS Bioinformatics • All Rights Reserved
        </div>
      </footer>
    </div>
  )
}
