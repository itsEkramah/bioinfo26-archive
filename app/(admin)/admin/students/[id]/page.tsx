'use client'

export const dynamic = 'force-dynamic'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import useSWR from 'swr'

interface StudentUpdateData {
  id: string
  fullName: string
  registrationNumber: string
  slug: string
  profilePhoto: string | null
  firstYearPhoto: string | null
  coverPhoto: string | null
  shortBio: string | null
  fullBio: string | null
  favoriteMemory: string | null
  mostEmbarrassingMoment: string | null
  mostUsedPhrase: string | null
  adviceToJuniors: string | null
  messageToFutureSelf: string | null
  bestFriendTag: string | null
  futureGoal: string | null
  skills: string[]
  achievements: string[]
  socialLinks: {
    linkedin?: string
    github?: string
    email?: string
    instagram?: string
  } | null
  displayOrder: number
  isActive: boolean
}

interface ApiResponse {
  success: boolean
  data: StudentUpdateData
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function AdminStudentEditPage({ params }: { params: { id: string } }) {
  const { id } = params
  const router = useRouter()
  const { data: response, error, isLoading, mutate } = useSWR<ApiResponse>(`/api/admin/students/${id}`, fetcher)

  const [formState, setFormState] = useState<Partial<StudentUpdateData>>({})
  const [isUploading, setIsUploading] = useState<Record<string, boolean>>({})
  const [isSaving, setIsSaving] = useState(false)
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  // Populate form state when data is loaded
  useEffect(() => {
    if (response?.success && response.data) {
      setFormState(response.data)
    }
  }, [response])

  if (isLoading) {
    return (
      <div className="bg-white border-4 border-ink-black p-8 shadow-[4px_4px_0px_#1A1712] animate-pulse space-y-6 select-none">
        <div className="h-6 bg-surface-variant/40 w-1/4 mb-10"></div>
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="h-12 bg-surface-variant/20 w-full"></div>
        ))}
      </div>
    )
  }

  if (error || !response?.success) {
    return (
      <div className="border-4 border-ink-black bg-error-container text-on-error-container p-6 shadow-[4px_4px_0px_#1A1712] font-body-md font-bold text-center select-none">
        Failed to fetch student details. Please verify the student ID and try again.
      </div>
    )
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    setFormState((prev) => ({
      ...prev,
      [name]: checked,
    }))
  }

  const handleSocialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormState((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [name]: value,
      },
    }))
  }

  // Handle Photo Uploads (profilePhoto, firstYearPhoto, coverPhoto)
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading((prev) => ({ ...prev, [fieldName]: true }))
    setFeedback(null)

    const formData = new FormData()
    formData.append('file', file)
    formData.append('folder', 'students')
    formData.append('fileName', `${formState.slug || 'student'}-${fieldName}-${Date.now()}`)

    try {
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData, // Auth cookies automatically shared
      })
      const result = await res.json()

      if (result.success && result.url) {
        setFormState((prev) => ({
          ...prev,
          [fieldName]: result.url,
        }))
        setFeedback({ message: `Image uploaded successfully for ${fieldName}!`, type: 'success' })
      } else {
        setFeedback({ message: result.error?.message || 'File upload failed.', type: 'error' })
      }
    } catch (err) {
      setFeedback({ message: 'Error uploading image to server.', type: 'error' })
    } finally {
      setIsUploading((prev) => ({ ...prev, [fieldName]: false }))
    }
  }

  // Save Student details
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setFeedback(null)

    // Map comma-separated string back to array structure
    const skillsArray = typeof formState.skills === 'string'
      ? (formState.skills as string).split(',').map((s) => s.trim()).filter(Boolean)
      : formState.skills || []

    const achievementsArray = typeof formState.achievements === 'string'
      ? (formState.achievements as string).split(',').map((a) => a.trim()).filter(Boolean)
      : formState.achievements || []

    const payload = {
      fullName: formState.fullName,
      profilePhoto: formState.profilePhoto || null,
      firstYearPhoto: formState.firstYearPhoto || null,
      coverPhoto: formState.coverPhoto || null,
      shortBio: formState.shortBio || null,
      fullBio: formState.fullBio || null,
      favoriteMemory: formState.favoriteMemory || null,
      mostEmbarrassingMoment: formState.mostEmbarrassingMoment || null,
      mostUsedPhrase: formState.mostUsedPhrase || null,
      adviceToJuniors: formState.adviceToJuniors || null,
      messageToFutureSelf: formState.messageToFutureSelf || null,
      bestFriendTag: formState.bestFriendTag || null,
      futureGoal: formState.futureGoal || null,
      skills: skillsArray,
      achievements: achievementsArray,
      socialLinks: {
        linkedin: formState.socialLinks?.linkedin || '',
        github: formState.socialLinks?.github || '',
        email: formState.socialLinks?.email || '',
        instagram: formState.socialLinks?.instagram || '',
      },
      isActive: formState.isActive ?? true,
      displayOrder: Number(formState.displayOrder) || 1,
    }

    try {
      const res = await fetch(`/api/admin/students/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await res.json()

      if (result.success) {
        setFeedback({ message: 'Profile details saved successfully!', type: 'success' })
        mutate() // Refresh SWR cache
      } else {
        setFeedback({ message: result.error?.message || 'Failed to save changes.', type: 'error' })
      }
    } catch (err) {
      setFeedback({ message: 'An error occurred during save.', type: 'error' })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="flex-grow flex flex-col gap-6">
      <div className="flex justify-between items-center border-b-2 border-ink-black/10 pb-4 select-none">
        <div>
          <h1 className="font-headline-lg text-3xl uppercase font-extrabold tracking-tight text-ink-black">
            Edit Student Profile
          </h1>
          <p className="font-accent-caption text-sm text-ink-black/60 uppercase tracking-widest mt-1">
            Name: {formState.fullName} • Reg: {formState.registrationNumber}
          </p>
        </div>
        <button
          onClick={() => router.push('/admin/students')}
          className="bg-white border-2 border-ink-black px-4 py-2 font-headline-md text-xs uppercase shadow-[2px_2px_0px_#1A1712] hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
        >
          Back to List
        </button>
      </div>

      {feedback && (
        <div
          className={`border-4 border-ink-black p-4 font-label-bold text-sm uppercase shadow-[3px_3px_0px_#1A1712] select-none ${
            feedback.type === 'success' ? 'bg-[#b5f0ce] text-[#175038]' : 'bg-[#ffdad2] text-tertiary'
          }`}
        >
          {feedback.message}
        </div>
      )}

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
        {/* Left Forms Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* General Information */}
          <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] space-y-4">
            <h2 className="font-headline-md text-lg uppercase font-extrabold text-ink-black border-b border-ink-black/10 pb-2">
              General Info
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formState.fullName || ''}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
                />
              </div>
              <div>
                <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Registration Number</label>
                <input
                  type="text"
                  disabled
                  value={formState.registrationNumber || ''}
                  className="w-full bg-[#FAF1E1]/40 border-2 border-ink-black/40 p-3 font-mono font-bold text-sm text-ink-black/60 cursor-not-allowed"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Slug (URL path)</label>
                <input
                  type="text"
                  name="slug"
                  value={formState.slug || ''}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border-2 border-ink-black p-3 font-mono text-sm focus:ring-0 focus:border-tertiary"
                />
              </div>
              <div>
                <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Display Order</label>
                <input
                  type="number"
                  name="displayOrder"
                  value={formState.displayOrder || 1}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
                />
              </div>
              <div className="flex items-center gap-3 pt-6 pl-2">
                <input
                  type="checkbox"
                  id="isActive"
                  name="isActive"
                  checked={formState.isActive ?? true}
                  onChange={handleCheckboxChange}
                  className="w-5 h-5 border-2 border-ink-black text-secondary focus:ring-0"
                />
                <label htmlFor="isActive" className="font-label-bold text-xs uppercase select-none cursor-pointer">
                  Active Directory Profile
                </label>
              </div>
            </div>
          </div>

          {/* Biographies */}
          <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] space-y-4">
            <h2 className="font-headline-md text-lg uppercase font-extrabold text-ink-black border-b border-ink-black/10 pb-2">
              Biographies & Skills
            </h2>
            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">
                Short Bio (Max 160 chars, displays in directory grid)
              </label>
              <textarea
                name="shortBio"
                value={formState.shortBio || ''}
                onChange={handleChange}
                maxLength={160}
                className="w-full bg-white border-2 border-ink-black p-3 font-body-md text-sm focus:ring-0 focus:border-tertiary min-h-[60px]"
              />
            </div>
            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">
                Full Bio (Long scrapbook story)
              </label>
              <textarea
                name="fullBio"
                value={formState.fullBio || ''}
                onChange={handleChange}
                className="w-full bg-white border-2 border-ink-black p-3 font-body-md text-sm focus:ring-0 focus:border-tertiary min-h-[120px]"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Primary Future Goal</label>
                <input
                  type="text"
                  name="futureGoal"
                  value={formState.futureGoal || ''}
                  onChange={handleChange}
                  className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
                />
              </div>
              <div>
                <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Best Friend Tag (Full Name)</label>
                <input
                  type="text"
                  name="bestFriendTag"
                  value={formState.bestFriendTag || ''}
                  onChange={handleChange}
                  className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">
                  Skills (Comma separated list)
                </label>
                <input
                  type="text"
                  name="skills"
                  value={
                    Array.isArray(formState.skills)
                      ? formState.skills.join(', ')
                      : formState.skills || ''
                  }
                  onChange={handleChange}
                  className="w-full bg-white border-2 border-ink-black p-3 font-mono text-xs focus:ring-0 focus:border-tertiary"
                  placeholder="Python, Genomics, R, Data Analysis"
                />
              </div>
              <div>
                <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">
                  Achievements (Comma separated list)
                </label>
                <input
                  type="text"
                  name="achievements"
                  value={
                    Array.isArray(formState.achievements)
                      ? formState.achievements.join(', ')
                      : formState.achievements || ''
                  }
                  onChange={handleChange}
                  className="w-full bg-white border-2 border-ink-black p-3 font-mono text-xs focus:ring-0 focus:border-tertiary"
                  placeholder="Dean's List, Hackathon Winner, Thesis Excellence"
                />
              </div>
            </div>
          </div>

          {/* Personality Questionnaire */}
          <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] space-y-4">
            <h2 className="font-headline-md text-lg uppercase font-extrabold text-ink-black border-b border-ink-black/10 pb-2">
              Scrapbook Personality Section
            </h2>
            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Favorite Memory from University</label>
              <textarea
                name="favoriteMemory"
                value={formState.favoriteMemory || ''}
                onChange={handleChange}
                className="w-full bg-white border-2 border-ink-black p-3 font-body-md text-sm focus:ring-0 focus:border-tertiary min-h-[80px]"
              />
            </div>
            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Most Embarrassing Moment</label>
              <textarea
                name="mostEmbarrassingMoment"
                value={formState.mostEmbarrassingMoment || ''}
                onChange={handleChange}
                className="w-full bg-white border-2 border-ink-black p-3 font-body-md text-sm focus:ring-0 focus:border-tertiary min-h-[80px]"
              />
            </div>
            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Most Used Phrase / Catchphrase</label>
              <input
                type="text"
                name="mostUsedPhrase"
                value={formState.mostUsedPhrase || ''}
                onChange={handleChange}
                className="w-full bg-white border-2 border-ink-black p-3 font-body-md text-sm focus:ring-0 focus:border-tertiary"
              />
            </div>
            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Advice to Juniors</label>
              <textarea
                name="adviceToJuniors"
                value={formState.adviceToJuniors || ''}
                onChange={handleChange}
                className="w-full bg-white border-2 border-ink-black p-3 font-body-md text-sm focus:ring-0 focus:border-tertiary min-h-[80px]"
              />
            </div>
            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Message to Your Future Self (Seals for 5 years)</label>
              <textarea
                name="messageToFutureSelf"
                value={formState.messageToFutureSelf || ''}
                onChange={handleChange}
                className="w-full bg-white border-2 border-ink-black p-3 font-body-md text-sm focus:ring-0 focus:border-tertiary min-h-[80px]"
              />
            </div>
          </div>
        </div>

        {/* Right Images & Social Columns */}
        <div className="space-y-6">
          {/* Photos Upload Panels */}
          <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] space-y-6">
            <h2 className="font-headline-md text-lg uppercase font-extrabold text-ink-black border-b border-ink-black/10 pb-2">
              Profile Photos
            </h2>

            {/* Profile Photo */}
            <div className="space-y-2">
              <label className="font-label-bold text-xs uppercase block text-ink-black/60">Profile Photo (Scrapbook Main)</label>
              <div className="w-full aspect-[4/5] border-2 border-ink-black bg-surface-container relative overflow-hidden flex items-center justify-center">
                {formState.profilePhoto ? (
                  <img src={formState.profilePhoto} className="w-full h-full object-cover" alt="profile" />
                ) : (
                  <span className="material-symbols-outlined text-4xl text-ink-black/20">person</span>
                )}
                {isUploading.profilePhoto && (
                  <div className="absolute inset-0 bg-white/70 flex items-center justify-center font-label-bold text-xs uppercase animate-pulse">
                    Uploading...
                  </div>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handlePhotoUpload(e, 'profilePhoto')}
                disabled={isUploading.profilePhoto}
                className="w-full text-xs text-ink-black/60 file:mr-4 file:py-2 file:px-4 file:border-2 file:border-ink-black file:bg-surface-variant file:font-label-bold cursor-pointer"
              />
            </div>

            {/* First Year Photo */}
            <div className="space-y-2 pt-4 border-t border-ink-black/10">
              <label className="font-label-bold text-xs uppercase block text-ink-black/60">First Year Photo (2022 slider)</label>
              <div className="w-full aspect-[4/5] border-2 border-ink-black bg-surface-container relative overflow-hidden flex items-center justify-center">
                {formState.firstYearPhoto ? (
                  <img src={formState.firstYearPhoto} className="w-full h-full object-cover" alt="first-year" />
                ) : (
                  <span className="material-symbols-outlined text-4xl text-ink-black/20">person</span>
                )}
                {isUploading.firstYearPhoto && (
                  <div className="absolute inset-0 bg-white/70 flex items-center justify-center font-label-bold text-xs uppercase animate-pulse">
                    Uploading...
                  </div>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handlePhotoUpload(e, 'firstYearPhoto')}
                disabled={isUploading.firstYearPhoto}
                className="w-full text-xs text-ink-black/60 file:mr-4 file:py-2 file:px-4 file:border-2 file:border-ink-black file:bg-surface-variant file:font-label-bold cursor-pointer"
              />
            </div>

            {/* Cover Photo */}
            <div className="space-y-2 pt-4 border-t border-ink-black/10">
              <label className="font-label-bold text-xs uppercase block text-ink-black/60">Background / Cover Photo</label>
              <div className="w-full aspect-[16/9] border-2 border-ink-black bg-surface-container relative overflow-hidden flex items-center justify-center">
                {formState.coverPhoto ? (
                  <img src={formState.coverPhoto} className="w-full h-full object-cover" alt="cover" />
                ) : (
                  <span className="material-symbols-outlined text-4xl text-ink-black/20">image</span>
                )}
                {isUploading.coverPhoto && (
                  <div className="absolute inset-0 bg-white/70 flex items-center justify-center font-label-bold text-xs uppercase animate-pulse">
                    Uploading...
                  </div>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handlePhotoUpload(e, 'coverPhoto')}
                disabled={isUploading.coverPhoto}
                className="w-full text-xs text-ink-black/60 file:mr-4 file:py-2 file:px-4 file:border-2 file:border-ink-black file:bg-surface-variant file:font-label-bold cursor-pointer"
              />
            </div>
          </div>

          {/* Social Links */}
          <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] space-y-4">
            <h2 className="font-headline-md text-lg uppercase font-extrabold text-ink-black border-b border-ink-black/10 pb-2">
              Social Links
            </h2>
            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Email Address</label>
              <input
                type="email"
                name="email"
                value={formState.socialLinks?.email || ''}
                onChange={handleSocialChange}
                className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
              />
            </div>
            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">LinkedIn URL</label>
              <input
                type="url"
                name="linkedin"
                value={formState.socialLinks?.linkedin || ''}
                onChange={handleSocialChange}
                className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
              />
            </div>
            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">GitHub URL</label>
              <input
                type="url"
                name="github"
                value={formState.socialLinks?.github || ''}
                onChange={handleSocialChange}
                className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
              />
            </div>
            <div>
              <label className="font-label-bold text-xs uppercase block mb-1 text-ink-black/60">Instagram URL</label>
              <input
                type="url"
                name="instagram"
                value={formState.socialLinks?.instagram || ''}
                onChange={handleSocialChange}
                className="w-full bg-white border-2 border-ink-black p-3 font-label-bold text-sm focus:ring-0 focus:border-tertiary"
              />
            </div>
          </div>

          {/* Form Trigger Buttons */}
          <button
            type="submit"
            disabled={isSaving}
            className="w-full bg-[#DCFF5C] hover:bg-slime-lime border-4 border-ink-black py-4 font-headline-md text-lg uppercase shadow-[4px_4px_0px_#1A1712] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isSaving ? 'Saving Changes...' : 'Save Profile Details'}
            <span className="material-symbols-outlined font-extrabold">save</span>
          </button>
        </div>
      </form>
    </div>
  )
}
