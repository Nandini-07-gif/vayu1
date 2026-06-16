import React from 'react';

const AlertBanner = ({ value }) => {
  return (
    <div style={{
      backgroundColor: '#f59e0b',
      color: '#1e293b',
      padding: '12px 20px',
      borderRadius: '8px',
      marginBottom: '24px',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    }}>
      <span style={{ marginRight: '10px', fontSize: '18px' }}>⚠️</span>
      <div>
        <strong>CRITICAL THRESHOLD:</strong> SO₂ is currently at {value} µg/m³. Automated protocols estimate less than 1 hour before an official legal violation is logged.
      </div>
    </div>
  );
};

export default AlertBanner;