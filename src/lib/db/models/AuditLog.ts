import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';
import type { AuditLog as AuditLogType } from '@/types';

interface AuditLogCreationAttributes extends Optional<AuditLogType, 'id' | 'changes' | 'ipAddress' | 'userAgent'> {}

class AuditLog extends Model<AuditLogType, AuditLogCreationAttributes> implements AuditLogType {
  declare id: string;
  declare userId: string;
  declare action: string;
  declare entityType: string;
  declare entityId: string;
  declare changes?: Record<string, unknown>;
  declare ipAddress?: string;
  declare userAgent?: string;
  declare timestamp: Date;
}

AuditLog.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    action: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    entityType: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    entityId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    changes: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    ipAddress: {
      type: DataTypes.STRING(45),
      allowNull: true,
    },
    userAgent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    timestamp: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'audit_logs',
    timestamps: false,
    indexes: [
      {
        fields: ['userId'],
      },
      {
        fields: ['entityType', 'entityId'],
      },
      {
        fields: ['timestamp'],
      },
      {
        fields: ['action'],
      },
    ],
  }
);

export default AuditLog;
