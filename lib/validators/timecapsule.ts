import { z } from 'zod'

export const timeCapsuleCreateSchema = z.object({
  studentId: z.string().cuid('Invalid student ID'),
  title: z.string().max(200, 'Title cannot exceed 200 characters').optional().nullable(),
  message: z.string().max(5000, 'Message cannot exceed 5000 characters').optional().nullable(),
  futureGoal: z.string().max(500, 'Future goal cannot exceed 500 characters').optional().nullable(),
  isPublic: z.preprocess((val) => val === 'true' || val === true, z.boolean().default(false)),
}).refine((data) => {
  const hasMessage = data.message && data.message.trim().length >= 10
  const hasGoal = data.futureGoal && data.futureGoal.trim().length >= 3
  return hasMessage || hasGoal
}, {
  message: 'Please write either a capsule message (min 10 characters) or a future goal (min 3 characters) to seal your capsule.',
  path: ['message']
})

export type TimeCapsuleCreateInput = z.infer<typeof timeCapsuleCreateSchema>
