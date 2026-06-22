import { z } from 'zod'

export const guestbookRoleEnum = z.enum(['TEACHER', 'FACULTY', 'JUNIOR', 'ALUMNI', 'GUEST'])

export const guestbookCreateSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name cannot exceed 100 characters'),
  role: guestbookRoleEnum,
  institution: z.string().max(200, 'Institution name is too long').optional().nullable(),
  message: z.string().min(20, 'Message must be at least 20 characters').max(1000, 'Message cannot exceed 1000 characters'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')).nullable(),
  photoUrl: z.string().url('Invalid photo URL').optional().nullable(),
  signatureUrl: z.string().url('Invalid signature URL').optional().nullable(),
  noteColor: z.string().optional().nullable(),
})

export const guestbookUpdateSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name cannot exceed 100 characters').optional(),
  role: guestbookRoleEnum.optional(),
  institution: z.string().max(200, 'Institution name is too long').optional().nullable(),
  message: z.string().min(20, 'Message must be at least 20 characters').max(1000, 'Message cannot exceed 1000 characters').optional(),
  email: z.string().email('Invalid email address').optional().or(z.literal('')).nullable(),
  photoUrl: z.string().url('Invalid photo URL').optional().nullable(),
  signatureUrl: z.string().url('Invalid signature URL').optional().nullable(),
  status: z.enum(['DRAFT', 'PENDING', 'APPROVED', 'REJECTED']).optional(),
  rejectedReason: z.string().optional().nullable(),
  noteColor: z.string().optional().nullable(),
})

export type GuestbookCreateInput = z.infer<typeof guestbookCreateSchema>
export type GuestbookUpdateInput = z.infer<typeof guestbookUpdateSchema>
