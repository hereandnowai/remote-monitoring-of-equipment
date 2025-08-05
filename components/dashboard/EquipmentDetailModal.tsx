import React from 'react';
import { Equipment } from '../../types';
import StatusIndicator from '../shared/StatusIndicator';
import HistoricalDataChart from '../shared/HistoricalDataChart';
import { XMarkIcon } from '../shared/icons/UtilIcons';

interface EquipmentDetailModalProps {
  equipment: Equipment;
  isOpen: boolean;
  onClose: () => void;
}

const EquipmentDetailModal: React.FC<EquipmentDetailModalProps> = ({ equipment, isOpen, onClose }) => {
  if (!isOpen) return null;

  const exportToCSV = () => {
    const headers = "timestamp,temperature,vibration,rpm,voltage";
    const rows = equipment.historicalData.map(d => 
        [new Date(d.timestamp).toISOString(), d.temperature, d.vibration, d.rpm, d.voltage].join(',')
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${equipment.id}_historical_data.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4">
      <div className="bg-brand-secondary-dark rounded-xl shadow-2xl w-full max-w-6xl h-full max-h-[90vh] flex flex-col overflow-hidden border border-brand-secondary-light">
        <header className="flex items-center justify-between p-4 border-b border-brand-secondary-light">
          <div>
            <h2 className="text-2xl font-bold text-white">{equipment.name}</h2>
            <p className="text-gray-400">{equipment.type}</p>
          </div>
          <div className="flex items-center space-x-4">
            <StatusIndicator status={equipment.status} showText={true} />
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
              <XMarkIcon />
            </button>
          </div>
        </header>

        <main className="flex-grow p-6 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="bg-brand-secondary rounded-lg p-4">
              <h3 className="text-brand-primary font-bold mb-2">Health Score</h3>
              <p className="text-5xl font-bold text-white">{equipment.healthScore.toFixed(0)}<span className="text-2xl text-gray-400">/100</span></p>
            </div>
            <div className="bg-brand-secondary rounded-lg p-4">
              <h3 className="text-brand-primary font-bold mb-2">Failure Prediction</h3>
              <p className="text-2xl text-white">{(equipment.failureProbability * 100).toFixed(1)}% <span className="text-base text-gray-400">probability</span></p>
            </div>
            <div className="bg-brand-secondary rounded-lg p-4">
              <h3 className="text-brand-primary font-bold mb-2">Remaining Useful Life (RUL)</h3>
              <p className="text-2xl text-white">{equipment.remainingUsefulLife.toFixed(0)} <span className="text-base text-gray-400">hours</span></p>
            </div>
          </div>
          
          <div className="mb-6 bg-brand-secondary rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-semibold text-white">Historical Sensor Data</h3>
                <button onClick={exportToCSV} className="bg-brand-primary/80 text-brand-secondary-dark text-xs font-bold py-1 px-3 rounded-md hover:bg-brand-primary transition-colors">Export CSV</button>
            </div>
            <div className="h-72">
                 <HistoricalDataChart data={equipment.historicalData} />
            </div>
          </div>

          <div className="bg-brand-secondary rounded-lg p-4">
             <h3 className="text-xl font-semibold text-white mb-2">Anomaly Log</h3>
             <div className="h-40 overflow-y-auto pr-2">
                {equipment.anomalies.length > 0 ? (
                    <ul className="space-y-2">
                        {equipment.anomalies.slice().reverse().map((anomaly) => (
                            <li key={anomaly.timestamp} className="text-sm bg-brand-secondary-light p-2 rounded-md">
                                <span className="font-mono text-yellow-400 mr-3">{new Date(anomaly.timestamp).toLocaleTimeString()}</span>
                                <span className="text-gray-300">{anomaly.description}</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-gray-400 italic">No anomalies detected recently.</p>
                )}
             </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default EquipmentDetailModal;