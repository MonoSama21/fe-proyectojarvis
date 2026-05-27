import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../../styles/Login.css';

interface LoginProps {
  onLoginSuccess: (token: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(import.meta.env.VITE_APIGATEWAY_URL + "/usuarios/login", {
        email,
        password
      });

      // Guardar token y datos del usuario en localStorage
      const token = response.data.token || response.data.access_token;
      const usuario = response.data.usuariologeado;
      localStorage.setItem('authToken', token);
      localStorage.setItem('userEmail', usuario?.email || email);
      localStorage.setItem('userName', usuario?.nombre || '');
      localStorage.setItem('userRol', usuario?.rol || '');
      localStorage.setItem('userId', usuario?.id?.toString() || '');
      
      // Notificar al componente padre
      onLoginSuccess(token);
      
      // Redirigir a dashboard/home
      navigate('/dashboard/home');
      
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al iniciar sesión');
      console.error('Error de login:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="login-container"
      style={{
        backgroundImage: `url('https://res.cloudinary.com/dzhz9nzqu/image/upload/v1778124654/WhatsApp_Image_2026-05-06_at_10.27.01_PM_bo49dr.jpg')`,
      }}
    >
      {/* Panel izquierdo desktop - información institucional */}
      <div className="login-left-panel">
        <div className="login-left-content">
          <img 
            src="https://res.cloudinary.com/dzhz9nzqu/image/upload/v1778124328/Copia_de_Copia_de_Minimalist_Neutral_Multi_Device_Computer_Mockup_Website_Launch_Instagram_Post_6_e2s5ut.png" 
            alt="Logo UGEL" 
            className="login-logo" 
          />
          <h1 className="login-title">
            INDRA GROUP SST<br />PERÚ
          </h1>
          <p className="login-subtitle">
            Sistema de Control de<br />Evualaciones SST
          </p>
          <div className="login-security-box">
            <svg className="login-security-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="login-security-text">Acceso seguro y controlado</span>
          </div>
        </div>
      </div>

      {/* Panel derecho - formulario */}
      <div className="login-right-panel">
        <div className="login-form-wrapper">

          {/* Logo solo en mobile */}
          <img 
            src="https://res.cloudinary.com/dzhz9nzqu/image/upload/v1778124328/Copia_de_Copia_de_Minimalist_Neutral_Multi_Device_Computer_Mockup_Website_Launch_Instagram_Post_6_e2s5ut.png" 
            alt="Logo" 
            className="login-mobile-logo" 
          />

          {/* Header del formulario */}
          <div className="login-header">
            <div className="login-header-brand">
              <img 
                src="https://res.cloudinary.com/dzhz9nzqu/image/upload/v1778124328/Copia_de_Copia_de_Minimalist_Neutral_Multi_Device_Computer_Mockup_Website_Launch_Instagram_Post_6_e2s5ut.png" 
                alt="Logo" 
                className="login-header-logo" 
              />
              <span className="login-header-text">INDRA GROUP</span>
            </div>
            <h2 className="login-header-title">Bienvenido</h2>
            <p className="login-header-subtitle">Ingresa tus credenciales para acceder al sistema</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            {/* Email */}
            <div className="login-form-group">
              <label htmlFor="email" className="login-form-label">Correo Electrónico</label>
              <div className="login-input-wrapper">
                <svg className="login-input-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-.876 1.797l-7.5 5.625a2.25 2.25 0 01-2.748 0l-7.5-5.625A2.25 2.25 0 012.25 6.993V6.75" />
                </svg>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="login-input"
                  placeholder="correo@ejemplo.com"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="login-form-group">
              <label htmlFor="password" className="login-form-label">Contraseña</label>
              <div className="login-input-wrapper">
                <svg className="login-input-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V7.5a4.5 4.5 0 10-9 0v3m12 0A2.25 2.25 0 0121 12.75v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18.75v-6A2.25 2.25 0 015.25 10.5h13.5z" />
                </svg>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="login-input"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Botón */}
            <button
              type="submit"
              disabled={loading}
              className="login-submit-btn"
              id='btn-login'
            >
              {loading ? (
                <span className="login-submit-spinner">
                  <div className="login-spinner"></div>
                  Iniciando sesión...
                </span>
              ) : 'Iniciar Sesión'}
            </button>

            {error && (
              <div className="login-error" id="error-message">
                {error}
              </div>
            )}
          </form>

          {/* Footer con crédito */}
          <div className="login-footer">
            <p className="login-footer-text">
              Sistema Web elaborado por <span className="login-footer-bold">DEVQORA </span> - <span className="login-footer-bold">Yrvin Pachas</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
