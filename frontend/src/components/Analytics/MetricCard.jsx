import React from 'react';

const MetricCard = ({ title, value, unit, limit, isCritical }) => {
  // Calculate percentage dynamically for the gauge style
  const percentage = Math.min(Math.round((value / limit) * 100), 100);

  return (
    <div style={{
      backgroundColor: '#1e293b',
      borderRadius: '12px',
      padding: '20px',
      border: isCritical ? '2px solid #f43f5e' : '1px solid #334155',
      position: 'relative',
      boxShadow: isCritical ? '0 0 15px rgba(244, 63, 94, 0.2)' : 'none'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
        <span style={{ color: '#94a3b8', fontSize: '14px', fontWeight: '600' }}>{title}</span>
        <span style={{
          backgroundColor: isCritical ? 'rgba(244, 63, 94, 0.2)' : 'rgba(16, 185, 129, 0.2)',
          color: isCritical ? '#f43f5e' : '#10b981',
          padding: '2px 8px',
          borderRadius: '4px',
          fontSize: '11px',
          fontWeight: 'bold'
        }}>
          {percentage}%
        </span>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: '8px' }}>
        <span style={{ fontSize: '28px', fontWeight: 'bold', marginRight: '4px' }}>{value}</span>
        <span style={{ color: '#64748b', fontSize: '12px' }}>{unit}</span>
      </div>

      <div style={{ color: '#475569', fontSize: '11px', borderTop: '1px solid #334155', paddingTop: '6px' }}>
        CPCB Max Limit: {limit} {unit}
      </div>
    </div>
  );
};

export default MetricCard;