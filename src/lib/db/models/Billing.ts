import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';
import type { Billing as BillingType } from '@/types';

interface BillingCreationAttributes extends Optional<BillingType, 'id' | 'createdAt' | 'updatedAt' | 'paymentMethod' | 'transactionId' | 'stripePaymentIntentId' | 'paidAt'> {}

class Billing extends Model<BillingType, BillingCreationAttributes> implements BillingType {
  declare id: string;
  declare consultationId: string;
  declare patientId: string;
  declare doctorId: string;
  declare amount: number;
  declare currency: string;
  declare status: 'pending' | 'paid' | 'failed' | 'refunded';
  declare paymentMethod?: string;
  declare transactionId?: string;
  declare stripePaymentIntentId?: string;
  declare paidAt?: Date;
  declare invoiceNumber: string;
  declare taxAmount: number;
  declare discountAmount: number;
  declare totalAmount: number;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

Billing.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    consultationId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
      references: {
        model: 'consultations',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    patientId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    doctorId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    currency: {
      type: DataTypes.STRING(3),
      allowNull: false,
      defaultValue: 'USD',
    },
    status: {
      type: DataTypes.ENUM('pending', 'paid', 'failed', 'refunded'),
      allowNull: false,
      defaultValue: 'pending',
    },
    paymentMethod: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    transactionId: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    stripePaymentIntentId: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    paidAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    invoiceNumber: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    taxAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },
    discountAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },
    totalAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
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
    tableName: 'billings',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['consultationId'],
      },
      {
        unique: true,
        fields: ['invoiceNumber'],
      },
      {
        fields: ['patientId'],
      },
      {
        fields: ['doctorId'],
      },
      {
        fields: ['status'],
      },
    ],
  }
);

export default Billing;
