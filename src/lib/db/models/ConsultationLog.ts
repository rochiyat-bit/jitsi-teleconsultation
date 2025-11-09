import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config';
import type { ConsultationLog as ConsultationLogType } from '@/types';

interface ConsultationLogCreationAttributes extends Optional<ConsultationLogType, 'id' | 'eventData'> {}

class ConsultationLog extends Model<ConsultationLogType, ConsultationLogCreationAttributes> implements ConsultationLogType {
  declare id: string;
  declare consultationId: string;
  declare eventType: 'joined' | 'left' | 'muted' | 'unmuted' | 'screen_share_started' | 'screen_share_stopped' | 'chat_message';
  declare userId: string;
  declare eventData?: Record<string, unknown>;
  declare timestamp: Date;
}

ConsultationLog.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    consultationId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'consultations',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    eventType: {
      type: DataTypes.ENUM('joined', 'left', 'muted', 'unmuted', 'screen_share_started', 'screen_share_stopped', 'chat_message'),
      allowNull: false,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    eventData: {
      type: DataTypes.JSONB,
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
    tableName: 'consultation_logs',
    timestamps: false,
    indexes: [
      {
        fields: ['consultationId'],
      },
      {
        fields: ['userId'],
      },
      {
        fields: ['timestamp'],
      },
    ],
  }
);

export default ConsultationLog;
