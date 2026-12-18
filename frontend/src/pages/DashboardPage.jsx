import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useWebSocket } from '../hooks/useWebSocket';
import MetricCard from '../components/Analytics/MetricCard';
import ComplianceStatus from '../components/LiveDashboard/ComplianceStatus';
import AlertLog from '../components/LiveDashboard/AlertLog';
import AlertBanner from '../components/LiveDashboard/AlertBanner';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const mergeReading = (prev, reading) => ({
  pm25: reading.pm25 ?? prev.pm25,
  pm10: reading.pm10 ?? prev.pm10,
  so2: reading.so2 ?? prev.so2,
  nox: reading.nox ?? prev.nox,
  co: reading.co ?? prev.co,
  voc: reading.voc ?? prev.voc
});

const DashboardPage = () => {
  const { liveData, isConnected } = useWebSocket();
  const [readings, setReadings] = useState([]);
  const [apiError, setApiError] = useState('');
  const [metrics, setMetrics] = useState({
    pm25: 0,
    pm10: 51,
    so2: 46,
    nox: 51,
    co: 0.87,
    voc: 59
  });

  // Load persisted readings from the Flask API on mount
  useEffect(() => {
    let cancelled = false;
    axios.get(`${API_BASE_URL}/api/readings`)
      .then((res) => {
        if (cancelled) return;
        const list = Array.isArray(res.data) ? res.data : [];
        setReadings(list);
        if (list.length > 0) {
          setMetrics((prev) => mergeReading(prev, list[0]));
        }
        setApiError('');
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Failed to fetch readings:', err);
        setApiError('Unable to load readings from the backend API.');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Automatically adjust UI view states when the ESP32 pushes updates
  useEffect(() => {
    if (liveData) {
      setMetrics((prev) => mergeReading(prev, liveData));
      setReadings((prev) => (prev[0]?.id === liveData.id ? prev : [liveData, ...prev].slice(0, 20)));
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

      {apiError && (
        <div style={{ color: '#f43f5e', backgroundColor: 'rgba(244, 63, 94, 0.1)', padding: '10px 14px', borderRadius: '6px', fontSize: '13px', marginBottom: '16px' }}>
          {apiError}
        </div>
      )}

      {/* Dynamic Warning Alert Banner based on SO2 threshold */}
      {metrics.so2 > 75 && <AlertBanner value={metrics.so2} />}

      {/* 1. Raw Stats Grid Blocks Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <MetricCard title="PM2.5" value={metrics.pm25} unit="µg/m³" limit={60} isCritical={metrics.pm25 > 60} />
        <MetricCard title="PM10" value={metrics.pm10} unit="µg/m³" limit={100} />
        <MetricCard title="SO2" value={metrics.so2} unit="µg/m³" limit={80} isCritical={metrics.so2 > 75} />
        <MetricCard title="NOx" value={metrics.nox} unit="µg/m³" limit={80} />
        <MetricCard title="CO" value={metrics.co} unit="mg/m³" limit={2} />
        <MetricCard title="VOC" value={metrics.voc} unit="µg/m³" limit={150} />
      </div>

      {/* 2. Lower Analytics split pane panels */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '18px', marginBottom: '16px' }}>COMPLIANCE STATUS</h2>
          <ComplianceStatus metrics={metrics} />
        </div>
        <div>
          <h2 style={{ fontSize: '18px', marginBottom: '16px' }}>ALERT LOG</h2>
          <AlertLog metrics={metrics} />
        </div>
      </div>

      {/* 3. Recent persisted sensor readings */}
      <div style={{ backgroundColor: '#1e293b70', padding: '20px', borderRadius: '12px', border: '1px solid #334155' }}>
        <h2 style={{ fontSize: '16px', marginBottom: '12px', color: '#94a3b8' }}>RECENT READINGS ({readings.length})</h2>
        {readings.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '13px', margin: 0 }}>
            No readings recorded yet. Send a POST request to /api/readings to populate live data.
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ color: '#94a3b8', textAlign: 'left', borderBottom: '1px solid #334155' }}>
                  <th style={{ padding: '8px' }}>Time</th>
                  <th style={{ padding: '8px' }}>Node</th>
                  <th style={{ padding: '8px' }}>PM2.5</th>
                  <th style={{ padding: '8px' }}>PM10</th>
                  <th style={{ padding: '8px' }}>SO2</th>
                  <th style={{ padding: '8px' }}>NOx</th>
                  <th style={{ padding: '8px' }}>CO</th>
                  <th style={{ padding: '8px' }}>VOC</th>
                </tr>
              </thead>
              <tbody>
                {readings.slice(0, 10).map((r) => (
                  <tr key={r.id} style={{ borderBottom: '1px solid #1e293b' }}>
                    <td style={{ padding: '8px', color: '#cbd5e1' }}>{r.timestamp ? new Date(r.timestamp).toLocaleString() : '-'}</td>
                    <td style={{ padding: '8px', color: '#cbd5e1' }}>{r.node_id || '-'}</td>
                    <td style={{ padding: '8px' }}>{r.pm25 ?? '-'}</td>
                    <td style={{ padding: '8px' }}>{r.pm10 ?? '-'}</td>
                    <td style={{ padding: '8px' }}>{r.so2 ?? '-'}</td>
                    <td style={{ padding: '8px' }}>{r.nox ?? '-'}</td>
                    <td style={{ padding: '8px' }}>{r.co ?? '-'}</td>
                    <td style={{ padding: '8px' }}>{r.voc ?? '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
