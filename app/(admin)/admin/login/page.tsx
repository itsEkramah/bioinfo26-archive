'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error?.message || 'Login failed')
      }

      router.push('/admin/dashboard')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF1E1] flex flex-col justify-center items-center px-4">
      {/* Neo-brutalist Scrapbook Card Frame */}
      <div className="w-full max-w-md bg-[#fff8f0] p-8 border-[3px] border-[#1A1712] shadow-[8px_8px_0px_#1A1712] relative rotate-1 hover:rotate-0 transition-transform duration-300">
        
        {/* Washi Tape Decoration */}
        <div className="absolute -top-4 left-1/3 w-32 h-8 bg-slime-lime/90 backdrop-blur-[2px] border-x border-[#1A1712]/20 -rotate-3 shadow-sm"></div>
        
        <h1 className="font-headline-lg text-4xl mb-8 text-[#1A1712] uppercase text-center font-[Syne] tracking-tight">
          Admin Login
        </h1>
        
        {error && (
          <div className="bg-[#ffdad6] text-[#93000a] border-[3px] border-[#1A1712] px-4 py-3 mb-6 shadow-[4px_4px_0px_#1A1712] text-sm font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-label-bold text-[#1A1712] mb-2 uppercase text-xs font-[Plus Jakarta Sans] font-bold tracking-wider">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border-[3px] border-[#1A1712] focus:outline-none focus:ring-0 bg-[#fff8f0] focus:bg-white text-[#1A1712] font-[Plus Jakarta Sans]"
              placeholder="cr@bioinfo26.com"
            />
          </div>

          <div>
            <label className="block font-label-bold text-[#1A1712] mb-2 uppercase text-xs font-[Plus Jakarta Sans] font-bold tracking-wider">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border-[3px] border-[#1A1712] focus:outline-none focus:ring-0 bg-[#fff8f0] focus:bg-white text-[#1A1712] font-[Plus Jakarta Sans]"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#ff7e67] hover:bg-[#ae3115] hover:text-white border-[3px] border-[#1A1712] py-3.5 font-headline-md text-[#1A1712] uppercase text-sm tracking-wider font-extrabold hover:-translate-y-0.5 active:translate-y-0.5 transition-all shadow-[4px_4px_0px_#1A1712] active:shadow-none disabled:opacity-50 font-[Syne]"
          >
            {loading ? 'Accessing...' : 'Enter Dashboard'}
          </button>
        </form>
      </div>
    </div>
  )
}
