import { z } from 'zod'

export const galleryCategoryEnum = z.enum(['group', 'trips', 'labs', 'classroom', 'events', 'graduation'])

export const galleryItemCreateSchema = z.object({
  imageUrl: z.string().url('Invalid image URL'),
  caption: z.string().max(300, 'Caption is too long').optional().nullable(),
  year: z.number().int().min(2022).max(2026).optional().nullable(),
  category: galleryCategoryEnum.optional().nullable(),
  memoryId: z.string().cuid('Invalid memory ID').optional().nullable(),
})

export const galleryItemUpdateSchema = z.object({
  caption: z.string().max(300, 'Caption is too long').optional().nullable(),
  year: z.number().int().min(2022).max(2026).optional().nullable(),
  category: galleryCategoryEnum.optional().nullable(),
  memoryId: z.string().cuid('Invalid memory ID').optional().nullable(),
  status: z.enum(['DRAFT', 'PENDING', 'APPROVED', 'REJECTED']).optional(),
})

export type GalleryItemCreateInput = z.infer<typeof galleryItemCreateSchema>
export type GalleryItemUpdateInput = z.infer<typeof galleryItemUpdateSchema>
