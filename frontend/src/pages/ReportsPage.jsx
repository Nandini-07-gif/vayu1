import React, { useState } from 'react';
import EmissionTrends from '../components/Analytics/EmissionTrends';
import HourlyBreakdown from '../components/Analytics/HourlyBreakdown';

const ReportsPage = () => {
  const [viewType, setViewType] = useState('day'); // toggles 'day' or 'month'

  // Mocked time-series array datasets matching your dashboard data grids
  const dayMockData = [
    { time: '06:00', pm10: 42, so2: 31, nox: 40, co: 0.5, voc: 52 },
    { time: '09:00', pm10: 55, so2: 48, nox: 52, co: 0.9, voc: 68 },
    { time: '12:00', pm10: 88, so2: 76, nox: 65, co: 1.4, voc: 110 }, // Heavy industrial cycle peak
    { time: '15:00', pm10: 61, so2: 52, nox: 49, co: 0.8, voc: 72 },
    { time: '18:00', pm10: 49, so2: 39, nox: 44, co: 0.6, voc: 58 }
  ];

  const monthMockData = [
    { time: 'Week 1', pm10: 48, so2: 40, nox: 45, co: 0.7, voc: 62 },
    { time: 'Week 2', pm10: 62, so2: 58, nox: 50, co: 1.1, voc: 84 },
    { time: 'Week 3', pm10: 51, so2: 44, nox: 46, co: 0.8, voc: 65 },
    { time: 'Week 4', pm10: 45, so2: 38, nox: 41, co: 0.6, voc: 55 }
  ];

  const activeData = viewType === 'day' ? dayMockData : monthMockData;

  return (
    <div style={{ backgroundColor: '#0f172a', color: '#fff', padding: '24px', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>ANALYTICS & COMPLIANCE REPORTS</h1>
          <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>Analyze audit timelines against CPCB air pollution tolerances.</p>
        </div>

        {/* The Day/Month selector buttons matching your video layout parameters */}
        <div style={{ backgroundColor: '#1e293b', padding: '4px', borderRadius: '8px', border: '1px solid #334155' }}>
          <button 
            onClick={() => setViewType('day')}
            style={{
              backgroundColor: viewType === 'day' ? '#2563eb' : 'transparent',
              color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '13px'
            }}
          >
            Day View
          </button>
          <button 
            onClick={() => setViewType('month')}
            style={{
              backgroundColor: viewType === 'month' ? '#2563eb' : 'transparent',
              color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '13px', marginLeft: '4px'
            }}
          >
            Month View
          </button>
        </div>
      </div>

      {/* Grid container partitioning line arrays and comparison columns side by side */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div>
          <h3 style={{ fontSize: '16px', marginBottom: '14px', color: '#94a3b8' }}>PM10, SO2 & NOx Critical Concentration Timelines</h3>
          <EmissionTrends data={activeData} />
        </div>
        <div>
          <h3 style={{ fontSize: '16px', marginBottom: '14px', color: '#94a3b8' }}>CO & VOC Trace Levels Breakdown</h3>
          <HourlyBreakdown data={activeData} />
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;