'use client'

export const dynamic = 'force-dynamic'

import React, { useState } from 'react'
import Link from 'next/link'
import useSWR from 'swr'

interface Student {
  id: string
  fullName: string
  registrationNumber: string
  slug: string
  profilePhoto: string | null
  shortBio: string | null
  displayOrder: number
  isActive: boolean
}

interface ApiResponse {
  success: boolean
  data: Student[]
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function AdminStudentsPage() {
  const { data: response, error, isLoading } = useSWR<ApiResponse>('/api/admin/students', fetcher)
  const [searchTerm, setSearchTerm] = useState('')

  const students = response?.success ? response.data : []

  // Filter students based on search term (name or Reg No)
  const filteredStudents = students.filter(
    (student) =>
      student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="flex-grow flex flex-col gap-6 select-none">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-headline-lg text-3xl md:text-4xl uppercase font-extrabold tracking-tight text-ink-black">
            Students Directory
          </h1>
          <p className="font-accent-caption text-sm text-ink-black/60 uppercase tracking-widest mt-1">
            Manage student profile bio contents and images
          </p>
        </div>
      </div>

      {/* Search and Action Bar */}
      <div className="w-full">
        <input
          type="text"
          placeholder="Search by student name or registration number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white border-4 border-ink-black p-4 font-label-bold text-sm focus:ring-0 focus:border-tertiary shadow-[4px_4px_0px_#1A1712] outline-none placeholder:text-ink-black/30"
        />
      </div>

      {isLoading && (
        <div className="bg-white border-4 border-ink-black p-6 shadow-[4px_4px_0px_#1A1712] animate-pulse space-y-4">
          <div className="h-6 bg-surface-variant/40 w-1/4"></div>
          <div className="space-y-2">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="h-10 bg-surface-variant/20 w-full"></div>
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="border-4 border-ink-black bg-error-container text-on-error-container p-6 shadow-[4px_4px_0px_#1A1712] font-body-md font-bold text-center">
          Failed to fetch student directory. Please check your admin privileges and try again.
        </div>
      )}

      {/* Table grid */}
      {!isLoading && !error && (
        <div className="border-4 border-ink-black bg-white shadow-[6px_6px_0px_#1A1712] overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm min-w-[700px]">
            <thead>
              <tr className="border-b-4 border-ink-black bg-[#DCFF5C] font-label-bold text-xs uppercase text-ink-black select-none">
                <th className="p-4 border-r-2 border-ink-black w-20">Photo</th>
                <th className="p-4 border-r-2 border-ink-black">Full Name</th>
                <th className="p-4 border-r-2 border-ink-black w-36">Reg Number</th>
                <th className="p-4 border-r-2 border-ink-black w-32 text-center">Bio Filled?</th>
                <th className="p-4 border-r-2 border-ink-black w-32 text-center">Photo?</th>
                <th className="p-4 w-28 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-ink-black font-body-md">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => {
                  const bioFilled = student.shortBio && student.shortBio.trim().length > 0
                  const photoUploaded = student.profilePhoto && student.profilePhoto.trim().length > 0

                  return (
                    <tr key={student.id} className="hover:bg-surface-container-low transition-colors">
                      <td className="p-4 border-r-2 border-ink-black text-center">
                        <div className="w-12 h-12 rounded-full border-2 border-ink-black bg-surface-container overflow-hidden mx-auto">
                          {student.profilePhoto ? (
                            <img
                              src={student.profilePhoto}
                              alt={student.fullName}
                              className="w-full h-full object-cover animate-in fade-in duration-200"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-ink-black/25">
                              <span className="material-symbols-outlined text-xl">person</span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="p-4 border-r-2 border-ink-black font-bold text-ink-black">
                        {student.fullName}
                        {!student.isActive && (
                          <span className="ml-2 bg-[#ffdad2] text-tertiary text-[9px] px-1.5 py-0.5 border border-ink-black font-label-bold select-none">
                            DEACTIVATED
                          </span>
                        )}
                      </td>
                      <td className="p-4 border-r-2 border-ink-black font-mono font-bold tracking-tight">
                        {student.registrationNumber}
                      </td>
                      <td className="p-4 border-r-2 border-ink-black text-center font-label-bold">
                        {bioFilled ? (
                          <span className="bg-[#b5f0ce] text-[#175038] border border-ink-black px-2.5 py-0.5 text-xs select-none">
                            YES
                          </span>
                        ) : (
                          <span className="bg-[#ffdad2] text-tertiary border border-ink-black px-2.5 py-0.5 text-xs select-none">
                            NO
                          </span>
                        )}
                      </td>
                      <td className="p-4 border-r-2 border-ink-black text-center font-label-bold">
                        {photoUploaded ? (
                          <span className="bg-[#b5f0ce] text-[#175038] border border-ink-black px-2.5 py-0.5 text-xs select-none">
                            YES
                          </span>
                        ) : (
                          <span className="bg-[#ffdad2] text-tertiary border border-ink-black px-2.5 py-0.5 text-xs select-none">
                            NO
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        <Link
                          href={`/admin/students/${student.id}`}
                          className="bg-[#E6DEFF] hover:bg-primary-container text-ink-black border-2 border-ink-black px-3.5 py-1.5 font-label-bold text-xs uppercase shadow-[2px_2px_0px_#1A1712] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_#1A1712] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all inline-block select-none"
                        >
                          Edit
                        </Link>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-ink-black/40 font-body-md text-lg">
                    No classmates profile matches search parameters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
