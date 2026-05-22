import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/GameStart.css';
import pikasst from '../../assets/img/pikasst.svg';
import { color } from 'html2canvas/dist/types/css/types/color';
import { playMusic } from '../../utils/musicPlayer';

export function GameStart() {
  const navigate = useNavigate();
  const [showWelcomeModal, setShowWelcomeModal] = useState(true);
  const [formData, setFormData] = useState({
    nombreCompleto: '',
    dni: '',
    cargo: '',
    foto: null as File | null,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleStartAdventure = async () => {
    setShowWelcomeModal(false);
    await playMusic();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error cuando empieza a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        foto: file
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.nombreCompleto.trim()) {
      newErrors.nombreCompleto = 'El nombre completo es requerido';
    } else if (formData.nombreCompleto.trim().split(' ').length < 2) {
      newErrors.nombreCompleto = 'Debes ingresar al menos 2 palabras';
    } else if (formData.nombreCompleto.length > 100) {
      newErrors.nombreCompleto = 'El nombre no puede exceder 100 caracteres';
    }

    if (!formData.dni.trim()) {
      newErrors.dni = 'El DNI es requerido';
    } else if (!/^\d+$/.test(formData.dni)) {
      newErrors.dni = 'El DNI solo debe contener números';
    } else if (formData.dni.length !== 8) {
      newErrors.dni = 'El DNI debe tener exactamente 8 dígitos';
    }

    if (!formData.cargo.trim()) {
      newErrors.cargo = 'El cargo es requerido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleComenzarMision = () => {
    if (validateForm()) {
      console.log('Datos del formulario:', formData);
      // Guardar datos en localStorage para usar en el certificado
      localStorage.setItem('userSST', JSON.stringify({
        nombreCompleto: formData.nombreCompleto,
        dni: formData.dni,
        cargo: formData.cargo
      }));
      navigate('/mission-selection');
    }
  };

  return (
    <div className="game-start-container">
      {showWelcomeModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.72)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: '20px'
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '520px',
              background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
              borderRadius: '20px',
              boxShadow: '0 24px 80px rgba(0, 0, 0, 0.35)',
              border: '1px solid rgba(255, 255, 255, 0.7)',
              padding: '28px',
              textAlign: 'center'
            }}
          >
            <div
              style={{
                width: '72px',
                height: '72px',
                margin: '0 auto 16px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #2563eb 0%, #60a5fa 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '34px',
                boxShadow: '0 12px 30px rgba(37, 99, 235, 0.35)'
              }}
            >
              ⚔
            </div>

            <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', marginBottom: '10px' }}>
              ¿Estás listo para esta aventura?
            </h2>

            <p style={{ fontSize: '16px', lineHeight: 1.6, color: '#475569', marginBottom: '22px' }}>
              Prepárate para iniciar tu misión. Cuando confirmes podrás continuar con tu recorrido.
            </p>

            <button
              type="button"
              onClick={handleStartAdventure}
              style={{
                width: '100%',
                padding: '14px 18px',
                border: 'none',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                color: 'white',
                fontWeight: 800,
                fontSize: '16px',
                cursor: 'pointer',
                boxShadow: '0 14px 28px rgba(34, 197, 94, 0.28)'
              }}
            >
              ESTOY LISTO
            </button>
          </div>
        </div>
      )}

      {/* Logo de la empresa */}
      <div className="company-logo-container">
        <img src="https://res.cloudinary.com/dvrsdqsl1/image/upload/v1777963768/WhatsApp_Image_2026-05-05_at_1.48.29_AM_kexjim.jpg" alt="DEVQORA" className="company-logo" />
      </div>

      <div className="game-start-wrapper">
        {/* Header con logo */}
        <div className="header-section">
          <h1 className="game-title">
            <img src="https://res.cloudinary.com/dvrsdqsl1/image/upload/v1777962149/Copia_de_Copia_de_Minimalist_Neutral_Multi_Device_Computer_Mockup_Website_Launch_Instagram_Post_3_xtlexp.png" alt="SSTMON" className="sstmon-logo" />
            <span className="subtitle">¡ATRAPA EL RIESGO!</span>
            <span className="quest-label">IPERC QUEST</span>
          </h1>
        </div>

        {/* Sección con personaje y formulario */}
        <div className="main-content">
          {/* Imagen del personaje */}
          <div className="character-section">
            <img src="https://res.cloudinary.com/dvrsdqsl1/image/upload/v1777963344/Copia_de_Copia_de_Minimalist_Neutral_Multi_Device_Computer_Mockup_Website_Launch_Instagram_Post_4_s9pcoa.png" alt="PIKASST" className="character-image" />
          </div>

          {/* Formulario */}
          <div className="form-section">
            <p className="form-title">Ingresa tus datos para iniciar tu misión</p>

            <div className="form-group">
              <label htmlFor="nombreCompleto" className="form-label">
                Nombre completo
              </label>
              <input
                type="text"
                id="nombreCompleto"
                name="nombreCompleto"
                autoComplete="off"  
                className={`form-input ${errors.nombreCompleto ? 'error' : ''}`}
                placeholder="Carlos Pérez"
                value={formData.nombreCompleto}
                onInput={(e) => {
                  e.currentTarget.value = e.currentTarget.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
                }}
                onChange={handleInputChange}
              />
              {errors.nombreCompleto && (
                <span className="error-message">{errors.nombreCompleto}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="dni" className="form-label">
                DNI
              </label>
              <input
                maxLength={8}
                type="numeric"
                inputMode="numeric"
                autoComplete="off"  
                pattern="[0-9]*"
                id="dni"
                name="dni"
                className={`form-input ${errors.dni ? 'error' : ''}`}
                placeholder="12345678"
                value={formData.dni}
                onInput={(e) => {
                  e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '');
                }}
                onChange={handleInputChange}
              />
              {errors.dni && (
                <span className="error-message">{errors.dni}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="cargo" className="form-label">
                Cargo
              </label>
               <input
                type="text"
                id="cargo"
                name="cargo"
                autoComplete="off"
                className={`form-input ${errors.cargo ? 'error' : ''}`}
                placeholder="Supervisor"
                value={formData.cargo}
                onChange={handleInputChange}
              />
              {errors.cargo && (
                <span className="error-message">{errors.cargo}</span>
              )}
            </div>

           
            {/* Botón Comenzar Misión */}
            <button
              className="btn-comenzar-mision"
              onClick={handleComenzarMision}
            >
              COMENZAR MISIÓN
            </button>

            {/* Aviso legal */}
            <p className="legal-notice">
              Al participar aceptas los términos de uso y la política de privacidad
            </p>
          </div>
        </div>

      
     
      </div>
         {/* Footer */}
        <div className="footer-section">
          <p className="footer-text">Desarrollado por <span style={ { color: 'yellow', fontWeight: 'bold' } }>DEVQORA</span> © 2026</p>
        </div>
    </div>
  );
}

export default GameStart;