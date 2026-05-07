import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import jsPDF from 'jspdf';
import '../../styles/MissionResults.css';
import apiClient from '../../services/apiClient';

interface UserData {
  nombreCompleto: string;
  dni: string;
  cargo: string;
}

const MISSION_NAMES: Record<number, string> = {
  1: 'TRABAJO EN ALTURA',
  2: 'TRABAJOS EN VÍA PÚBLICA',
  3: 'ENERGÍAS PELIGROSAS'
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
  const { missionId, score, total } = useParams<{
    missionId: string;
    score: string;
    total: string;
  }>();

  const [userData, setUserData] = useState<UserData | null>(null);
  const [pdfDataUrl, setPdfDataUrl] = useState<string>('');
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [isRegistered, setIsRegistered] = useState<boolean>(false);
  const [registrationError, setRegistrationError] = useState<string>('');
  
  const missionNum = parseInt(missionId || '1');
  const scoreNum = parseInt(score || '0');
  const totalNum = parseInt(total || '10');

  // Variables calculadas (ANTES de los useEffect)
  const isApproved = scoreNum >= 8;
  const percentage = Math.round((scoreNum / totalNum) * 100);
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
  const registerMissionCompletion = async () => {
    if (!userData || isRegistering || isRegistered) return;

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
        pokeball: MISSION_POKEBALLES[missionNum]
      };

      console.log('Enviando registro de misión:', payload);

      const response = await apiClient.post('/registros', payload);

      if (response.data.success) {
        console.log('Misión registrada exitosamente:', response.data.registro);
        setIsRegistered(true);
      }
    } catch (error: any) {
      console.error('Error registrando misión:', error);
      const errorMessage = error.response?.data?.message || 'Error al registrar la misión';
      setRegistrationError(errorMessage);
      console.error('Detalles del error:', errorMessage);
    } finally {
      setIsRegistering(false);
    }
  };

  // Llamar a registrar misión (aprobado o no)
  useEffect(() => {
    if (userData && !isRegistering && !isRegistered) {
      registerMissionCompletion();
    }
  }, [userData]);

  // Generar PDF automáticamente cuando se aprueba
  useEffect(() => {
    if (isApproved && userData && !pdfDataUrl) {
      generatePDF();
    }
  }, [isApproved, userData, pdfDataUrl]);

  const generatePDF = async () => {
    if (!userData) return;

    try {
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 15;
      const contentWidth = pageWidth - 2 * margin;

      // Color dorado
      pdf.setFillColor(255, 248, 220);
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');

      // Borde
      pdf.setDrawColor(139, 117, 0);
      pdf.setLineWidth(0.8);
      pdf.rect(margin - 5, margin - 5, contentWidth + 10, pageHeight - 2 * margin + 10);

      let yPos = margin + 5;

      // Header
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(24);
      pdf.setTextColor(255, 0, 0);
      pdf.text('SSTMON', pageWidth / 2, yPos, { align: 'center' });

      yPos += 8;
      pdf.setFontSize(10);
      pdf.setTextColor(0, 81, 186);
      pdf.text('¡ATRAPA EL RIESGO!', pageWidth / 2, yPos, { align: 'center' });

      yPos += 6;
      pdf.setFontSize(8);
      pdf.setTextColor(100, 100, 100);
      pdf.text('CERTIFICADO DE CAPACITACIÓN', pageWidth / 2, yPos, { align: 'center' });

      // Línea decorativa
      yPos += 8;
      pdf.setDrawColor(139, 117, 0);
      pdf.line(margin, yPos, pageWidth - margin, yPos);

      // Contenido
      yPos += 10;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(9);
      pdf.setTextColor(51, 51, 51);
      pdf.text('Se otorga el presente certificado a:', margin, yPos);

      // Nombre
      yPos += 10;
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(14);
      pdf.setTextColor(255, 0, 0);
      pdf.text(userData.nombreCompleto.toUpperCase(), pageWidth / 2, yPos, { align: 'center' });

      // DNI
      yPos += 8;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8);
      pdf.setTextColor(102, 102, 102);
      pdf.text(`DNI: ${userData.dni}`, pageWidth / 2, yPos, { align: 'center' });

      // Logro
      yPos += 12;
      pdf.setFontSize(9);
      pdf.setTextColor(51, 51, 51);
      pdf.text('Por haber aprobado la capacitación virtual', pageWidth / 2, yPos, { align: 'center' });

      // Caja de Misión
      yPos += 12;
      pdf.setFillColor(0, 81, 186);
      pdf.setTextColor(255, 255, 255);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10);
      const missionBoxHeight = 20;
      pdf.rect(margin + 10, yPos, contentWidth - 20, missionBoxHeight, 'F');
      pdf.text(missionName, pageWidth / 2, yPos + 6, { align: 'center' });
      pdf.setFontSize(8);
      pdf.text(`Puntaje: ${scoreNum}/${totalNum} (${percentage}%)`, pageWidth / 2, yPos + 12, { align: 'center' });

      // Descripción
      yPos += missionBoxHeight + 10;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8);
      pdf.setTextColor(51, 51, 51);
      const description = 'En reconocimiento a demostrar conocimientos sobre identificación de peligros y evaluación de riesgos (IPERC) en seguridad industrial.';
      const descriptionLines = pdf.splitTextToSize(description, contentWidth - 20);
      pdf.text(descriptionLines, margin + 10, yPos);

      // Fecha
      yPos = pageHeight - 60;
      pdf.setFontSize(8);
      pdf.text(`Fecha: ${today}`, margin, yPos);

      // Footer - Línea
      yPos += 15;
      pdf.setDrawColor(51, 51, 51);
      pdf.line(margin + 10, yPos, margin + 40, yPos);

      // Firma
      yPos += 3;
      pdf.setFontSize(7);
      pdf.text('Área de SST', margin + 10, yPos);

      // Sello
      pdf.setDrawColor(255, 0, 0);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8);
      pdf.circle(pageWidth - margin - 20, yPos - 5, 8, 'S');
      pdf.text('SSTMON', pageWidth - margin - 20, yPos + 2, { align: 'center' });

      // Código
      yPos += 15;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7);
      pdf.setTextColor(102, 102, 102);
      pdf.text(`Código: IPERC-${today.replace(/\//g, '')}-${userData.dni}`, margin, yPos);

      // Obtener PDF como data URL
      const pdfDataUri = pdf.output('datauristring');
      setPdfDataUrl(pdfDataUri);

      console.log('PDF generado correctamente');
    } catch (error) {
      console.error('Error generando PDF:', error);
    }
  };

  const handleDownloadCertificate = async () => {
    if (!userData) return;

    try {
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 15;
      const contentWidth = pageWidth - 2 * margin;

      // Color dorado
      pdf.setFillColor(255, 248, 220);
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');

      // Borde
      pdf.setDrawColor(139, 117, 0);
      pdf.setLineWidth(0.8);
      pdf.rect(margin - 5, margin - 5, contentWidth + 10, pageHeight - 2 * margin + 10);

      let yPos = margin + 5;

      // Header
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(24);
      pdf.setTextColor(255, 0, 0);
      pdf.text('SSTMON', pageWidth / 2, yPos, { align: 'center' });

      yPos += 8;
      pdf.setFontSize(10);
      pdf.setTextColor(0, 81, 186);
      pdf.text('¡ATRAPA EL RIESGO!', pageWidth / 2, yPos, { align: 'center' });

      yPos += 6;
      pdf.setFontSize(8);
      pdf.setTextColor(100, 100, 100);
      pdf.text('CERTIFICADO DE CAPACITACIÓN', pageWidth / 2, yPos, { align: 'center' });

      // Línea decorativa
      yPos += 8;
      pdf.setDrawColor(139, 117, 0);
      pdf.line(margin, yPos, pageWidth - margin, yPos);

      // Contenido
      yPos += 10;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(9);
      pdf.setTextColor(51, 51, 51);
      pdf.text('Se otorga el presente certificado a:', margin, yPos);

      // Nombre
      yPos += 10;
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(14);
      pdf.setTextColor(255, 0, 0);
      pdf.text(userData.nombreCompleto.toUpperCase(), pageWidth / 2, yPos, { align: 'center' });

      // DNI
      yPos += 8;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8);
      pdf.setTextColor(102, 102, 102);
      pdf.text(`DNI: ${userData.dni}`, pageWidth / 2, yPos, { align: 'center' });

      // Logro
      yPos += 12;
      pdf.setFontSize(9);
      pdf.setTextColor(51, 51, 51);
      pdf.text('Por haber aprobado la capacitación virtual', pageWidth / 2, yPos, { align: 'center' });

      // Caja de Misión
      yPos += 12;
      pdf.setFillColor(0, 81, 186);
      pdf.setTextColor(255, 255, 255);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10);
      const missionBoxHeight = 20;
      pdf.rect(margin + 10, yPos, contentWidth - 20, missionBoxHeight, 'F');
      pdf.text(missionName, pageWidth / 2, yPos + 6, { align: 'center' });
      pdf.setFontSize(8);
      pdf.text(`Puntaje: ${scoreNum}/${totalNum} (${percentage}%)`, pageWidth / 2, yPos + 12, { align: 'center' });

      // Descripción
      yPos += missionBoxHeight + 10;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8);
      pdf.setTextColor(51, 51, 51);
      const description = 'En reconocimiento a demostrar conocimientos sobre identificación de peligros y evaluación de riesgos (IPERC) en seguridad industrial.';
      const descriptionLines = pdf.splitTextToSize(description, contentWidth - 20);
      pdf.text(descriptionLines, margin + 10, yPos);

      // Fecha
      yPos = pageHeight - 60;
      pdf.setFontSize(8);
      pdf.text(`Fecha: ${today}`, margin, yPos);

      // Footer - Línea
      yPos += 15;
      pdf.setDrawColor(51, 51, 51);
      pdf.line(margin + 10, yPos, margin + 40, yPos);

      // Firma
      yPos += 3;
      pdf.setFontSize(7);
      pdf.text('Área de SST', margin + 10, yPos);

      // Sello
      pdf.setDrawColor(255, 0, 0);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8);
      pdf.circle(pageWidth - margin - 20, yPos - 5, 8, 'S');
      pdf.text('SSTMON', pageWidth - margin - 20, yPos + 2, { align: 'center' });

      // Código
      yPos += 15;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7);
      pdf.setTextColor(102, 102, 102);
      pdf.text(`Código: IPERC-${today.replace(/\//g, '')}-${userData.dni}`, margin, yPos);

      // Descargar
      pdf.save(`SSTMON_Certificado_${userData.dni}.pdf`);
    } catch (error) {
      console.error('Error descargando PDF:', error);
      alert('Error al descargar el certificado');
    }
  };

  const handleViewSummary = () => {
    alert('Resumen de desempeño en construcción');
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

      <div className="results-wrapper">
        {/* Sección Izquierda - Resultado */}
        <div className="results-left-section">
          {/* Felicitaciones */}
          <div className="felicitaciones-section">
            <h2 className="felicitaciones-title">¡FELICITACIONES!</h2>
            <p className="felicitaciones-subtitle">
              {isApproved ? 'Has completado la misión' : 'Intenta de nuevo'}
            </p>

            {/* Pikachu con sombrerito */}
            <div className="character-celebration">
              <img
                src="https://res.cloudinary.com/dvrsdqsl1/image/upload/v1777963344/Copia_de_Copia_de_Minimalist_Neutral_Multi_Device_Computer_Mockup_Website_Launch_Instagram_Post_4_s9pcoa.png"
                alt="PIKASST Celebration"
                className="pikachu-celebration"
              />
            </div>

            {/* Score Display */}
            <div className="score-box">
              <div className="score-item">
                <span className="score-label">Tu puntaje</span>
                <span className="score-value">
                  {scoreNum} / {totalNum}
                </span>
              </div>
              <div className="score-item">
                <span className="score-label">Porcentaje</span>
                <span className="score-percentage">{percentage}%</span>
              </div>
            </div>

            {/* Status Badge */}
            <div
              className={`status-badge ${
                isApproved ? 'approved' : 'not-approved'
              }`}
            >
              <span className={`status-icon ${isApproved ? '✓' : '✗'}`}>
                {isApproved ? '✓' : '✗'}
              </span>
              <span className="status-text">
                {isApproved ? '¡APROBADO!' : 'NO APROBADO'}
              </span>
              {isApproved && (
                <span className="status-subtitle">
                  Eres un Guardián SSTMON
                </span>
              )}
            </div>

            {/* Indicador de registro */}
            <div className="registration-status" style={{ marginTop: '15px', textAlign: 'center', fontSize: '12px' }}>
              {isRegistering && (
                <p style={{ color: '#0052BA' }}>📝 Registrando tu misión...</p>
              )}
              {isRegistered && (
                <p style={{ color: '#28a745' }}>✓ Misión registrada exitosamente</p>
              )}
              {registrationError && (
                <p style={{ color: '#dc3545' }}>⚠ Error: {registrationError}</p>
              )}
            </div>

            {/* Mission Name */}
            <div className="mission-completed">
              <p className="mission-completed-text">Misión completada:</p>
              <p className="mission-completed-name">{missionName}</p>
            </div>

            {/* Buttons */}
            <div className="results-buttons">
              <button
                className="btn-summary"
                onClick={handleViewSummary}
              >
                VER RESUMEN
              </button>
              <button
                className={`btn-download ${
                  isApproved ? 'active' : 'disabled'
                }`}
                onClick={handleDownloadCertificate}
                disabled={!isApproved}
              >
                ⬇ DESCARGAR CERTIFICADO
              </button>
            </div>

            {/* Back Button */}
            <button className="btn-back-home" onClick={handleBackHome}>
              VOLVER A INICIO
            </button>
          </div>
        </div>

        {/* Sección Derecha - Certificado Preview */}
        {isApproved && (
          <div className="results-right-section">
            {pdfDataUrl ? (
              <div className="pdf-preview-container">
                <h3 className="pdf-preview-title">Vista Previa PDF</h3>
                <iframe
                  src={pdfDataUrl}
                  className="pdf-iframe"
                  title="Certificado PDF"
                />
              </div>
            ) : (
              <p className="pdf-loading">Generando PDF...</p>
            )}

            {/* Certificado HTML oculto para generar PDF */}
          </div>
        )}

        {/* Si NO aprobó */}
        {!isApproved && (
          <div className="results-right-section">
            <div className="no-approval-message">
              <h3>¡Casi lo logras!</h3>
              <p>
                Necesitas un mínimo de <strong>8 de 10 respuestas correctas</strong> para
                aprobar.
              </p>
              <p>Obtuviste: <strong>{scoreNum} de {totalNum}</strong></p>
              <p className="retry-message">
                Intenta nuevamente y recuerda revisar bien cada pregunta.
              </p>
              <button className="btn-retry" onClick={handleBackHome}>
                INTENTAR NUEVAMENTE
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="footer-section-results">
        <p className="footer-text">
          Desarrollado por <span className="footer-brand">DEVQORA</span> © 2026
        </p>
      </div>
    </div>
  );
}

export default MissionResults;
