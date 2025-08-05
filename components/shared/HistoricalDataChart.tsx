
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SensorData } from '../../types';

interface HistoricalDataChartProps {
  data: SensorData[];
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-brand-secondary-dark p-3 border border-brand-secondary-light rounded-md shadow-lg">
        <p className="text-gray-300 font-bold">{`${new Date(label).toLocaleString()}`}</p>
        {payload.map((pld: any) => (
             <p key={pld.dataKey} style={{ color: pld.color }}>{`${pld.name}: ${pld.value.toFixed(2)}`}</p>
        ))}
      </div>
    );
  }
  return null;
};

const HistoricalDataChart: React.FC<HistoricalDataChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis 
            dataKey="timestamp" 
            tickFormatter={(time) => new Date(time).toLocaleTimeString()}
            stroke="#9ca3af"
            tick={{ fill: '#9ca3af', fontSize: 12 }}
        />
        <YAxis yAxisId="left" stroke="#ffdf00" tick={{ fill: '#ffdf00', fontSize: 12 }} />
        <YAxis yAxisId="right" orientation="right" stroke="#38bdf8" tick={{ fill: '#38bdf8', fontSize: 12 }} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{fontSize: "12px", color: "#e5e7eb"}}/>
        <Line yAxisId="left" type="monotone" dataKey="temperature" name="Temp (°C)" stroke="#ffdf00" strokeWidth={2} dot={false} />
        <Line yAxisId="left" type="monotone" dataKey="vibration" name="Vibration (g)" stroke="#f472b6" strokeWidth={2} dot={false} />
        <Line yAxisId="right" type="monotone" dataKey="rpm" name="RPM" stroke="#38bdf8" strokeWidth={2} dot={false} />
        <Line yAxisId="left" type="monotone" dataKey="voltage" name="Voltage (V)" stroke="#818cf8" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default HistoricalDataChart;
