import { z } from 'zod';

export const createAppointmentSchema = z.object({
  doctorId: z.string().uuid('Invalid doctor ID'),
  scheduledAt: z.string().datetime('Invalid date/time format'),
  duration: z.number().min(15, 'Duration must be at least 15 minutes').max(120, 'Duration cannot exceed 120 minutes'),
  reason: z.string().min(10, 'Reason must be at least 10 characters').max(500, 'Reason cannot exceed 500 characters'),
  notes: z.string().max(1000, 'Notes cannot exceed 1000 characters').optional(),
});

export const updateAppointmentSchema = z.object({
  scheduledAt: z.string().datetime('Invalid date/time format').optional(),
  duration: z.number().min(15).max(120).optional(),
  status: z.enum(['scheduled', 'confirmed', 'in_progress', 'completed', 'cancelled', 'no_show']).optional(),
  notes: z.string().max(1000).optional(),
});

export const cancelAppointmentSchema = z.object({
  cancellationReason: z.string().min(10, 'Please provide a reason for cancellation').max(500),
});

export const rescheduleAppointmentSchema = z.object({
  scheduledAt: z.string().datetime('Invalid date/time format'),
  reason: z.string().max(500).optional(),
});

export type CreateAppointmentFormData = z.infer<typeof createAppointmentSchema>;
export type UpdateAppointmentFormData = z.infer<typeof updateAppointmentSchema>;
export type CancelAppointmentFormData = z.infer<typeof cancelAppointmentSchema>;
export type RescheduleAppointmentFormData = z.infer<typeof rescheduleAppointmentSchema>;
