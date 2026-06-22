import { z } from 'zod'

export const thoughtCreateSchema = z.object({
  message: z.string().min(10, 'Message must be at least 10 characters').max(500, 'Message cannot exceed 500 characters'),
  senderNamePublic: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name cannot exceed 100 characters').optional().nullable(),
  isAnonymousToPublic: z.boolean().default(true),
  noteColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Must be a valid hex color code'),
  receiverId: z.string().cuid('Invalid student ID').optional().nullable(),
  senderId: z.string().cuid('Invalid student ID').optional().nullable(),
}).refine((data) => {
  if (!data.isAnonymousToPublic) {
    return !!data.senderNamePublic && data.senderNamePublic.trim().length >= 2
  }
  return true
}, {
  message: 'Name is required when not anonymous',
  path: ['senderNamePublic'],
})

export const thoughtUpdateSchema = z.object({
  message: z.string().min(10, 'Message must be at least 10 characters').max(500, 'Message cannot exceed 500 characters').optional(),
  senderNamePublic: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name cannot exceed 100 characters').optional().nullable(),
  isAnonymousToPublic: z.boolean().optional(),
  noteColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Must be a valid hex color code').optional(),
  receiverId: z.string().cuid('Invalid student ID').optional().nullable(),
  senderId: z.string().cuid('Invalid student ID').optional().nullable(),
  status: z.enum(['DRAFT', 'PENDING', 'APPROVED', 'REJECTED']).optional(),
  rejectedReason: z.string().optional().nullable(),
})

export type ThoughtCreateInput = z.infer<typeof thoughtCreateSchema>
export type ThoughtUpdateInput = z.infer<typeof thoughtUpdateSchema>
