import { z } from 'zod'

export const memoryCategoryEnum = z.enum(['labs', 'trips', 'events', 'graduation', 'group', 'general'])

export const memoryCreateSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  year: z.number().int().min(2022).max(2026),
  category: memoryCategoryEnum.optional(),
  coverImage: z.string().url('Invalid cover image URL').optional().nullable(),
  images: z.array(z.string().url('Invalid image URL')).optional(),
  tags: z.array(z.string()).optional(),
  studentIds: z.array(z.string().cuid('Invalid student ID')).optional(),
  eventDate: z.string().datetime().optional().nullable(),
})

export const memoryUpdateSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100).optional(),
  description: z.string().min(10, 'Description must be at least 10 characters').optional(),
  year: z.number().int().min(2022).max(2026).optional(),
  category: memoryCategoryEnum.optional(),
  coverImage: z.string().url('Invalid cover image URL').optional().nullable(),
  images: z.array(z.string().url('Invalid image URL')).optional(),
  tags: z.array(z.string()).optional(),
  studentIds: z.array(z.string().cuid('Invalid student ID')).optional(),
  eventDate: z.string().datetime().optional().nullable(),
  status: z.enum(['DRAFT', 'PENDING', 'APPROVED', 'REJECTED']).optional(),
})

export type MemoryCreateInput = z.infer<typeof memoryCreateSchema>
export type MemoryUpdateInput = z.infer<typeof memoryUpdateSchema>
