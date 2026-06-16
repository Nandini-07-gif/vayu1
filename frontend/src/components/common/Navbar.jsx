import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

const Navbar = ({ activeTab, setActiveTab }) => {
  const { currentIndustry, logout, isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) return null; // Hide navigation header entirely on login screens

  return (
    <nav style={{
      backgroundColor: '#1e293b',
      borderBottom: '1px solid #334155',
      padding: '14px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      color: '#fff'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        <span style={{ fontWeight: '800', fontSize: '18px', color: '#3b82f6', letterSpacing: '0.5px' }}>
          VAYU.AI
        </span>
        
        {/* Navigation Tabs */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            onClick={() => setActiveTab('dashboard')}
            style={{ ...tabStyle, backgroundColor: activeTab === 'dashboard' ? '#334155' : 'transparent' }}
          >
            📊 Live Monitoring
          </button>
          <button 
            onClick={() => setActiveTab('reports')}
            style={{ ...tabStyle, backgroundColor: activeTab === 'reports' ? '#334155' : 'transparent' }}
          >
            📈 Analytics & Reports
          </button>
        </div>
      </div>

      {/* Profile / Logout Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '13px', fontWeight: 'bold' }}>{currentIndustry?.name || 'Industrial Node'}</div>
          <div style={{ fontSize: '11px', color: '#94a3b8' }}>ID: {currentIndustry?.cpcb_no || 'CPCB-REG'}</div>
        </div>
        <button onClick={logout} style={{
          backgroundColor: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e', border: '1px solid rgba(244, 63, 94, 0.2)',
          padding: '6px 12px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', fontWeight: 'bold'
        }}>
          Exit System
        </button>
      </div>
    </nav>
  );
};

const tabStyle = {
  color: '#fff',
  border: 'none',
  padding: '8px 16px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: '600',
  transition: 'background-color 0.2s'
};

export default Navbar;