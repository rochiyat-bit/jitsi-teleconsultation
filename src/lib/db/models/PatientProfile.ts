import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';
import type { PatientProfile as PatientProfileType } from '@/types';

interface PatientProfileCreationAttributes extends Optional<PatientProfileType, 'id' | 'createdAt' | 'updatedAt' | 'bloodType' | 'allergies' | 'medicalHistory' | 'emergencyContactName' | 'emergencyContactPhone'> {}

class PatientProfile extends Model<PatientProfileType, PatientProfileCreationAttributes> implements PatientProfileType {
  declare id: string;
  declare userId: string;
  declare dateOfBirth: Date;
  declare gender: 'male' | 'female' | 'other';
  declare bloodType?: string;
  declare allergies?: string;
  declare medicalHistory?: string;
  declare emergencyContactName?: string;
  declare emergencyContactPhone?: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

PatientProfile.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    dateOfBirth: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    gender: {
      type: DataTypes.ENUM('male', 'female', 'other'),
      allowNull: false,
    },
    bloodType: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    allergies: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    medicalHistory: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    emergencyContactName: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    emergencyContactPhone: {
      type: DataTypes.STRING(20),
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
    tableName: 'patient_profiles',
    timestamps: true,
    indexes: [
      {
        fields: ['userId'],
      },
    ],
  }
);

export default PatientProfile;
