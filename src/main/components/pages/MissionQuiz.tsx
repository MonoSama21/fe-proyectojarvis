import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../../styles/MissionQuiz.css';

interface Question {
  id: number;
  question: string;
  options: {
    letter: string;
    text: string;
    correct: boolean;
  }[];
}

const MISSIONS_QUESTIONS: Record<number, Question[]> = {
  1: [
    {
      id: 1,
      question: 'Antes de subir a un poste, ¿qué acción es indispensable realizar?',
      options: [
        { letter: 'A', text: 'Subir directamente si se tiene experiencia', correct: false },
        { letter: 'B', text: 'Verificar el estado del poste, condiciones del entorno y uso de EPP completo ', correct: true },
        { letter: 'C', text: 'Solo revisar si hay cables visibles', correct: false },
        { letter: 'D', text: 'Esperar indicaciones sin evaluar el área', correct: false }
      ]
    },
    {
      id: 2,
      question: '¿Cuál es el principal peligro al trabajar en postes?',
      options: [
        { letter: 'A', text: 'Exposición al sol', correct: false },
        { letter: 'B', text: 'Caída a distinto nivel por falta de protección adecuada', correct: true },
        { letter: 'C', text: 'Demora en el trabajo', correct: false },
        { letter: 'D', text: 'Uso de herramientas manuales', correct: false }
      ]
    },
    {
      id: 3,
      question: 'Si el poste presenta inclinación o deterioro visible, ¿qué se debe hacer?',
      options: [
        { letter: 'A', text: 'Subir con precaución', correct: false },
        { letter: 'B', text: 'Reforzar el poste manualmente', correct: false },
        { letter: 'C', text: 'Reportar y no intervenir hasta evaluación técnica', correct: true },
        { letter: 'D', text: 'Subir rápidamente para terminar', correct: false }
      ]
    },
    {
      id: 4,
      question: '¿Qué riesgo existe al no usar línea de vida correctamente?',
      options: [
        { letter: 'A', text: 'Golpes leves', correct: false },
        { letter: 'B', text: 'Caída con consecuencias graves o fatales', correct: true },
        { letter: 'C', text: 'Fatiga', correct: false },
        { letter: 'D', text: 'Pérdida de herramientas', correct: false }
      ]
    },
    {
      id: 5,
      question: '¿Cuál es el control más adecuado para evitar caídas?',
      options: [
        { letter: 'A', text: 'Uso de casco únicamente', correct: false },
        { letter: 'B', text: 'Arnés de cuerpo completo con línea de vida certificada', correct: true },
        { letter: 'C', text: 'Uso de guantes', correct: false },
        { letter: 'D', text: 'Subir acompañado', correct: false }
      ]
    },
    {
      id: 6,
      question: '¿Qué condición climática representa un alto riesgo en trabajos en altura?',
      options: [
        { letter: 'A', text: 'Día soleado', correct: false },
        { letter: 'B', text: 'Viento fuerte o lluvia que afecte estabilidad y agarre', correct: true },
        { letter: 'C', text: 'Nublado', correct: false },
        { letter: 'D', text: 'Temperatura baja', correct: false }
      ]
    },
    {
      id: 7,
      question: 'Antes de iniciar el trabajo, el IPERC debe:',
      options: [
        { letter: 'A', text: 'Ser llenado solo por el supervisor', correct: false },
        { letter: 'B', text: 'Ser revisado y comprendido por todo el equipo de trabajo', correct: true },
        { letter: 'C', text: 'Ser archivado sin explicación', correct: false },
        { letter: 'D', text: 'Usarse solo en auditorías', correct: false }
      ]
    },
    {
      id: 8,
      question: '¿Qué puede ocurrir si no se inspecciona el arnés antes de usarlo?',
      options: [
        { letter: 'A', text: 'Nada relevante', correct: false },
        { letter: 'B', text: 'Falla del equipo y posible caída del trabajador', correct: true },
        { letter: 'C', text: 'Retraso en el trabajo', correct: false },
        { letter: 'D', text: 'Molestia al usarlo', correct: false }
      ]
    },
    {
      id: 9,
      question: '¿Cuál es una práctica insegura en trabajos en postes?',
      options: [
        { letter: 'A', text: 'Mantener tres puntos de apoyo', correct: false },
        { letter: 'B', text: 'Usar herramientas aseguradas', correct: false },
        { letter: 'C', text: 'Subir sin verificar anclaje de seguridad', correct: true },
        { letter: 'D', text: 'Usar EPP completo', correct: false }
      ]
    },
    {
      id: 10,
      question: '¿Qué acción demuestra una cultura de seguridad adecuada?',
      options: [
        { letter: 'A', text: 'Terminar rápido el trabajo', correct: false },
        { letter: 'B', text: 'Ignorar condiciones inseguras', correct: false },
        { letter: 'C', text: 'Detener el trabajo si se identifica un riesgo no controlado', correct: true },
        { letter: 'D', text: 'Seguir trabajando sin reportar', correct: false }
      ]
    }
  ],
  2: [
    {
      id: 1,
      question: '¿Cuál es el principal peligro al trabajar en vía pública?',
      options: [
        { letter: 'A', text: 'Ruido', correct: false },
        { letter: 'B', text: 'Tránsito vehicular y posible atropello', correct: true },
        { letter: 'C', text: 'Temperatura', correct: false },
        { letter: 'D', text: 'Iluminación', correct: false }
      ]
    },
    {
      id: 2,
      question: '¿Qué medida es clave antes de iniciar trabajos en la vía?',
      options: [
        { letter: 'A', text: 'Iniciar rápidamente', correct: false },
        { letter: 'B', text: 'Señalizar adecuadamente el área de trabajo', correct: true },
        { letter: 'C', text: 'Solo usar casco', correct: false },
        { letter: 'D', text: 'Avisar después', correct: false }
      ]
    },
    {
      id: 3,
      question: '¿Qué riesgo existe si no se delimita la zona de trabajo?',
      options: [
        { letter: 'A', text: 'Desorden', correct: false },
        { letter: 'B', text: 'Ingreso de vehículos o peatones al área de trabajo', correct: true },
        { letter: 'C', text: 'Retraso', correct: false },
        { letter: 'D', text: 'Pérdida de materiales', correct: false }
      ]
    },
    {
      id: 4,
      question: '¿Qué elemento ayuda a prevenir accidentes con vehículos?',
      options: [
        { letter: 'A', text: 'Guantes', correct: false },
        { letter: 'B', text: 'Conos, cintas y señalización visible', correct: true },
        { letter: 'C', text: 'Herramientas', correct: false },
        { letter: 'D', text: 'Casco', correct: false }
      ]
    },
    {
      id: 5,
      question: '¿Qué debe hacer el trabajador si el tráfico es intenso?',
      options: [
        { letter: 'A', text: 'Continuar el trabajo', correct: false },
        { letter: 'B', text: 'Solicitar apoyo y reforzar señalización o control de tránsito', correct: true },
        { letter: 'C', text: 'Ignorar la situación', correct: false },
        { letter: 'D', text: 'Trabajar más rápido', correct: false }
      ]
    },
    {
      id: 6,
      question: '¿Cuál es un comportamiento seguro en vía pública?',
      options: [
        { letter: 'A', text: 'Trabajar sin chaleco reflectivo', correct: false },
        { letter: 'B', text: 'Mantener visibilidad y usar EPP reflectivo', correct: true },
        { letter: 'C', text: 'Estar distraído', correct: false },
        { letter: 'D', text: 'No señalizar', correct: false }
      ]
    },
    {
      id: 7,
      question: '¿Qué riesgo existe al trabajar cerca de peatones?',
      options: [
        { letter: 'A', text: 'Ninguno', correct: false },
        { letter: 'B', text: 'Golpes o interferencias durante la actividad', correct: true },
        { letter: 'C', text: 'Demora', correct: false },
        { letter: 'D', text: 'Ruido', correct: false }
      ]
    },
    {
      id: 8,
      question: '¿Qué se debe hacer con herramientas en vía pública?',
      options: [
        { letter: 'A', text: 'Dejarlas en el suelo', correct: false },
        { letter: 'B', text: 'Mantenerlas ordenadas y seguras para evitar tropiezos', correct: true },
        { letter: 'C', text: 'Tirarlas al costado', correct: false },
        { letter: 'D', text: 'No importa', correct: false }
      ]
    },
    {
      id: 9,
      question: '¿Cuál es una mala práctica?',
      options: [
        { letter: 'A', text: 'Señalizar el área', correct: false },
        { letter: 'B', text: 'Trabajar sin delimitar zona segura', correct: true },
        { letter: 'C', text: 'Usar EPP', correct: false },
        { letter: 'D', text: 'Coordinar con el equipo', correct: false }
      ]
    },
    {
      id: 10,
      question: '¿Qué acción reduce accidentes en vía pública?',
      options: [
        { letter: 'A', text: 'No planificar', correct: false },
        { letter: 'B', text: 'Aplicar IPERC antes de iniciar actividades', correct: true },
        { letter: 'C', text: 'Trabajar rápido', correct: false },
        { letter: 'D', text: 'Ignorar riesgos', correct: false }
      ]
    }
  ],
  3: [
    {
      id: 1,
      question: '¿Cuál es el principal peligro en trabajos con energía?',
      options: [
        { letter: 'A', text: 'Ruido', correct: false },
        { letter: 'B', text: 'Contacto eléctrico o liberación de energía peligrosa', correct: true },
        { letter: 'C', text: 'Calor', correct: false },
        { letter: 'D', text: 'Iluminación', correct: false }
      ]
    },
    {
      id: 2,
      question: '¿Qué significa LOTO?',
      options: [
        { letter: 'A', text: 'Trabajo rápido', correct: false },
        { letter: 'B', text: 'Bloqueo y etiquetado de energías peligrosas', correct: true },
        { letter: 'C', text: 'Uso de herramientas', correct: false },
        { letter: 'D', text: 'Supervisión', correct: false }
      ]
    },
    {
      id: 3,
      question: '¿Qué riesgo existe si no se aplica LOTO?',
      options: [
        { letter: 'A', text: 'Demora', correct: false },
        { letter: 'B', text: 'Electrocución o activación inesperada de equipos', correct: true },
        { letter: 'C', text: 'Cansancio', correct: false },
        { letter: 'D', text: 'Pérdida de tiempo', correct: false }
      ]
    },
    {
      id: 4,
      question: 'Antes de intervenir un equipo, se debe:',
      options: [
        { letter: 'A', text: 'Apagarlo solamente', correct: false },
        { letter: 'B', text: 'Aislar, bloquear y verificar ausencia de energía', correct: true },
        { letter: 'C', text: 'Tocarlo', correct: false },
        { letter: 'D', text: 'Trabajar rápido', correct: false }
      ]
    },
    {
      id: 5,
      question: '¿Qué control evita accidentes eléctricos?',
      options: [
        { letter: 'A', text: 'Uso de casco', correct: false },
        { letter: 'B', text: 'Procedimiento LOTO correctamente aplicado', correct: true },
        { letter: 'C', text: 'Guantes comunes', correct: false },
        { letter: 'D', text: 'Supervisión básica', correct: false }
      ]
    },
    {
      id: 6,
      question: '¿Qué sucede si no se verifica ausencia de energía?',
      options: [
        { letter: 'A', text: 'Nada', correct: false },
        { letter: 'B', text: 'Posible descarga eléctrica grave', correct: true },
        { letter: 'C', text: 'Retraso', correct: false },
        { letter: 'D', text: 'Error menor', correct: false }
      ]
    },
    {
      id: 7,
      question: '¿Qué indica una etiqueta LOTO?',
      options: [
        { letter: 'A', text: 'Que se puede usar el equipo', correct: false },
        { letter: 'B', text: 'Que el equipo está intervenido y no debe ser energizado', correct: true },
        { letter: 'C', text: 'Que está disponible', correct: false },
        { letter: 'D', text: 'Que no importa', correct: false }
      ]
    },
    {
      id: 8,
      question: '¿Quién debe retirar un bloqueo LOTO?',
      options: [
        { letter: 'A', text: 'Cualquier trabajador', correct: false },
        { letter: 'B', text: 'Solo la persona que lo colocó o personal autorizado', correct: true },
        { letter: 'C', text: 'El supervisor', correct: false },
        { letter: 'D', text: 'Nadie', correct: false }
      ]
    },
    {
      id: 9,
      question: '¿Qué práctica es insegura?',
      options: [
        { letter: 'A', text: 'Verificar energía', correct: false },
        { letter: 'B', text: 'Retirar un bloqueo sin autorización', correct: true },
        { letter: 'C', text: 'Aplicar procedimiento', correct: false },
        { letter: 'D', text: 'Señalizar', correct: false }
      ]
    },
    {
      id: 10,
      question: '¿Qué demuestra control de riesgo adecuado?',
      options: [
        { letter: 'A', text: 'No usar LOTO', correct: false },
        { letter: 'B', text: 'Aplicar bloqueo, etiquetado y verificación antes de intervenir', correct: true },
        { letter: 'C', text: 'Trabajar rápido', correct: false },
        { letter: 'D', text: 'Ignorar procedimientos', correct: false }
      ]
    }
  ]
};

const MISSION_TITLES: Record<number, string> = {
  1: 'TRABAJO EN ALTURA',
  2: 'TRABAJOS EN VÍA PÚBLICA',
  3: 'ENERGÍAS PELIGROSAS'
};

export function MissionQuiz() {
  const navigate = useNavigate();
  const { missionId } = useParams<{ missionId: string }>();
  const mission = parseInt(missionId || '1');
  
  const questions = MISSIONS_QUESTIONS[mission] || [];
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleSelectAnswer = (letter: string) => {
    if (!answered) {
      setSelectedAnswer(letter);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer) {
      const correct = currentQuestion.options.find(opt => opt.letter === selectedAnswer)?.correct;
      if (correct) {
        setScore(score + 1);
      }
      setAnswered(true);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      const percentage = (score / questions.length) * 100;
      navigate(`/mission-results/${mission}/${score}/${questions.length}`);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(null);
      setAnswered(false);
    }
  };

  const handleBack = () => {
    navigate('/mission-selection');
  };

  const getMissionColor = () => {
    switch (mission) {
      case 1:
        return 'red';
      case 2:
        return 'orange';
      case 3:
        return 'purple';
      default:
        return 'blue';
    }
  };

  return (
    <div className="mission-quiz-container">
      {/* Logo de la empresa */}
      <div className="company-logo-container-quiz">
        <img src="https://res.cloudinary.com/dvrsdqsl1/image/upload/v1777963768/WhatsApp_Image_2026-05-05_at_1.48.29_AM_kexjim.jpg" alt="DEVQORA" className="company-logo-quiz" />
      </div>

      {/* Header */}
      <div className={`quiz-header quiz-header-${getMissionColor()}`}>
        
        {/*
        <button className="btn-back-quiz" onClick={handleBack}>
          ←
        </button>
         */}
        <div className="quiz-header-title">
          <span className="quiz-mission-number">{currentQuestionIndex + 1}. PREGUNTAS IPERC</span>
          <span className="quiz-mission-name">{MISSION_TITLES[mission]}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-section">
        <span className="progress-text">Pregunta {currentQuestionIndex + 1} de {questions.length}</span>
        <div className="progress-dots">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`progress-dot ${
                index < currentQuestionIndex ? 'completed' : index === currentQuestionIndex ? 'active' : ''
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="quiz-content">
        {/* Question */}
        <div className="question-section">
          <h2 className="question-text">{currentQuestion.question}</h2>
        </div>

        {/* Options */}
        <div className="options-section">
          {currentQuestion.options.map((option) => (
            <button
              key={option.letter}
              className={`option-button ${selectedAnswer === option.letter ? 'selected' : ''} ${
                answered
                  ? option.correct
                    ? 'correct'
                    : selectedAnswer === option.letter
                    ? 'incorrect'
                    : ''
                  : ''
              }`}
              onClick={() => handleSelectAnswer(option.letter)}
              disabled={answered}
            >
              <span className="option-letter">{option.letter}</span>
              <span className="option-text">{option.text}</span>
              {answered && option.correct && <span className="option-check">✓</span>}
            </button>
          ))}
        </div>

        {/* Result Message */}
        {answered && (
          <div className="result-message">
            {currentQuestion.options.find(opt => opt.letter === selectedAnswer)?.correct ? (
              <p className="result-correct">¡Correcto!</p>
            ) : (
              <p className="result-incorrect">Respuesta incorrecta. La opción correcta es: {currentQuestion.options.find(opt => opt.correct)?.letter}</p>
            )}
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="quiz-buttons">
        {/* 
        <button className="btn-back-large" onClick={handlePrevious} disabled={currentQuestionIndex === 0}>
          ATRÁS
        </button>
        */}
        {!answered ? (
          <button className="btn-next-large" onClick={handleSubmitAnswer} disabled={!selectedAnswer}>
            RESPONDER
          </button>
        ) : (
          <button className="btn-next-large" onClick={handleNext}>
            {isLastQuestion ? 'FINALIZAR' : 'SIGUIENTE'}
          </button>
        )}
      </div>

      {/* Footer */}
        <div className="footer-section">
          <p className="footer-text">Desarrollado por <span style={ { color: 'yellow', fontWeight: 'bold' } }>DEVQORA</span> © 2026</p>
        </div>
    </div>
  );
}

export default MissionQuiz;
