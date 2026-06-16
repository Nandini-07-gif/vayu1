import React from 'react';

const ComplianceStatus = ({ metrics }) => {
  // Constant CPCB Legal Threshold Constraints
  const targetLimits = { pm10: 100, so2: 80, nox: 80, co: 2, voc: 150 };

  const renderProgressBar = (label, current, max, unit) => {
    const percentage = Math.min((current / max) * 100, 100);
    const isOverLimit = current >= max;

    return (
      <div key={label} style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '4px' }}>
          <span style={{ fontWeight: '500' }}>{label.toUpperCase()}</span>
          <span style={{ color: isOverLimit ? '#f43f5e' : '#94a3b8' }}>
            {current} / {max} {unit}
          </span>
        </div>
        <div style={{ width: '100%', backgroundColor: '#1e293b', height: '10px', borderRadius: '5px', overflow: 'hidden' }}>
          <div style={{
            width: `${percentage}%`,
            backgroundColor: isOverLimit ? '#f43f5e' : percentage > 85 ? '#f59e0b' : '#10b981',
            height: '100%',
            transition: 'width 0.5s ease-in-out'
          }} />
        </div>
      </div>
    );
  };

  return (
    <div style={{ backgroundColor: '#1e293b70', padding: '20px', borderRadius: '12px', border: '1px solid #334155' }}>
      {renderProgressBar('PM10', metrics.pm10, targetLimits.pm10, 'µg/m³')}
      {renderProgressBar('SO2', metrics.so2, targetLimits.so2, 'µg/m³')}
      {renderProgressBar('NOx', metrics.nox, targetLimits.nox, 'µg/m³')}
      {renderProgressBar('CO', metrics.co, targetLimits.co, 'mg/m³')}
      {renderProgressBar('VOC', metrics.voc, targetLimits.voc, 'µg/m³')}
    </div>
  );
};

export default ComplianceStatus;