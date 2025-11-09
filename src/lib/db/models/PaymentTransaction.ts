import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';
import type { PaymentTransaction as PaymentTransactionType } from '@/types';

interface PaymentTransactionCreationAttributes extends Optional<PaymentTransactionType, 'id' | 'createdAt' | 'updatedAt' | 'gatewayTransactionId' | 'gatewayResponse' | 'lastAttemptAt'> {}

class PaymentTransaction extends Model<PaymentTransactionType, PaymentTransactionCreationAttributes> implements PaymentTransactionType {
  declare id: string;
  declare billingId: string;
  declare amount: number;
  declare status: 'pending' | 'success' | 'failed';
  declare paymentGateway: string;
  declare gatewayTransactionId?: string;
  declare gatewayResponse?: Record<string, unknown>;
  declare attemptCount: number;
  declare lastAttemptAt?: Date;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

PaymentTransaction.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    billingId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'billings',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('pending', 'success', 'failed'),
      allowNull: false,
      defaultValue: 'pending',
    },
    paymentGateway: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    gatewayTransactionId: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    gatewayResponse: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    attemptCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    lastAttemptAt: {
      type: DataTypes.DATE,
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
    tableName: 'payment_transactions',
    timestamps: true,
    indexes: [
      {
        fields: ['billingId'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['gatewayTransactionId'],
      },
    ],
  }
);

export default PaymentTransaction;
