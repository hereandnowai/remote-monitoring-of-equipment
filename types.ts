
export enum EquipmentStatus {
  OK = 'OK',
  WARNING = 'Warning',
  CRITICAL = 'Critical',
}

export interface SensorData {
  timestamp: number;
  temperature: number;
  vibration: number;
  rpm: number;
  voltage: number;
}

export interface Anomaly {
  timestamp: number;
  description: string;
}

export interface Equipment {
  id: string;
  name: string;
  type: 'Motor' | 'Pump' | 'Compressor';
  status: EquipmentStatus;
  healthScore: number;
  failureProbability: number;
  remainingUsefulLife: number; // in hours
  currentData: SensorData;
  historicalData: SensorData[];
  anomalies: Anomaly[];
}
