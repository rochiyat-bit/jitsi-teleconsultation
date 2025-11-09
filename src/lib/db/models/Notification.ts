import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';
import type { Notification as NotificationType } from '@/types';

interface NotificationCreationAttributes extends Optional<NotificationType, 'id' | 'createdAt' | 'relatedEntityType' | 'relatedEntityId'> {}

class Notification extends Model<NotificationType, NotificationCreationAttributes> implements NotificationType {
  declare id: string;
  declare userId: string;
  declare type: 'appointment_reminder' | 'appointment_confirmed' | 'consultation_started' | 'payment_received' | 'prescription_ready';
  declare title: string;
  declare message: string;
  declare isRead: boolean;
  declare relatedEntityType?: string;
  declare relatedEntityId?: string;
  declare sentVia: 'in_app' | 'email' | 'sms';
  declare readonly createdAt: Date;
}

Notification.init(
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
      onDelete: 'CASCADE',
    },
    type: {
      type: DataTypes.ENUM('appointment_reminder', 'appointment_confirmed', 'consultation_started', 'payment_received', 'prescription_ready'),
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    isRead: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    relatedEntityType: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    relatedEntityId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    sentVia: {
      type: DataTypes.ENUM('in_app', 'email', 'sms'),
      allowNull: false,
      defaultValue: 'in_app',
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'notifications',
    timestamps: true,
    updatedAt: false,
    indexes: [
      {
        fields: ['userId'],
      },
      {
        fields: ['isRead'],
      },
      {
        fields: ['type'],
      },
      {
        fields: ['createdAt'],
      },
    ],
  }
);

export default Notification;
