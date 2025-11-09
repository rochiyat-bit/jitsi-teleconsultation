import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';
import type { Appointment as AppointmentType } from '@/types';

interface AppointmentCreationAttributes extends Optional<AppointmentType, 'id' | 'createdAt' | 'updatedAt' | 'notes' | 'reminderSent' | 'cancelledBy' | 'cancellationReason'> {}

class Appointment extends Model<AppointmentType, AppointmentCreationAttributes> implements AppointmentType {
  declare id: string;
  declare patientId: string;
  declare doctorId: string;
  declare scheduledAt: Date;
  declare duration: number;
  declare status: 'scheduled' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'no_show';
  declare reason: string;
  declare notes?: string;
  declare reminderSent: boolean;
  declare cancelledBy?: string;
  declare cancellationReason?: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

Appointment.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    patientId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    doctorId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    scheduledAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 30,
      validate: {
        min: 15,
        max: 120,
      },
    },
    status: {
      type: DataTypes.ENUM('scheduled', 'confirmed', 'in_progress', 'completed', 'cancelled', 'no_show'),
      allowNull: false,
      defaultValue: 'scheduled',
    },
    reason: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    reminderSent: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    cancelledBy: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    cancellationReason: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'appointments',
    timestamps: true,
    indexes: [
      {
        fields: ['patientId'],
      },
      {
        fields: ['doctorId'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['scheduledAt'],
      },
      {
        fields: ['doctorId', 'scheduledAt'],
      },
    ],
  }
);

export default Appointment;
