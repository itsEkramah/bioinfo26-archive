import { z } from 'zod'

export const allowedFolders = [
  'students/profile',
  'students/covers',
  'memories/2022',
  'memories/2023',
  'memories/2024',
  'memories/2025',
  'memories/2026',
  'gallery/group',
  'gallery/trips',
  'gallery/labs',
  'gallery/classroom',
  'gallery/events',
  'gallery/graduation',
  'guestbook',
  'timecapsules/voice',
  'timecapsules/attachments',
  'timeline',
] as const

export const uploadInputSchema = z.object({
  folder: z.enum(allowedFolders, {
    message: 'Invalid target upload folder',
  }),
  fileName: z.string().min(1).max(200).regex(/^[a-zA-Z0-9_-]+$/, {
    message: 'Filename must contain only alphanumeric characters, dashes, or underscores',
  }),
})

export const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'] as const
export const maxAdminSize = 10 * 1024 * 1024 // 10MB
export const maxPublicSize = 5 * 1024 * 1024 // 5MB

export function validateUploadFile(file: File, isAdmin: boolean = true) {
  const mimeType = file.type
  const size = file.size
  
  if (!allowedMimeTypes.includes(mimeType as any)) {
    throw new Error('Only JPG, PNG, and WebP images are allowed')
  }
  
  const limit = isAdmin ? maxAdminSize : maxPublicSize
  if (size > limit) {
    throw new Error(`File size must be under ${isAdmin ? '10MB' : '5MB'}`)
  }
  
  return true
}
export type UploadInput = z.infer<typeof uploadInputSchema>
