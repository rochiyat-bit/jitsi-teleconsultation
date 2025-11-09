import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';
import type { DoctorProfile as DoctorProfileType, AvailableHours } from '@/types';

interface DoctorProfileCreationAttributes extends Optional<DoctorProfileType, 'id' | 'createdAt' | 'updatedAt' | 'bio' | 'rating' | 'totalConsultations' | 'isVerified'> {}

class DoctorProfile extends Model<DoctorProfileType, DoctorProfileCreationAttributes> implements DoctorProfileType {
  declare id: string;
  declare userId: string;
  declare specialization: string;
  declare licenseNumber: string;
  declare yearsOfExperience: number;
  declare education: string;
  declare consultationFee: number;
  declare availableHours: AvailableHours;
  declare rating: number;
  declare totalConsultations: number;
  declare bio?: string;
  declare isVerified: boolean;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

DoctorProfile.init(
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
    specialization: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    licenseNumber: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    yearsOfExperience: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    education: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    consultationFee: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    availableHours: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {},
    },
    rating: {
      type: DataTypes.DECIMAL(3, 2),
      defaultValue: 0,
      validate: {
        min: 0,
        max: 5,
      },
    },
    totalConsultations: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    bio: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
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
    tableName: 'doctor_profiles',
    timestamps: true,
    indexes: [
      {
        fields: ['userId'],
      },
      {
        fields: ['specialization'],
      },
      {
        fields: ['isVerified'],
      },
      {
        fields: ['rating'],
      },
    ],
  }
);

export default DoctorProfile;
