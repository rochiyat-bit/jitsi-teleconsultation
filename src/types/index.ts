// User Types
export type UserRole = 'patient' | 'doctor' | 'admin';

export interface User {
  id: string;
  email: string;
  password: string;
  fullName: string;
  phoneNumber: string;
  role: UserRole;
  profileImage?: string;
  isActive: boolean;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile extends Omit<User, 'password'> {
  doctorProfile?: DoctorProfile;
  patientProfile?: PatientProfile;
}

// Doctor Profile Types
export interface AvailableHours {
  [key: string]: Array<{ start: string; end: string }>;
}

export interface DoctorProfile {
  id: string;
  userId: string;
  specialization: string;
  licenseNumber: string;
  yearsOfExperience: number;
  education: string;
  consultationFee: number;
  availableHours: AvailableHours;
  rating: number;
  totalConsultations: number;
  bio?: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Patient Profile Types
export type Gender = 'male' | 'female' | 'other';

export interface PatientProfile {
  id: string;
  userId: string;
  dateOfBirth: Date;
  gender: Gender;
  bloodType?: string;
  allergies?: string;
  medicalHistory?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Appointment Types
export type AppointmentStatus =
  | 'scheduled'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'no_show';

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  scheduledAt: Date;
  duration: number;
  status: AppointmentStatus;
  reason: string;
  notes?: string;
  reminderSent: boolean;
  cancelledBy?: string;
  cancellationReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AppointmentWithDetails extends Appointment {
  patient?: UserProfile;
  doctor?: UserProfile;
  consultation?: Consultation;
}

// Consultation Types
export interface Consultation {
  id: string;
  appointmentId: string;
  roomName: string;
  startedAt?: Date;
  endedAt?: Date;
  duration?: number;
  recordingUrl?: string;
  diagnosis?: string;
  prescription?: string;
  followUpRequired: boolean;
  followUpDate?: Date;
  consultationNotes: string;
  patientSymptoms?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ConsultationWithDetails extends Consultation {
  appointment?: AppointmentWithDetails;
}

// Consultation Log Types
export type ConsultationEventType =
  | 'joined'
  | 'left'
  | 'muted'
  | 'unmuted'
  | 'screen_share_started'
  | 'screen_share_stopped'
  | 'chat_message';

export interface ConsultationLog {
  id: string;
  consultationId: string;
  eventType: ConsultationEventType;
  userId: string;
  eventData?: Record<string, unknown>;
  timestamp: Date;
}

// Billing Types
export type BillingStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface Billing {
  id: string;
  consultationId: string;
  patientId: string;
  doctorId: string;
  amount: number;
  currency: string;
  status: BillingStatus;
  paymentMethod?: string;
  transactionId?: string;
  stripePaymentIntentId?: string;
  paidAt?: Date;
  invoiceNumber: string;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface BillingWithDetails extends Billing {
  consultation?: ConsultationWithDetails;
  patient?: UserProfile;
  doctor?: UserProfile;
}

// Payment Transaction Types
export type PaymentStatus = 'pending' | 'success' | 'failed';

export interface PaymentTransaction {
  id: string;
  billingId: string;
  amount: number;
  status: PaymentStatus;
  paymentGateway: string;
  gatewayTransactionId?: string;
  gatewayResponse?: Record<string, unknown>;
  attemptCount: number;
  lastAttemptAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Notification Types
export type NotificationType =
  | 'appointment_reminder'
  | 'appointment_confirmed'
  | 'consultation_started'
  | 'payment_received'
  | 'prescription_ready';

export type NotificationChannel = 'in_app' | 'email' | 'sms';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  relatedEntityType?: string;
  relatedEntityId?: string;
  sentVia: NotificationChannel;
  createdAt: Date;
}

// Audit Log Types
export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  entityType: string;
  entityId: string;
  changes?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  timestamp: Date;
}

// API Response Types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

// Form Types
export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  phoneNumber: string;
  role: UserRole;
}

export interface CreateAppointmentFormData {
  doctorId: string;
  scheduledAt: Date;
  duration: number;
  reason: string;
  notes?: string;
}

export interface UpdateConsultationFormData {
  diagnosis?: string;
  prescription?: string;
  consultationNotes: string;
  patientSymptoms?: string;
  followUpRequired: boolean;
  followUpDate?: Date;
}

// Dashboard Stats Types
export interface DashboardStats {
  totalAppointments: number;
  upcomingAppointments: number;
  completedConsultations: number;
  totalRevenue?: number;
  pendingPayments?: number;
}

export interface DoctorStats extends DashboardStats {
  todayAppointments: number;
  averageRating: number;
  totalPatients: number;
}

export interface PatientStats {
  totalAppointments: number;
  upcomingAppointments: number;
  completedConsultations: number;
  pendingPayments: number;
}
