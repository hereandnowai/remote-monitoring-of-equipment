
import { useState, useEffect } from 'react';
import { Equipment, EquipmentStatus, SensorData, Anomaly } from '../types';

const INITIAL_EQUIPMENT_STATE: Equipment[] = [
  {
    id: 'motor-001', name: 'Main Conveyor Motor', type: 'Motor', status: EquipmentStatus.OK, healthScore: 95, failureProbability: 0.02, remainingUsefulLife: 8500,
    currentData: { timestamp: Date.now(), temperature: 55, vibration: 0.2, rpm: 1500, voltage: 230 },
    historicalData: [], anomalies: []
  },
  {
    id: 'pump-002', name: 'Coolant Circulation Pump', type: 'Pump', status: EquipmentStatus.OK, healthScore: 98, failureProbability: 0.01, remainingUsefulLife: 12000,
    currentData: { timestamp: Date.now(), temperature: 45, vibration: 0.1, rpm: 3000, voltage: 460 },
    historicalData: [], anomalies: []
  },
  {
    id: 'compressor-003', name: 'Primary Air Compressor', type: 'Compressor', status: EquipmentStatus.WARNING, healthScore: 75, failureProbability: 0.15, remainingUsefulLife: 3200,
    currentData: { timestamp: Date.now(), temperature: 78, vibration: 0.8, rpm: 1150, voltage: 455 },
    historicalData: [], anomalies: []
  },
  {
    id: 'motor-004', name: 'Backup Generator Motor', type: 'Motor', status: EquipmentStatus.OK, healthScore: 99, failureProbability: 0.005, remainingUsefulLife: 15000,
    currentData: { timestamp: Date.now(), temperature: 50, vibration: 0.15, rpm: 1800, voltage: 235 },
    historicalData: [], anomalies: []
  },
];

const NORMAL_RANGES = {
  temperature: { min: 40, max: 80, critical: 95 },
  vibration: { min: 0, max: 1, critical: 2.5 },
  rpm: { min: 1000, max: 3000, critical: 3500 },
  voltage: { min: 220, max: 480, deviation: 15 },
};

const simulateNewData = (prevData: SensorData, status: EquipmentStatus): SensorData => {
  let tempMod = 0;
  let vibMod = 0;

  if (status === EquipmentStatus.WARNING) {
    tempMod = 10;
    vibMod = 0.5;
  } else if (status === EquipmentStatus.CRITICAL) {
    tempMod = 20;
    vibMod = 1.5;
  }
  
  return {
    timestamp: Date.now(),
    temperature: prevData.temperature + (Math.random() - 0.45) * 2 + (Math.random() * tempMod / 10),
    vibration: prevData.vibration + (Math.random() - 0.48) * 0.1 + (Math.random() * vibMod / 10),
    rpm: prevData.rpm + (Math.random() - 0.5) * 20,
    voltage: prevData.voltage + (Math.random() - 0.5) * 2,
  };
};

const calculateHealth = (data: SensorData): { healthScore: number; status: EquipmentStatus; newAnomaly: Anomaly | null } => {
  let score = 100;
  let issues = 0;
  let newAnomaly: Anomaly | null = null;

  // Temperature
  if (data.temperature > NORMAL_RANGES.temperature.critical) {
    score -= 50;
    issues++;
    if(Math.random() < 0.5) newAnomaly = { timestamp: Date.now(), description: `CRITICAL Temperature: ${data.temperature.toFixed(1)}°C`};
  } else if (data.temperature > NORMAL_RANGES.temperature.max) {
    score -= 25;
    issues++;
    if(Math.random() < 0.2) newAnomaly = { timestamp: Date.now(), description: `High Temperature: ${data.temperature.toFixed(1)}°C`};
  }

  // Vibration
  if (data.vibration > NORMAL_RANGES.vibration.critical) {
    score -= 50;
    issues++;
    if(Math.random() < 0.5) newAnomaly = { timestamp: Date.now(), description: `CRITICAL Vibration: ${data.vibration.toFixed(2)}g`};
  } else if (data.vibration > NORMAL_RANGES.vibration.max) {
    score -= 25;
    issues++;
     if(Math.random() < 0.2) newAnomaly = { timestamp: Date.now(), description: `High Vibration: ${data.vibration.toFixed(2)}g`};
  }
  
  const healthScore = Math.max(0, Math.min(100, score));
  
  let status = EquipmentStatus.OK;
  if (healthScore < 50 || issues >= 2) {
    status = EquipmentStatus.CRITICAL;
  } else if (healthScore < 80 || issues > 0) {
    status = EquipmentStatus.WARNING;
  }

  return { healthScore, status, newAnomaly };
};


export const useSensorData = () => {
  const [equipment, setEquipment] = useState<Equipment[]>(INITIAL_EQUIPMENT_STATE);

  useEffect(() => {
    const interval = setInterval(() => {
      setEquipment(prevEquipment => 
        prevEquipment.map(e => {
          // Occasionally change the baseline state for more dynamic simulation
          if (Math.random() < 0.005 && e.status === EquipmentStatus.OK) {
              const newStatus = Math.random() < 0.7 ? EquipmentStatus.WARNING : EquipmentStatus.CRITICAL;
              const newAnomalies = [...e.anomalies, { timestamp: Date.now(), description: `Status changed to ${newStatus}` }];
              return {...e, status: newStatus, anomalies: newAnomalies.slice(-10)};
          }
          if (Math.random() < 0.01 && e.status !== EquipmentStatus.OK) {
               const newAnomalies = [...e.anomalies, { timestamp: Date.now(), description: `Status recovered to OK` }];
              return {...e, status: EquipmentStatus.OK, anomalies: newAnomalies.slice(-10)};
          }
            
          const newData = simulateNewData(e.currentData, e.status);
          const { healthScore, status, newAnomaly } = calculateHealth(newData);
          const newHistoricalData = [...e.historicalData, newData].slice(-100); // Keep last 100 points
          const newAnomalies = newAnomaly ? [...e.anomalies, newAnomaly].slice(-10) : e.anomalies;

          const failureProbability = (100 - healthScore) / 100 * 0.5;
          const remainingUsefulLife = Math.max(0, e.remainingUsefulLife - (1 + (100 - healthScore)/10) * 0.01);
          
          return {
            ...e,
            currentData: newData,
            historicalData: newHistoricalData,
            healthScore,
            status,
            anomalies: newAnomalies,
            failureProbability,
            remainingUsefulLife
          };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return equipment;
};
