import { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import '../../styles/MissionResults.css';
import apiClient from '../../services/apiClient';
import { CertificateData, getCertificateDataUrl } from '../utils/certificate';

interface Answer {
  questionId: number;
  question: string;
  userAnswer: string;
  userAnswerText: string;
  correctAnswer: string;
  correctAnswerText: string;
  isCorrect: boolean;
}

interface UserData {
  nombreCompleto: string;
  dni: string;
  cargo: string;
}

const MISSION_NAMES: Record<number, string> = {
  1: 'PERSONAL ADMINISTRATIVO',
  2: 'PERSONAL OPERATIVO'
};

const MISSION_COLORS: Record<number, string> = {
  1: '#FF0000',
  2: '#FF8C00',
  3: '#8B00FF'
};

const MISSION_POKEBALLES: Record<number, string> = {
  1: 'red',
  2: 'orange',
  3: 'purple'
};

export function MissionResults() {
  const navigate = useNavigate();
  const location = useLocation();
  const { missionId } = useParams<{ missionId: string }>();

  // Validación de seguridad: score y total DEBEN venir via state, no URL
  const state = location.state as { score?: number; total?: number; answers?: Answer[]; sessionId?: string } | null;
  
  if (!state || state.score === undefined || state.total === undefined) {
    // Si no existen score/total en state, redirigir a home (intento de acceso directo con URL falsa)
    navigate('/');
    return null;
  }

  const [userData, setUserData] = useState<UserData | null>(null);
  const [pdfDataUrl, setPdfDataUrl] = useState<string>('');
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [isRegistered, setIsRegistered] = useState<boolean>(false);
  const [registrationError, setRegistrationError] = useState<string>('');
  const [registrationAttempts, setRegistrationAttempts] = useState<number>(0);
  
  const missionNum = parseInt(missionId || '1');
  const scoreNum = state?.score ?? 0;
  const totalNum = state?.total ?? 10;
  const answers = state?.answers ?? [];

  // Variables calculadas (ANTES de los useEffect)
  // Cálculo exacto sin redondeo para evitar falsos positivos
  const minimumCorrectAnswers = Math.ceil(totalNum * 0.8);
  const percentage = totalNum > 0 ? Math.round((scoreNum / totalNum) * 100) : 0;
  const isApproved = scoreNum >= minimumCorrectAnswers;  // Comparación exacta, no redondeada
  const missionName = MISSION_NAMES[missionNum];
  const today = new Date().toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  useEffect(() => {
    // Obtener datos del usuario desde localStorage
    const stored = localStorage.getItem('userSST');
    if (stored) {
      setUserData(JSON.parse(stored));
    }
  }, []);

  // Registrar la misión completada en el backend
  const registerMissionCompletion = async (forceRetry: boolean = false) => {
    if (!userData) {
      console.warn('⚠️ userData no está disponible, esperando...');
      return;
    }
    if ((isRegistered || isRegistering) && !forceRetry) return;

    const sessionIdFromState = state?.sessionId || 'default';
    const registroKey = `registro_sent_${userData.dni}_${missionNum}_${sessionIdFromState}`;
    
    try {
      const stored = localStorage.getItem(registroKey);
      if (stored && !forceRetry) {
        console.log(`✅ Sesión ${sessionIdFromState} ya registrada (reload protection)`);
        setIsRegistered(true);
        return;
      }
    } catch (err) {
      console.warn('localStorage check failed:', err);
    }

    setIsRegistering(true);
    setRegistrationError('');

    try {
      const payload = {
        nombreCompleto: userData.nombreCompleto,
        dni: userData.dni,
        cargo: userData.cargo,
        missionId: missionNum,
        missionName: missionName,
        score: scoreNum,
        total: totalNum,
        percentage: percentage,
        approved: isApproved,
        pokeball: MISSION_POKEBALLES[missionNum],
        answers: answers
      };

      console.log(`📤 Intento #${registrationAttempts + 1} [sesión: ${sessionIdFromState}]:`, payload);

      const response = await apiClient.post('/registros', payload);

      if (response.data.success) {
        console.log('✅ Misión registrada:', response.data.registro);
        setIsRegistered(true);
        setRegistrationAttempts(0);
        
        try {
          localStorage.setItem(registroKey, JSON.stringify({
            id: response.data.registro?.id ?? true,
            ts: Date.now()
          }));
        } catch (err) {
          console.warn('localStorage write failed:', err);
        }
      } else {
        throw new Error('success = false');
      }
    } catch (error: any) {
      console.error(`❌ Error intento #${registrationAttempts + 1}:`, error);
      const errorMessage = error.response?.data?.message || error.message || 'Error al registrar';
      setRegistrationError(errorMessage);
      
      if (registrationAttempts < 2) {
        console.log(`🔄 Reintentando en 3s (intento ${registrationAttempts + 2}/3)...`);
        setRegistrationAttempts(prev => prev + 1);
        setTimeout(() => registerMissionCompletion(true), 3000);
      }
    } finally {
      setIsRegistering(false);
    }
  };

  // Llamar a registrar misión (aprobado o no)
  useEffect(() => {
    if (userData && !isRegistered && registrationAttempts === 0 && !isRegistering) {
      registerMissionCompletion();
    }
  }, [userData, missionNum]);

  // Generar certificado automáticamente cuando se aprueba
  useEffect(() => {
    if (isApproved && userData && !pdfDataUrl) {
      generateCertificatePreview();
    }
  }, [isApproved, userData, pdfDataUrl]);

  const generateCertificatePreview = async () => {
    if (!userData) return;

    try {
      const certificateData: CertificateData = {
        nombreCompleto: userData.nombreCompleto,
        dni: userData.dni,
        cargo: userData.cargo,
        missionId: missionNum,
        missionName: missionName,
        score: scoreNum,
        total: totalNum,
        percentage: percentage,
        approved: isApproved,
        pokeball: MISSION_POKEBALLES[missionNum],
        date: today
      };

      const dataUrl = await getCertificateDataUrl(certificateData);
      setPdfDataUrl(dataUrl);
      console.log('Certificado generado correctamente');
    } catch (error) {
      console.error('Error generando certificado:', error);
    }
  };

  const handleDownloadCertificate = async () => {
    if (!userData) return;

    try {
      const certificateData: CertificateData = {
        nombreCompleto: userData.nombreCompleto,
        dni: userData.dni,
        cargo: userData.cargo,
        missionId: missionNum,
        missionName: missionName,
        score: scoreNum,
        total: totalNum,
        percentage: percentage,
        approved: isApproved,
        pokeball: MISSION_POKEBALLES[missionNum],
        date: today
      };

      // Descargar directamente
      const link = document.createElement('a');
      link.href = pdfDataUrl || '';
      link.download = `SSTMON_Certificado_${userData.dni}.pdf`;
      link.click();
    } catch (error) {
      console.error('Error descargando certificado:', error);
      alert('Error al descargar el certificado');
    }
  };

  const handleBackHome = () => {
    navigate('/');
  };

  return (
    <div className="mission-results-container">
      {/* Logo de la empresa */}
      <div className="company-logo-container-results">
        <img
          src="https://res.cloudinary.com/dvrsdqsl1/image/upload/v1777963768/WhatsApp_Image_2026-05-05_at_1.48.29_AM_kexjim.jpg"
          alt="DEVQORA"
          className="company-logo-results"
        />
      </div>

      {isApproved ? (
        <div className="results-wrapper">
          <div className="results-left-section">
            <div className="pokemon-result-card">
              <div className="pokemon-character-container">
                <div className="pokemon-overlay top-message">
                  <h2>¡FELICITACIONES!</h2>
                  <p>Has completado la misión</p>
                </div>

                <div className="pokemon-overlay badge-level">
                  ⭐ Guardián SSTMON
                </div>

                <img
                  src="https://res.cloudinary.com/dzhz9nzqu/image/upload/v1778170934/Copia_de_Copia_de_Minimalist_Neutral_Multi_Device_Computer_Mockup_Website_Launch_Instagram_Post_11_onjexg.png"
                  alt="Pikachu SST"
                  className="pokemon-character"
                />

                <div className="pokemon-overlay score-card">
                  <div>
                    <span>Tu puntaje</span>
                    <strong>{scoreNum}/{totalNum}</strong>
                  </div>

                  <div>
                    <span>Porcentaje</span>
                    <strong>{percentage}%</strong>
                  </div>
                </div>
              </div>

              <div className="pokemon-status approved">
                <div className="pokemon-status-icon">
                  <img
                    src="https://res.cloudinary.com/dzhz9nzqu/image/upload/v1778174440/Copia_de_Copia_de_Minimalist_Neutral_Multi_Device_Computer_Mockup_Website_Launch_Instagram_Post_12_ulm0m4.png"
                    alt="Aprobado"
                    className="status-shield-image"
                  />
                </div>

                <div>
                  <h3>¡APROBADO!</h3>
                  <p>Eres un Guardián SSTMON</p>
                </div>
              </div>

              <div className="mission-box-pokemon">
                <span>MISIÓN:</span>
                <h2>{missionName}</h2>
              </div>

              <div className="pokemon-buttons">
                <button className="pokemon-btn certificate" onClick={handleDownloadCertificate}>
                  CERTIFICADO
                </button>
                {!isRegistered && registrationError && (
                  <button 
                    className="pokemon-btn manual-register" 
                    onClick={() => registerMissionCompletion(true)}
                    disabled={isRegistering}
                  >
                    {isRegistering ? 'Registrando...' : 'Registrar Manualmente'}
                  </button>
                )}
              </div>
              {isRegistered && (
                <p className="registration-success">✅ Misión registrada correctamente</p>
              )}
              {registrationError && !isRegistered && (
                <p className="registration-error">⚠️ {registrationError}</p>
              )}
            </div>
          </div>

          <div className="results-right-section">
            {pdfDataUrl ? (
              <div className="pdf-preview-container">
                <h3 className="pdf-preview-title">CERTIFICADO DE CULIMNACION</h3>
                <iframe
                  src={pdfDataUrl}
                  className="pdf-iframe"
                  title="Certificado PDF"
                />
              </div>
            ) : (
              <div className="pdf-loading" role="status" aria-live="polite">
                <div className="pdf-spinner" aria-hidden="true">
                  <span className="pdf-spinner-ring pdf-spinner-ring-one" />
                  <span className="pdf-spinner-ring pdf-spinner-ring-two" />
                  <span className="pdf-spinner-core" />
                </div>
                <div className="pdf-loading-text">
                  <span className="pdf-loading-title">Generando PDF...</span>
                  <span className="pdf-loading-subtitle">Preparando tu certificado</span>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="results-wrapper-failed">
          <article className="failed-result-card" role="status" aria-live="polite">
            <img
              src="https://res.cloudinary.com/dzhz9nzqu/image/upload/v1778193502/Copia_de_Copia_de_Minimalist_Neutral_Multi_Device_Computer_Mockup_Website_Launch_Instagram_Post_13_nlfdae.png"
              alt="Pikachu triste"
              className="failed-pokemon-image"
            />

            <div className="failed-content">
              <h2>¡SIGUE INTENTÁNDOLO!</h2>
              <p>No has alcanzado el puntaje minimo para aprobar la misión.</p>

              <div className="failed-score-row">
                <div className="failed-score-box">
                  <span>Tu puntaje</span>
                  <strong>{scoreNum} / {totalNum}</strong>
                </div>
                <div className="failed-score-box">
                  <span>Porcentaje</span>
                  <strong>{percentage}%</strong>
                </div>
              </div>

              <p className="failed-minimum">
                Puntaje minimo para aprobar: {minimumCorrectAnswers} / {totalNum} (80%)
              </p>

              <button className="failed-retry-btn" onClick={handleBackHome}>
                INTENTAR DE NUEVO
              </button>

              {!isRegistered && registrationError && (
                <button 
                  className="failed-retry-btn manual-register" 
                  onClick={() => registerMissionCompletion(true)}
                  disabled={isRegistering}
                  style={{ marginTop: '10px', backgroundColor: '#FF6B6B' }}
                >
                  {isRegistering ? 'Registrando...' : 'Registrar Manualmente'}
                </button>
              )}

              {isRegistered && (
                <p className="registration-success" style={{ marginTop: '10px' }}>
                  ✅ Intento registrado correctamente
                </p>
              )}
              {registrationError && !isRegistered && (
                <p className="registration-error" style={{ marginTop: '10px', color: '#FF6B6B' }}>
                  ⚠️ {registrationError}
                </p>
              )}
            </div>
          </article>
        </div>
      )}

      {/* Footer */}
        <div className="footer-section">
          <p className="footer-text">Desarrollado por <span style={ { color: 'yellow', fontWeight: 'bold' } }>DEVQORA</span> © 2026</p>
        </div>

      
    </div>
  );
}

export default MissionResults;