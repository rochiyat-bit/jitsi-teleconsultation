import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';
import type { Consultation as ConsultationType } from '@/types';

interface ConsultationCreationAttributes extends Optional<ConsultationType, 'id' | 'createdAt' | 'updatedAt' | 'startedAt' | 'endedAt' | 'duration' | 'recordingUrl' | 'diagnosis' | 'prescription' | 'followUpDate' | 'patientSymptoms'> {}

class Consultation extends Model<ConsultationType, ConsultationCreationAttributes> implements ConsultationType {
  declare id: string;
  declare appointmentId: string;
  declare roomName: string;
  declare startedAt?: Date;
  declare endedAt?: Date;
  declare duration?: number;
  declare recordingUrl?: string;
  declare diagnosis?: string;
  declare prescription?: string;
  declare followUpRequired: boolean;
  declare followUpDate?: Date;
  declare consultationNotes: string;
  declare patientSymptoms?: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

Consultation.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    appointmentId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
      references: {
        model: 'appointments',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    roomName: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    startedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    endedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Actual duration in minutes',
    },
    recordingUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    diagnosis: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    prescription: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    followUpRequired: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    followUpDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    consultationNotes: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: '',
    },
    patientSymptoms: {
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
    tableName: 'consultations',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['appointmentId'],
      },
      {
        unique: true,
        fields: ['roomName'],
      },
    ],
  }
);

export default Consultation;
