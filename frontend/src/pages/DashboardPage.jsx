import React, { useState, useEffect } from 'react';
import { useWebSocket } from '../hooks/useWebSocket';
import MetricCard from '../components/Analytics/MetricCard';
import ComplianceStatus from '../components/LiveDashboard/ComplianceStatus';
import AlertLog from '../components/LiveDashboard/AlertLog';
import AlertBanner from '../components/LiveDashboard/AlertBanner';

const DashboardPage = () => {
  const { liveData, isConnected } = useWebSocket();
  const [metrics, setMetrics] = useState({
    pm10: 51,
    so2: 46,
    nox: 51,
    co: 0.87,
    voc: 59
  });

  // Automatically adjust UI view states when the ESP32 pushes updates
  useEffect(() => {
    if (liveData) {
      setMetrics({
        pm10: liveData.pm10,
        so2: liveData.so2,
        nox: liveData.nox,
        co: liveData.co,
        voc: liveData.voc
      });
    }
  }, [liveData]);

  return (
    <div className="dashboard-container" style={{ backgroundColor: '#0f172a', color: '#fff', padding: '24px', minHeight: '100vh' }}>
      {/* Top Banner showing real-time connection status */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>LIVE DASHBOARD</h1>
        <span style={{
          backgroundColor: isConnected ? '#10b981' : '#f43f5e',
          color: '#fff', padding: '6px 12px', borderRadius: '20px', fontSize: '12px'
        }}>
          {isConnected ? '● SENSORS ONLINE' : '○ SENSORS OFFLINE'}
        </span>
      </div>

      {/* Dynamic Warning Alert Banner based on SO2 threshold */}
      {metrics.so2 > 75 && <AlertBanner value={metrics.so2} />}

      {/* 1. Raw Stats Grid Blocks Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <MetricCard title="PM10" value={metrics.pm10} unit="µg/m³" limit={100} />
        <MetricCard title="SO2" value={metrics.so2} unit="µg/m³" limit={80} isCritical={metrics.so2 > 75} />
        <MetricCard title="NOx" value={metrics.nox} unit="µg/m³" limit={80} />
        <MetricCard title="CO" value={metrics.co} unit="mg/m³" limit={2} />
        <MetricCard title="VOC" value={metrics.voc} unit="µg/m³" limit={150} />
      </div>

      {/* 2. Lower Analytics split pane panels */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div>
          <h2 style={{ fontSize: '18px', marginBottom: '16px' }}>COMPLIANCE STATUS</h2>
          <ComplianceStatus metrics={metrics} />
        </div>
        <div>
          <h2 style={{ fontSize: '18px', marginBottom: '16px' }}>ALERT LOG</h2>
          <AlertLog metrics={metrics} />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;