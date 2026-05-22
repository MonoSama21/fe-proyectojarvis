import { useState, useMemo } from 'react';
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
      question: '¿Qué significa las siglas IPERC?',
      options: [
        { letter: 'A', text: 'Inspección Preventiva de Equipos y Recursos', correct: false },
        { letter: 'B', text: 'Identificación de Peligros, Evaluación de Riesgos y Determinación de Controles', correct: true },
        { letter: 'C', text: 'Informe de Prevención y Evaluación de Riesgos', correct: false },
        { letter: 'D', text: 'Índice de Peligros y Exposición al Riesgo', correct: false }
      ]
    },
    {
      id: 2,
      question: '¿Qué es un peligro?',
      options: [
        { letter: 'A', text: 'La probabilidad de que ocurra un accidente', correct: false },
        { letter: 'B', text: 'Situación o característica intrínseca de algo capaz de ocasionar daños a las personas, equipos, procesos y ambiente.', correct: true },
        { letter: 'C', text: 'Un incidente sin lesión', correct: false },
        { letter: 'D', text: 'Una acción correctiva', correct: false }
      ]
    },
    {
      id: 3,
      question: '¿Qué es un riesgo?',
      options: [
        { letter: 'A', text: 'Probabilidad de que un peligro se materialice en determinadas condiciones y genere daños a las personas, equipos y al ambiente.', correct: true },
        { letter: 'B', text: 'Un acto inseguro', correct: false },
        { letter: 'C', text: 'Un documento legal', correct: false },
        { letter: 'D', text: 'Un tipo de EPP', correct: false }
      ]
    },
    {
      id: 4,
      question: '¿Qué es un accidente de trabajo?',
      options: [
        { letter: 'A', text: 'Suceso acaecido en el curso del trabajo o en relación con el trabajo, en el que la persona afectada no sufre lesiones corporales', correct: false },
        { letter: 'B', text: 'Todo suceso repentino que sobrevenga por causa o con ocasión del trabajo y que produzca en el trabajo una lesión orgánica, una perturbación funcional, una invalidez o la muerte. ​', correct: true },
        { letter: 'C', text: 'Suceso cuyas lesiones producen la muerte del trabajador.', correct: false },
        { letter: 'D', text: 'Ninguna de las anteriores', correct: false }
      ]
    },
    {
      id: 5,
      question: '¿Qué es un incidente de trabajo?',
      options: [
        { letter: 'A', text: 'Suceso acaecido en el curso del trabajo o en relación con el trabajo, en el que la persona afectada no sufre lesiones corporales, o en el que éstas sólo requieren cuidados de primeros auxilios.', correct: true },
        { letter: 'B', text: 'Un evento que ocasiona necesariamente lesiones graves y daños materiales.', correct: false },
        { letter: 'C', text: 'Un equipo de protección personal defectuoso.', correct: false },
        { letter: 'D', text: 'Ninguna de las anteriores', correct: false }
      ]
    },
    {
      id: 6,
      question: '¿Quién debe participar en la elaboración del IPERC?',
      options: [
        { letter: 'A', text: 'Solo el área de SST', correct: false },
        { letter: 'B', text: 'Solo la gerencia', correct: false },
        { letter: 'C', text: 'Solo el área de operaciones', correct: false },
        { letter: 'D', text: 'Los trabajadores y sus organizaciones sindicales.', correct: true }
      ]
    },
    {
      id: 7,
      question: 'Pikachu identifica que la silla de su escritorio se encuentra rota. ¿Qué representa esta situación?',
      options: [
        { letter: 'A', text: 'Acto subestándar', correct: false },
        { letter: 'B', text: 'Condición subestándar', correct: true },
        { letter: 'C', text: 'Riesgo tolerable', correct: false },
        { letter: 'D', text: 'Incidente', correct: false }
      ]
    },
    {
      id: 8,
      question: 'Pikachu y Ash realizan labores administrativas sin utilizar el teclado, mouse y el regulador de altura para laptop. ¿Qué están cometiendo?',
      options: [
        { letter: 'A', text: 'Condición subestándar', correct: false },
        { letter: 'B', text: 'Acto subestándar', correct: true },
        { letter: 'C', text: 'Peligro biológico', correct: false },
        { letter: 'D', text: 'Medida correctiva', correct: false }
      ]
    },
    {
      id: 9,
      question: 'Pikachu trabaja en una oficina permaneciendo sentado durante varias horas en una postura inadecuada y sin realizar pausas activas. ¿Qué peligros y riesgos están presentes?',
      options: [
        { letter: 'A', text: 'Peligro: postura inadecuada / Riesgo: posturas forzadas', correct: true },
        { letter: 'B', text: 'Peligro: trabajo sentado / Riesgo: Fatiga visual', correct: false },
        { letter: 'C', text: 'Peligro: Locativo / Riesgo: Probabilidad de daño', correct: false },
        { letter: 'D', text: 'Ninguna de las anteriores.', correct: false }
      ]
    },
    {
      id: 10,
      question: 'Squirtle trabaja en una oficina con iluminación deficiente y reflejos en la pantalla de su computadora. ¿Cuál es el peligro y cuál es el riesgo?',
      options: [
        { letter: 'A', text: 'Peligro: ruido / Riesgo: pérdida auditiva.', correct: false },
        { letter: 'B', text: 'Peligro: iluminación inadecuada / Riesgo: fatiga visual.', correct: true },
        { letter: 'C', text: 'Peligro: Locativo / Riesgo: caída al mismo nivel.', correct: false },
        { letter: 'D', text: 'Peligro: químico / Riesgo: intoxicación.', correct: false }
      ]
    },
        {
      id: 11,
      question: 'Charizard tiene varias tareas asignadas, plazos ajustados y presión constante por parte de su supervisor. ¿Cuál es el peligro y riesgo?',
      options: [
        { letter: 'A', text: 'Peligro: carga de trabajo / Riesgo: estrés laboral, ansiedad y agotamiento emocional.', correct: true },
        { letter: 'B', text: 'Peligro: hostigamiento / Riesgo: estrés laboral', correct: false },
        { letter: 'C', text: 'Un equipo de protección personal defectuoso.', correct: false },
        { letter: 'D', text: 'Ninguna de las anteriores', correct: false }
      ]
    },
    {
      id: 12,
      question: '¿De qué tipo de peligro es Pikachu?',
      options: [
        { letter: 'A', text: 'Fuego', correct: false },
        { letter: 'B', text: 'Eléctrico', correct: true },
        { letter: 'C', text: 'Volador', correct: false },
        { letter: 'D', text: 'Acuático.', correct: false }
      ]
    },
    {
      id: 13,
      question: 'Pikachu observa el piso mojado en el área de trabajo y transita por la zona sin tomar precauciones. ¿Cuál es el riesgo?',
      options: [
        { letter: 'A', text: 'Contacto eléctrico', correct: false },
        { letter: 'B', text: 'Resbalones y caídas al mismo nivel', correct: true },
        { letter: 'C', text: 'Exposición a sustancias químicas', correct: false },
        { letter: 'D', text: 'Fatiga visual', correct: false }
      ]
    },
    {
      id: 14,
      question: 'Pikachu detecta en su área de trabajo cables sueltos y una estantería inestable en su oficina. ¿Qué debe hacer?',
      options: [
        { letter: 'A', text: 'Ignorarlos', correct: false },
        { letter: 'B', text: 'Golpear la estructura', correct: false },
        { letter: 'C', text: 'Evaluar la situación, suspender sus actividades y comunicar al su jefe inmediato y al área de SST.', correct: true },
        { letter: 'D', text: 'Ponerme otro polo encima y continuar ascendiendo.', correct: false }
      ]
    },
    {
      id: 15,
      question: '¿Qué herramienta ayuda a Pikachu a definir controles según un orden de prioridad y cuál es la medida más efectiva?',
      options: [
        { letter: 'A', text: 'El cronograma de obra / EPP', correct: false },
        { letter: 'B', text: 'La jerarquía de controles / Eliminación del peligro.', correct: true },
        { letter: 'C', text: 'El reglamento interno únicamente / Señalización.', correct: false },
        { letter: 'D', text: 'La orden de compra / Eliminación del peligro', correct: false }
      ]
    }
  ],
  2: [
     {
      id: 1,
      question: '¿Qué significa las siglas IPERC?',
      options: [
        { letter: 'A', text: 'Inspección Preventiva de Equipos y Recursos', correct: false },
        { letter: 'B', text: 'Identificación de Peligros, Evaluación de Riesgos y Determinación de Controles', correct: true },
        { letter: 'C', text: 'Informe de Prevención y Evaluación de Riesgos', correct: false },
        { letter: 'D', text: 'Índice de Peligros y Exposición al Riesgo', correct: false }
      ]
    },
    {
      id: 2,
      question: '¿Qué es un peligro?',
      options: [
        { letter: 'A', text: 'La probabilidad de que ocurra un accidente', correct: false },
        { letter: 'B', text: 'Situación o característica intrínseca de algo capaz de ocasionar daños a las personas, equipos, procesos y ambiente.', correct: true },
        { letter: 'C', text: 'Un incidente sin lesión', correct: false },
        { letter: 'D', text: 'Una acción correctiva', correct: false }
      ]
    },
    {
      id: 3,
      question: '¿Qué es un riesgo?',
      options: [
        { letter: 'A', text: 'Probabilidad de que un peligro se materialice en determinadas condiciones y genere daños a las personas, equipos y al ambiente.', correct: true },
        { letter: 'B', text: 'Un acto inseguro', correct: false },
        { letter: 'C', text: 'Un documento legal', correct: false },
        { letter: 'D', text: 'Un tipo de EPP', correct: false }
      ]
    },
    {
      id: 4,
      question: '¿Qué es un accidente de trabajo?',
      options: [
        { letter: 'A', text: 'Suceso acaecido en el curso del trabajo o en relación con el trabajo, en el que la persona afectada no sufre lesiones corporales', correct: false },
        { letter: 'B', text: 'Todo suceso repentino que sobrevenga por causa o con ocasión del trabajo y que produzca en el trabajo una lesión orgánica, una perturbación funcional, una invalidez o la muerte. ​', correct: true },
        { letter: 'C', text: 'Suceso cuyas lesiones producen la muerte del trabajador.', correct: false },
        { letter: 'D', text: 'Ninguna de las anteriores', correct: false }
      ]
    },
    {
      id: 5,
      question: '¿Qué es un incidente de trabajo?',
      options: [
        { letter: 'A', text: 'Suceso acaecido en el curso del trabajo o en relación con el trabajo, en el que la persona afectada no sufre lesiones corporales, o en el que éstas sólo requieren cuidados de primeros auxilios.', correct: true },
        { letter: 'B', text: 'Un evento que ocasiona necesariamente lesiones graves y daños materiales.', correct: false },
        { letter: 'C', text: 'Un equipo de protección personal defectuoso.', correct: false },
        { letter: 'D', text: 'Ninguna de las anteriores', correct: false }
      ]
    },
    {
      id: 6,
      question: '¿Quién debe participar en la elaboración del IPERC?',
      options: [
        { letter: 'A', text: 'Solo el área de SST', correct: false },
        { letter: 'B', text: 'Solo la gerencia', correct: false },
        { letter: 'C', text: 'Solo el área de operaciones', correct: false },
        { letter: 'D', text: 'Los trabajadores y sus organizaciones sindicales.', correct: true }
      ]
    },
    {
      id: 7,
      question: 'Pikachu identifica que el arnés roto antes de subir a la torre. ¿Qué representa esta situación?',
      options: [
        { letter: 'A', text: 'Acto subestándar', correct: false },
        { letter: 'B', text: 'Condición subestándar', correct: true },
        { letter: 'C', text: 'Riesgo tolerable', correct: false },
        { letter: 'D', text: 'Incidente', correct: false }
      ]
    },
    {
      id: 8,
      question: 'Pikachu y Ash suben a una torre sin usar sus equipos de protección de personal. ¿Qué está cometiendo?',
      options: [
        { letter: 'A', text: 'Condición subestándar', correct: false },
        { letter: 'B', text: 'Acto subestándar', correct: true },
        { letter: 'C', text: 'Peligro biológico', correct: false },
        { letter: 'D', text: 'Medida correctiva', correct: false }
      ]
    },
    {
      id: 9,
      question: 'Pikachu trabaja cerca de líneas energizadas y de un grupo electrógeno que genera mucho ruido. ¿Qué peligros y riesgos están presentes?',
      options: [
        { letter: 'A', text: 'Peligro: eléctrico y físico / Riesgo: Contacto eléctrico indirecto y directo y pérdida auditiva.', correct: true },
        { letter: 'B', text: 'Peligro: biológico / Riesgo: picaduras.', correct: false },
        { letter: 'C', text: 'Peligro: eléctrico y locativo / Riesgo: Contacto eléctrico indirecto y directo y caída a distinto nivel.', correct: false },
        { letter: 'D', text: 'Ninguna de las anteriores.', correct: false }
      ]
    },
    {
      id: 10,
      question: 'Squirtle encuentra aceite derramado y debe mover baterías pesadas manualmente. ¿Qué peligros identifica?',
      options: [
        { letter: 'A', text: 'Eléctrico y psicosocial', correct: false },
        { letter: 'B', text: 'Locativo y ergonómico', correct: true },
        { letter: 'C', text: 'Eléctrico y químico', correct: false },
        { letter: 'D', text: 'Mecánico y físico', correct: false }
      ]
    },
        {
      id: 11,
      question: 'Charizard asciende a una torre sin estar correctamente anclado. ¿Cuál es el peligro y cuál es el riesgo?',
      options: [
        { letter: 'A', text: 'Peligro: trabajo en altura / Riesgo: caída a distinto nivel', correct: true },
        { letter: 'B', text: 'Peligro: ruido / Riesgo: pérdida auditiva', correct: false },
        { letter: 'C', text: 'Peligro: lluvia / Riesgo: resfrío', correct: false },
        { letter: 'D', text: 'Peligro: trabajo en altura / Riesgo: quemadura leve', correct: false }
      ]
    },
    {
      id: 12,
      question: '¿De qué tipo de peligro es Pikachu?',
      options: [
        { letter: 'A', text: 'Fuego', correct: false },
        { letter: 'B', text: 'Eléctrico', correct: true },
        { letter: 'C', text: 'Volador', correct: false },
        { letter: 'D', text: 'Acuático.', correct: false }
      ]
    },
    {
      id: 13,
      question: 'Pikachu conduce hacia una estación durante la noche y con lluvia intensa. ¿Cuál es el riesgo?',
      options: [
        { letter: 'A', text: 'Contacto eléctrico', correct: false },
        { letter: 'B', text: 'Colisión, atropello o volcadura', correct: true },
        { letter: 'C', text: 'Exposición a sustancias químicas', correct: false },
        { letter: 'D', text: 'Quemaduras', correct: false }
      ]
    },
    {
      id: 14,
      question: 'Pikachu detecta nidos de avispas y la estructura de la torre en mal estado. ¿Qué debe hacer?',
      options: [
        { letter: 'A', text: 'Ignorarlos', correct: false },
        { letter: 'B', text: 'Golpear la estructura', correct: false },
        { letter: 'C', text: 'Evaluar la situación, suspender sus actividades y comunicar al su jefe inmediato y al área de SST.', correct: true },
        { letter: 'D', text: 'Ponerme otro polo encima y continuar ascendiendo.', correct: false }
      ]
    },
    {
      id: 15,
      question: '¿Qué herramienta ayuda a Pikachu a definir controles según un orden de prioridad y cuál es la medida más efectiva?',
      options: [
        { letter: 'A', text: 'El cronograma de obra / EPP', correct: false },
        { letter: 'B', text: 'La jerarquía de controles / Eliminación del peligro.', correct: true },
        { letter: 'C', text: 'El reglamento interno únicamente / Señalización.', correct: false },
        { letter: 'D', text: 'La orden de compra / Eliminación del peligro', correct: false }
      ]
    }
  ]
};

const MISSION_TITLES: Record<number, string> = {
  1: 'PERSONAL ADMINISTRATIVO',
  2: 'PERSONAL OPERATIVO'
};

interface Answer {
  questionId: number;
  question: string;
  userAnswer: string;
  userAnswerText: string;
  correctAnswer: string;
  correctAnswerText: string;
  isCorrect: boolean;
}

export function MissionQuiz() {
  const navigate = useNavigate();
  const { missionId } = useParams<{ missionId: string }>();
  const mission = parseInt(missionId || '1');
  
  const questions = MISSIONS_QUESTIONS[mission] || [];
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  
  // Generar sessionId único para este intento (permite N intentos, evita duplicado en reload)
  const sessionId = useMemo(() => Math.random().toString(36).substring(2, 11), []);

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleSelectAnswer = (letter: string) => {
    if (!answered) {
      setSelectedAnswer(letter);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer) {
      const selectedOption = currentQuestion.options.find(opt => opt.letter === selectedAnswer);
      const correctOption = currentQuestion.options.find(opt => opt.correct);
      const isCorrect = selectedOption?.correct ?? false;
      
      if (isCorrect) {
        setScore(score + 1);
      }

      // Guardar la respuesta detallada
      const newAnswer: Answer = {
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        userAnswer: selectedAnswer,
        userAnswerText: selectedOption?.text || '',
        correctAnswer: correctOption?.letter || '',
        correctAnswerText: correctOption?.text || '',
        isCorrect: isCorrect
      };

      setAnswers([...answers, newAnswer]);
      setAnswered(true);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      const percentage = (score / questions.length) * 100;
      navigate(`/mission-results/${mission}`, {
        state: { 
          score, 
          total: questions.length,
          answers: answers,
          sessionId: sessionId
        }
      });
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
        {answered && !currentQuestion.options.find(opt => opt.letter === selectedAnswer)?.correct && (
          <div className="result-message">
            <p className="result-incorrect">Respuesta incorrecta. La opción correcta es: {currentQuestion.options.find(opt => opt.correct)?.letter}</p>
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