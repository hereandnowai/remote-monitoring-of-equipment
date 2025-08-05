
import React, { useState } from 'react';
import { useSensorData } from '../../hooks/useSensorData';
import { Equipment } from '../../types';
import EquipmentCard from './EquipmentCard';
import EquipmentDetailModal from './EquipmentDetailModal';

const DashboardGrid: React.FC = () => {
  const equipmentData = useSensorData();
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);

  const handleCardClick = (equipment: Equipment) => {
    setSelectedEquipment(equipment);
  };

  const handleCloseModal = () => {
    setSelectedEquipment(null);
  };
  
  // Find the selected equipment from the live data stream to pass to the modal
  const liveSelectedEquipment = equipmentData.find(e => e.id === selectedEquipment?.id) || null;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
        {equipmentData.map(equipment => (
          <EquipmentCard key={equipment.id} equipment={equipment} onDetailsClick={handleCardClick} />
        ))}
      </div>
      {liveSelectedEquipment && (
        <EquipmentDetailModal
          equipment={liveSelectedEquipment}
          isOpen={!!liveSelectedEquipment}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default DashboardGrid;
