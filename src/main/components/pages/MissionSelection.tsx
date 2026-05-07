import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/MissionSelection.css';

interface Mission {
  id: number;
  title: string;
  description: string;
  color: 'red' | 'blue' | 'yellow';
  icon: string;
  url: string;
}

const MISSIONS: Mission[] = [
  {
    id: 1,
    title: 'TRABAJO EN ALTURA',
    description: '¡Evita caídas!',
    color: 'red',
    url: 'https://res.cloudinary.com/dzhz9nzqu/image/upload/v1778137882/Copia_de_Copia_de_Minimalist_Neutral_Multi_Device_Computer_Mockup_Website_Launch_Instagram_Post_7_u1p7a0.png',
    icon: '🔴'
  },
  {
    id: 2,
    title: 'TRABAJOS EN VÍA PÚBLICA',
    description: '¡Cuida tu entorno!',
    color: 'blue',
    url: 'https://res.cloudinary.com/dzhz9nzqu/image/upload/v1778137882/Copia_de_Copia_de_Minimalist_Neutral_Multi_Device_Computer_Mockup_Website_Launch_Instagram_Post_8_oq9u0d.png',
    icon: '🔵'
  },
  {
    id: 3,
    title: 'ENERGÍAS PELIGROSAS',
    description: '¡Controla la energía!',
    color: 'yellow',
    url: 'https://res.cloudinary.com/dzhz9nzqu/image/upload/v1778137882/Copia_de_Copia_de_Minimalist_Neutral_Multi_Device_Computer_Mockup_Website_Launch_Instagram_Post_9_v2y1jn.png',
    icon: '🟡'
  }
];

export function MissionSelection() {
  const navigate = useNavigate();
  const [selectedMission, setSelectedMission] = useState<number | null>(null);

  const handleBackClick = () => {
    navigate('/');
  };

  const handleMissionSelect = (missionId: number) => {
    setSelectedMission(missionId);
    console.log('Misión seleccionada:', missionId);
    navigate(`/mission-quiz/${missionId}`);
  };

  return (
    <div className="mission-selection-container">
      {/* Logo de la empresa */}
      <div className="company-logo-container">
        <img src="https://res.cloudinary.com/dvrsdqsl1/image/upload/v1777963768/WhatsApp_Image_2026-05-05_at_1.48.29_AM_kexjim.jpg" alt="DEVQORA" className="company-logo" />
      </div>

      {/* Header */}
      <div className="mission-header">
        <button className="btn-back" onClick={handleBackClick} aria-label="Volver">
          ←
        </button>
      </div>

      {/* Logo principal */}
      <div className="mission-logo-section">
        <img src="https://res.cloudinary.com/dvrsdqsl1/image/upload/v1777962149/Copia_de_Copia_de_Minimalist_Neutral_Multi_Device_Computer_Mockup_Website_Launch_Instagram_Post_3_xtlexp.png" alt="SSTMON" className="mission-main-logo" />
      </div>

      {/* Contenido principal */}
      <div className="mission-content">
        <h2 className="mission-section-title">Elige tu misión</h2>
        <p className="mission-description">
          Cada misión te pondrá a prueba para identificar peligros y controlar riesgos.
        </p>

        {/* Grid de misiones */}
        <div className="missions-grid">
          {MISSIONS.map(mission => (
            <div
              key={mission.id}
              className={`mission-card mission-card-${mission.color} ${selectedMission === mission.id ? 'selected' : ''}`}
              onClick={() => handleMissionSelect(mission.id)}
            >
              <div className="mission-pokeball">
                <img src={mission.url} alt={mission.title} className={`pokeball pokeball-${mission.color}`}/>
              </div>
              <div className="mission-content-card">
                <h3 className="mission-number">MISIÓN {mission.id}</h3>
                <h4 className="mission-title">{mission.title}</h4>
                <p className="mission-hint">{mission.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Sección del personaje */}
        <div className="character-footer">
          <img
            src="https://res.cloudinary.com/dzhz9nzqu/image/upload/v1778003606/Copia_de_Copia_de_Minimalist_Neutral_Multi_Device_Computer_Mockup_Website_Launch_Instagram_Post_5_u6ghkk.png"
            alt="PIKASST"
            className="character-footer-image"
          />
          <div className="character-speech-bubble">
            <p>Elige una misión para comenzar tu reto</p>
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

export default MissionSelection;
