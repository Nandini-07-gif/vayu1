import React, { useState } from 'react';
import Login from '../components/Auth/Login';
import Register from '../components/Auth/Register';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div style={{
      backgroundColor: '#0f172a',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{ color: '#fff', fontSize: '32px', fontWeight: '800', letterSpacing: '1px' }}>VAYU.AI</h1>
        <p style={{ color: '#64748b', fontSize: '15px', marginTop: '4px' }}>CPCB National Real-Time Ambient Emission Grid Node</p>
      </div>

      {isLogin ? (
        <Login toggleForm={() => setIsLogin(false)} />
      ) : (
        <Register toggleForm={() => setIsLogin(true)} />
      )}
    </div>
  );
};

export default AuthPage;