
import React from 'react';
import { Equipment, EquipmentStatus } from '../../types';
import StatusIndicator from '../shared/StatusIndicator';
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from 'recharts';
import { ThermometerIcon, VibrationIcon, RpmIcon, VoltageIcon } from '../shared/icons/MetricIcons';

interface EquipmentCardProps {
  equipment: Equipment;
  onDetailsClick: (equipment: Equipment) => void;
}

const EquipmentCard: React.FC<EquipmentCardProps> = ({ equipment, onDetailsClick }) => {
  const { name, type, status, healthScore, currentData } = equipment;

  const healthColor =
    healthScore > 80 ? '#22c55e' : healthScore > 50 ? '#f59e0b' : '#ef4444';

  const healthData = [{ name: 'Health', value: healthScore, fill: healthColor }];

  return (
    <div
      className="bg-brand-secondary rounded-xl shadow-lg hover:shadow-brand-primary/30 transition-shadow duration-300 flex flex-col overflow-hidden border border-brand-secondary-light"
    >
      <div className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-gray-400">{type}</p>
            <h3 className="text-lg font-bold text-gray-100">{name}</h3>
          </div>
          <StatusIndicator status={status} />
        </div>
      </div>
      
      <div className="flex-grow flex items-center justify-between p-5 bg-brand-secondary-dark/30">
          <div className="w-2/5 relative">
            <ResponsiveContainer width="100%" height={120}>
                <RadialBarChart
                    innerRadius="70%"
                    outerRadius="100%"
                    data={healthData}
                    startAngle={90}
                    endAngle={-270}
                >
                    <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                    <RadialBar background dataKey="value" cornerRadius={10} />
                </RadialBarChart>
            </ResponsiveContainer>
             <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold" style={{ color: healthColor }}>{healthScore.toFixed(0)}</span>
                <span className="text-xs text-gray-400">Health</span>
             </div>
          </div>
          <div className="w-3/5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            <div className="flex items-center space-x-2">
                <ThermometerIcon />
                <span className="text-gray-300">{currentData.temperature.toFixed(1)}°C</span>
            </div>
            <div className="flex items-center space-x-2">
                <VibrationIcon />
                <span className="text-gray-300">{currentData.vibration.toFixed(2)}g</span>
            </div>
            <div className="flex items-center space-x-2">
                <RpmIcon />
                <span className="text-gray-300">{currentData.rpm.toFixed(0)}</span>
            </div>
            <div className="flex items-center space-x-2">
                <VoltageIcon />
                <span className="text-gray-300">{currentData.voltage.toFixed(1)}V</span>
            </div>
          </div>
      </div>

      <div className="p-4 bg-brand-secondary-light/50">
        <button
          onClick={() => onDetailsClick(equipment)}
          className="w-full bg-brand-primary/80 text-brand-secondary-dark font-bold py-2 px-4 rounded-lg hover:bg-brand-primary transition-colors duration-300"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default EquipmentCard;
