import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Register = ({ toggleForm }) => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    owner_name: '',
    industry_name: '',
    cpcb_registration_no: '',
    industry_type: 'Textile',
    location_district: '',
    contact_phone: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = {
        ...formData,
        facilityName: formData.industry_name,
        location: formData.location_district,
        emissionsCap: formData.cpcb_registration_no,
        industryType: formData.industry_type
      };

      const response = await axios.post(`${API_BASE_URL}/api/auth/register`, payload, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 201) {
        const industryData = response.data.industry || {
          name: formData.industry_name,
          cpcb_no: formData.cpcb_registration_no,
          type: formData.industry_type
        };

        if (response.data.auth_token) {
          login(response.data.auth_token, industryData);
          navigate('/dashboard');
        } else {
          toggleForm();
        }
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Registration failed. Try again.');
    }
  };
  return (
    <div style={{ backgroundColor: '#1e293b', padding: '32px', borderRadius: '12px', width: '100%', maxWidth: '500px', border: '1px solid #334155' }}>
      <h2 style={{ color: '#fff', fontSize: '22px', marginBottom: '8px', fontWeight: 'bold' }}>CPCB Onboarding Portal</h2>
      <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '24px' }}>Register industrial facility emissions source tracking parameters.</p>
      
      {error && <div style={{ color: '#f43f5e', backgroundColor: 'rgba(244, 63, 94, 0.1)', padding: '10px', borderRadius: '6px', fontSize: '13px', marginBottom: '16px' }}>{error}</div>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <input type="text" name="owner_name" placeholder="Owner Full Name" onChange={handleChange} required style={inputStyle} />
        <input type="text" name="industry_name" placeholder="Industrial Enterprise Name" onChange={handleChange} required style={inputStyle} />
        <input type="text" name="cpcb_registration_no" placeholder="CPCB Consent / Registration Number" onChange={handleChange} required style={inputStyle} />
        
        <select name="industry_type" onChange={handleChange} style={inputStyle}>
          <option value="Textile">Textile Processing</option>
          <option value="Chemical">Chemical Manufacturing</option>
          <option value="Paper & Pulp">Paper & Pulp Production</option>
          <option value="Cement">Cement Plant</option>
          <option value="Power">Thermal Power Generation</option>
        </select>

        <input type="text" name="location_district" placeholder="District Location (e.g. Mathura)" onChange={handleChange} required style={inputStyle} />
        <input type="text" name="contact_phone" placeholder="Nodal Officer Phone Number" onChange={handleChange} required style={inputStyle} />
        <input type="password" name="password" placeholder="System Security Password" onChange={handleChange} required style={inputStyle} />
        
        <button type="submit" style={{ backgroundColor: '#2563eb', color: '#fff', padding: '12px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px', marginTop: '8px' }}>
          Onboard Infrastructure
        </button>
      </form>
      <p style={{ color: '#94a3b8', textAlign: 'center', marginTop: '16px', fontSize: '13px' }}>
        Already registered? <span onClick={toggleForm} style={{ color: '#3b82f6', cursor: 'pointer' }}>Log In here</span>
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

export default Register;