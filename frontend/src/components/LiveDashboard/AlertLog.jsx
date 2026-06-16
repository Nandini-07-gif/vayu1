import React, { useState, useEffect } from 'react';

const AlertLog = ({ metrics }) => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    // Dynamically append logs if values approach dangerous caps
    if (metrics.so2 > 75) {
      const timestamp = new Date().toLocaleTimeString();
      const newLog = {
        id: Date.now(),
        time: timestamp,
        tag: 'SO₂ CRITICAL',
        msg: `SO₂ levels spiking at ${metrics.so2} µg/m³.`
      };
      // Prevent duplicating identical logs in short intervals
      setLogs(prev => prev.some(l => l.tag === 'SO₂ CRITICAL') ? prev : [newLog, ...prev]);
    }
  }, [metrics]);

  return (
    <div style={{
      backgroundColor: '#1e293b70',
      padding: '20px',
      borderRadius: '12px',
      border: '1px solid #334155',
      height: '245px',
      overflowY: 'auto'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
        <span style={{ color: '#94a3b8', fontSize: '12px' }}>SYSTEM EVENT STREAM</span>
        {logs.length > 0 && (
          <button 
            onClick={() => setLogs([])} 
            style={{ background: 'none', border: 'none', color: '#f43f5e', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
          >
            CLEAR LOGS
          </button>
        )}
      </div>

      {logs.length === 0 ? (
        <div style={{ color: '#475569', textAlign: 'center', paddingTop: '60px', fontSize: '14px' }}>
          No current warnings — all parameters within legal limits.
        </div>
      ) : (
        logs.map(log => (
          <div key={log.id} style={{
            backgroundColor: '#1e293b',
            padding: '10px 14px',
            borderRadius: '6px',
            marginBottom: '10px',
            borderLeft: '4px solid #f59e0b',
            fontSize: '13px'
          }}>
            <span style={{ color: '#64748b', marginRight: '8px', fontSize: '11px' }}>[{log.time}]</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold', marginRight: '6px' }}>{log.tag}:</span>
            <span style={{ color: '#cbd5e1' }}>{log.msg}</span>
          </div>
        ))
      )}
    </div>
  );
};

export default AlertLog;