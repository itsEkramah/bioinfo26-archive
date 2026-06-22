import { z } from 'zod'

export const studentCreateSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100),
  registrationNumber: z.string().regex(/^BINF22-\d{3}$|^\d{10}$/, 'Registration number must match format BINF22-XXX or be a 10-digit number'),
  slug: z.string().min(2).max(100).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric and dashes only').optional(),
  displayOrder: z.number().int().positive().optional(),
})

export const studentUpdateSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100).optional(),
  profilePhoto: z.string().url('Invalid profile photo URL').nullable().optional(),
  firstYearPhoto: z.string().url('Invalid first year photo URL').nullable().optional(),
  coverPhoto: z.string().url('Invalid cover photo URL').nullable().optional(),
  shortBio: z.string().max(160, 'Short bio cannot exceed 160 characters').nullable().optional(),
  fullBio: z.string().nullable().optional(),
  favoriteMemory: z.string().nullable().optional(),
  mostEmbarrassingMoment: z.string().nullable().optional(),
  mostUsedPhrase: z.string().nullable().optional(),
  adviceToJuniors: z.string().nullable().optional(),
  messageToFutureSelf: z.string().nullable().optional(),
  bestFriendTag: z.string().nullable().optional(),
  futureGoal: z.string().nullable().optional(),
  skills: z.array(z.string()).optional(),
  socialLinks: z.object({
    linkedin: z.string().url('Invalid LinkedIn URL').or(z.literal('')).optional(),
    github: z.string().url('Invalid GitHub URL').or(z.literal('')).optional(),
    email: z.string().email('Invalid email address').or(z.literal('')).optional(),
    instagram: z.string().url('Invalid Instagram URL').or(z.literal('')).optional(),
  }).nullable().optional(),
  achievements: z.array(z.string()).optional(),
  isActive: z.boolean().optional(),
  displayOrder: z.number().int().positive().optional(),
})

export type StudentCreateInput = z.infer<typeof studentCreateSchema>
export type StudentUpdateInput = z.infer<typeof studentUpdateSchema>
