
import React from 'react';
import { EquipmentStatus } from '../../types';

interface StatusIndicatorProps {
  status: EquipmentStatus;
  showText?: boolean;
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status, showText = false }) => {
  const statusConfig = {
    [EquipmentStatus.OK]: { color: 'bg-green-500', text: 'OK' },
    [EquipmentStatus.WARNING]: { color: 'bg-yellow-500', text: 'Warning' },
    [EquipmentStatus.CRITICAL]: { color: 'bg-red-500', text: 'Critical' },
  };

  const { color, text } = statusConfig[status];

  return (
    <div className="flex items-center space-x-2">
      <div className={`w-3 h-3 rounded-full ${color}`} />
      {showText && <span className="font-semibold text-white">{text}</span>}
    </div>
  );
};

export default StatusIndicator;
