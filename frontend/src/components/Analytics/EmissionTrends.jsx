import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const EmissionTrends = ({ data }) => {
  return (
    <div style={{ backgroundColor: '#1e293b', padding: '20px', borderRadius: '12px', border: '1px solid #334155', height: '350px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
          <YAxis stroke="#94a3b8" fontSize={12} />
          <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }} />
          <Legend />
          <Line type="monotone" dataKey="pm10" stroke="#3b82f6" strokeWidth={2} name="PM10" activeDot={{ r: 8 }} />
          <Line type="monotone" dataKey="so2" stroke="#f43f5e" strokeWidth={2} name="SO2" />
          <Line type="monotone" dataKey="nox" stroke="#10b981" strokeWidth={2} name="NOx" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EmissionTrends;