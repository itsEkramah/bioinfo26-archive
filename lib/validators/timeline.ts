import { z } from 'zod'

export const timelineEventCreateSchema = z.object({
  year: z.number().int().min(2022).max(2026),
  month: z.number().int().min(1).max(12).optional().nullable(),
  title: z.string().min(3, 'Title must be at least 3 characters').max(150),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  coverImage: z.string().url('Invalid cover image URL').optional().nullable(),
  eventDate: z.string().datetime().optional().nullable(),
  isPublished: z.boolean().default(true),
  displayOrder: z.number().int().optional().nullable(),
})

export const timelineEventUpdateSchema = z.object({
  year: z.number().int().min(2022).max(2026).optional(),
  month: z.number().int().min(1).max(12).optional().nullable(),
  title: z.string().min(3, 'Title must be at least 3 characters').max(150).optional(),
  description: z.string().min(10, 'Description must be at least 10 characters').optional(),
  coverImage: z.string().url('Invalid cover image URL').optional().nullable(),
  eventDate: z.string().datetime().optional().nullable(),
  isPublished: z.boolean().optional(),
  displayOrder: z.number().int().optional().nullable(),
})

export type TimelineEventCreateInput = z.infer<typeof timelineEventCreateSchema>
export type TimelineEventUpdateInput = z.infer<typeof timelineEventUpdateSchema>
