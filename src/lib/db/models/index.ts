import { sequelize } from '../config';
import User from './User';
import DoctorProfile from './DoctorProfile';
import PatientProfile from './PatientProfile';
import Appointment from './Appointment';
import Consultation from './Consultation';
import ConsultationLog from './ConsultationLog';
import Billing from './Billing';
import PaymentTransaction from './PaymentTransaction';
import Notification from './Notification';
import AuditLog from './AuditLog';

/**
 * Define model associations
 */

// User associations
User.hasOne(DoctorProfile, {
  foreignKey: 'userId',
  as: 'doctorProfile',
  onDelete: 'CASCADE',
});

User.hasOne(PatientProfile, {
  foreignKey: 'userId',
  as: 'patientProfile',
  onDelete: 'CASCADE',
});

User.hasMany(Appointment, {
  foreignKey: 'patientId',
  as: 'patientAppointments',
  onDelete: 'CASCADE',
});

User.hasMany(Appointment, {
  foreignKey: 'doctorId',
  as: 'doctorAppointments',
  onDelete: 'CASCADE',
});

User.hasMany(Notification, {
  foreignKey: 'userId',
  as: 'notifications',
  onDelete: 'CASCADE',
});

User.hasMany(AuditLog, {
  foreignKey: 'userId',
  as: 'auditLogs',
});

// DoctorProfile associations
DoctorProfile.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

// PatientProfile associations
PatientProfile.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

// Appointment associations
Appointment.belongsTo(User, {
  foreignKey: 'patientId',
  as: 'patient',
});

Appointment.belongsTo(User, {
  foreignKey: 'doctorId',
  as: 'doctor',
});

Appointment.hasOne(Consultation, {
  foreignKey: 'appointmentId',
  as: 'consultation',
  onDelete: 'CASCADE',
});

// Consultation associations
Consultation.belongsTo(Appointment, {
  foreignKey: 'appointmentId',
  as: 'appointment',
});

Consultation.hasMany(ConsultationLog, {
  foreignKey: 'consultationId',
  as: 'logs',
  onDelete: 'CASCADE',
});

Consultation.hasOne(Billing, {
  foreignKey: 'consultationId',
  as: 'billing',
  onDelete: 'CASCADE',
});

// ConsultationLog associations
ConsultationLog.belongsTo(Consultation, {
  foreignKey: 'consultationId',
  as: 'consultation',
});

ConsultationLog.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

// Billing associations
Billing.belongsTo(Consultation, {
  foreignKey: 'consultationId',
  as: 'consultation',
});

Billing.belongsTo(User, {
  foreignKey: 'patientId',
  as: 'patient',
});

Billing.belongsTo(User, {
  foreignKey: 'doctorId',
  as: 'doctor',
});

Billing.hasMany(PaymentTransaction, {
  foreignKey: 'billingId',
  as: 'transactions',
  onDelete: 'CASCADE',
});

// PaymentTransaction associations
PaymentTransaction.belongsTo(Billing, {
  foreignKey: 'billingId',
  as: 'billing',
});

// Notification associations
Notification.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

// AuditLog associations
AuditLog.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

/**
 * Export all models and sequelize instance
 */
export {
  sequelize,
  User,
  DoctorProfile,
  PatientProfile,
  Appointment,
  Consultation,
  ConsultationLog,
  Billing,
  PaymentTransaction,
  Notification,
  AuditLog,
};

/**
 * Database initialization function
 */
export async function initializeDatabase() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');

    // Sync all models
    // WARNING: In production, use migrations instead of sync
    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync({ alter: true });
      console.log('✅ All models synchronized successfully.');
    }

    return true;
  } catch (error) {
    console.error('❌ Unable to initialize database:', error);
    return false;
  }
}

export default {
  sequelize,
  User,
  DoctorProfile,
  PatientProfile,
  Appointment,
  Consultation,
  ConsultationLog,
  Billing,
  PaymentTransaction,
  Notification,
  AuditLog,
  initializeDatabase,
};
