import { z } from 'zod';

export const updateUserProfileSchema = z.object({
  fullName: z.string().min(2).max(255).optional(),
  phoneNumber: z.string().min(10).max(20).optional(),
  profileImage: z.string().url().optional(),
});

export const createDoctorProfileSchema = z.object({
  specialization: z.string().min(2).max(255),
  licenseNumber: z.string().min(5).max(100),
  yearsOfExperience: z.number().min(0).max(100),
  education: z.string().min(10),
  consultationFee: z.number().min(0),
  bio: z.string().max(2000).optional(),
  availableHours: z.record(z.array(z.object({
    start: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
    end: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
  }))),
});

export const updateDoctorProfileSchema = createDoctorProfileSchema.partial();

export const createPatientProfileSchema = z.object({
  dateOfBirth: z.string().datetime(),
  gender: z.enum(['male', 'female', 'other']),
  bloodType: z.string().max(10).optional(),
  allergies: z.string().max(2000).optional(),
  medicalHistory: z.string().max(5000).optional(),
  emergencyContactName: z.string().max(255).optional(),
  emergencyContactPhone: z.string().max(20).optional(),
});

export const updatePatientProfileSchema = createPatientProfileSchema.partial();

export const updateDoctorAvailabilitySchema = z.object({
  availableHours: z.record(z.array(z.object({
    start: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
    end: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
  }))),
});

export type UpdateUserProfileFormData = z.infer<typeof updateUserProfileSchema>;
export type CreateDoctorProfileFormData = z.infer<typeof createDoctorProfileSchema>;
export type UpdateDoctorProfileFormData = z.infer<typeof updateDoctorProfileSchema>;
export type CreatePatientProfileFormData = z.infer<typeof createPatientProfileSchema>;
export type UpdatePatientProfileFormData = z.infer<typeof updatePatientProfileSchema>;
export type UpdateDoctorAvailabilityFormData = z.infer<typeof updateDoctorAvailabilitySchema>;
