'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Dashboard', href: '/admin/dashboard', icon: 'dashboard' },
    { label: 'Students Directory', href: '/admin/students', icon: 'groups' },
    { label: 'Pending Queue', href: '/admin/pending', icon: 'pending_actions' },
    { label: 'Memories Curation', href: '/admin/memories', icon: 'auto_stories' },
    { label: 'Gallery Archives', href: '/admin/gallery', icon: 'image' },
    { label: 'Class Timeline', href: '/admin/timeline', icon: 'timeline' },
    { label: 'Time Capsules', href: '/admin/timecapsules', icon: 'mark_email_read' },
  ]

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/admin/logout', { method: 'POST' })
      if (res.ok) {
        router.push('/admin/login')
      } else {
        alert('Logout failed')
      }
    } catch (error) {
      console.error('Logout error:', error)
      alert('Error logging out')
    }
  }

  const isActive = (href: string) => pathname.startsWith(href)

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#FAF1E1] text-[#1A1712] relative">
      {/* Mobile Top Bar */}
      <header className="md:hidden flex justify-between items-center bg-white border-b-4 border-ink-black px-6 py-4 sticky top-0 z-50">
        <span className="font-headline-md text-xl uppercase font-extrabold tracking-tight">
          Admin Portal
        </span>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 border-2 border-ink-black shadow-[2px_2px_0px_#1A1712] bg-[#DCFF5C] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
        >
          <span className="material-symbols-outlined block">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </header>

      {/* Sidebar Container */}
      <aside
        className={`${
          mobileMenuOpen ? 'block' : 'hidden'
        } md:block w-full md:w-64 bg-white border-b-4 md:border-b-0 md:border-r-4 border-ink-black p-6 flex flex-col justify-between sticky top-[68px] md:top-0 h-[calc(100vh-68px)] md:h-screen z-40 overflow-y-auto select-none`}
      >
        <div className="space-y-8">
          <div className="hidden md:block">
            <span className="font-headline-md text-2xl uppercase font-extrabold tracking-tighter text-ink-black block">
              Admin Portal
            </span>
            <span className="text-xs uppercase font-label-bold text-ink-black/40 tracking-widest mt-1 block">
              Class of 2026
            </span>
          </div>

          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 border-2 transition-all font-label-bold text-sm uppercase ${
                    active
                      ? 'bg-[#DCFF5C] border-ink-black shadow-[2px_2px_0px_#1A1712]'
                      : 'bg-transparent border-transparent text-ink-black/60 hover:text-ink-black hover:bg-surface-container-low'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">{link.icon}</span>
                  {link.label}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-ink-black/10 flex flex-col gap-4 mt-6">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-2 text-sm font-label-bold text-ink-black/60 hover:text-ink-black uppercase"
          >
            <span className="material-symbols-outlined text-lg">public</span>
            Main Website
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 bg-[#ffdad2] text-tertiary border-2 border-ink-black shadow-[2px_2px_0px_#1A1712] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_#1A1712] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all font-label-bold text-sm uppercase text-left"
          >
            <span className="material-symbols-outlined text-lg">logout</span>
            Logout Session
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-grow p-6 md:p-10 max-w-7xl mx-auto w-full overflow-x-hidden min-h-[calc(100vh-68px)] md:min-h-screen flex flex-col">
        {children}
      </main>
    </div>
  )
}
