import React, { useState, useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ReportsPage from './pages/ReportsPage';

const AppContent = () => {
  const { isAuthenticated } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('dashboard'); // Tracks active view state

  // If session tokens are missing, route back to onboarding portal
  if (!isAuthenticated) {
    return <AuthPage />;
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0f172a' }}>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Tab Conditional Rendering Engine */}
      <main>
        {activeTab === 'dashboard' ? <DashboardPage /> : <ReportsPage />}
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;