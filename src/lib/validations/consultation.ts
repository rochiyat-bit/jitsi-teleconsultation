import { z } from 'zod';

export const updateConsultationSchema = z.object({
  diagnosis: z.string().max(2000).optional(),
  prescription: z.string().max(5000).optional(),
  consultationNotes: z.string().min(1, 'Consultation notes are required').max(5000),
  patientSymptoms: z.string().max(2000).optional(),
  followUpRequired: z.boolean(),
  followUpDate: z.string().datetime().optional(),
}).refine((data) => {
  if (data.followUpRequired && !data.followUpDate) {
    return false;
  }
  return true;
}, {
  message: 'Follow-up date is required when follow-up is needed',
  path: ['followUpDate'],
});

export const startConsultationSchema = z.object({
  appointmentId: z.string().uuid(),
});

export const endConsultationSchema = z.object({
  consultationId: z.string().uuid(),
  diagnosis: z.string().optional(),
  prescription: z.string().optional(),
  consultationNotes: z.string().min(1, 'Consultation notes are required'),
});

export type UpdateConsultationFormData = z.infer<typeof updateConsultationSchema>;
export type StartConsultationFormData = z.infer<typeof startConsultationSchema>;
export type EndConsultationFormData = z.infer<typeof endConsultationSchema>;
