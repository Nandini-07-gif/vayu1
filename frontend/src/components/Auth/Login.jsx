import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Login = ({ toggleForm }) => {
  const { login } = useContext(AuthContext);
  const [credentials, setCredentials] = useState({ cpcb_registration_no: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post(`${API_BASE_URL}/api/auth/login`, credentials);
      if (response.data.auth_token) {
        login(response.data.auth_token, response.data.industry);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid credentials.');
    }
  };

  return (
    <div style={{ backgroundColor: '#1e293b', padding: '32px', borderRadius: '12px', width: '100%', maxWidth: '400px', border: '1px solid #334155' }}>
      <h2 style={{ color: '#fff', fontSize: '22px', marginBottom: '8px', fontWeight: 'bold' }}>System Login</h2>
      <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '24px' }}>Access continuous emissions dashboards.</p>

      {error && <div style={{ color: '#f43f5e', backgroundColor: 'rgba(244, 63, 94, 0.1)', padding: '10px', borderRadius: '6px', fontSize: '13px', marginBottom: '16px' }}>{error}</div>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <input type="text" name="cpcb_registration_no" placeholder="CPCB Registration No" onChange={handleChange} required style={inputStyle} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required style={inputStyle} />
        
        <button type="submit" style={{ backgroundColor: '#10b981', color: '#fff', padding: '12px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px', marginTop: '8px' }}>
          Verify Credentials
        </button>
      </form>
      <p style={{ color: '#94a3b8', textAlign: 'center', marginTop: '16px', fontSize: '13px' }}>
        New facility? <span onClick={toggleForm} style={{ color: '#3b82f6', cursor: 'pointer' }}>Register here</span>
      </p>
    </div>
  );
};

const inputStyle = {
  backgroundColor: '#0f172a',
  border: '1px solid #334155',
  borderRadius: '6px',
  padding: '12px',
  color: '#fff',
  fontSize: '14px',
  outline: 'none'
};

export default Login;