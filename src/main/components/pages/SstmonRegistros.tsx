import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import Sidebar from "../sections/Sidebar";
import Header from "../sections/Header";
import apiClient from "../../services/apiClient";
import '../../styles/RegistrosLayout.css';
import { CertificatePreview } from "../utils/certificate/CertificatePreview";
import { CertificateData } from "../utils/certificate/types";

interface Answer {
  questionId: number;
  question: string;
  userAnswer: string;
  userAnswerText: string;
  correctAnswer: string;
  correctAnswerText: string;
  isCorrect: boolean;
}

interface Registro {
  id: number;
  nombreCompleto: string;
  dni: string;
  cargo: string;
  area?: string;
  missionName: string;
  score: number;
  total: number;
  percentage: number;
  approved: boolean;
  completedAt: string;
  answers?: Answer[];
}

const RegistrosSstmonPage = () => {
  const [registros, setRegistros] = useState<Registro[]>([]);
  const [loading, setLoading] = useState(true);
  const [paginaActual, setPaginaActual] = useState(1);
  const [registrosPorPagina, setRegistrosPorPagina] = useState(10);
  const [showModal, setShowModal] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Answer[]>([]);
  const [selectedRegistro, setSelectedRegistro] = useState<Registro | null>(null);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [certificateData, setCertificateData] = useState<CertificateData | null>(null);

  // 🔍 filtros
  const [buscar, setBuscar] = useState("");
  const [filtro, setFiltro] = useState("todos");
  const [filtroArea, setFiltroArea] = useState("todos");

  useEffect(() => {
    obtenerRegistros();
  }, []);

  const obtenerRegistros = async () => {
    setLoading(true);
    try {
      const res = await apiClient.get("/registros", {
        params: {
          pagina: 1,
          limite: 10000,
        },
      });

      const payload = res.data;
      const items = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.items)
          ? payload.items
          : [];

      // Asegurar que cada registro tenga el campo answers
      const registrosConAnswers = items.map((reg: any) => ({
        ...reg,
        answers: reg.answers || []
      }));

      setRegistros(registrosConAnswers);
      setPaginaActual(1);
    } catch (err) {
      console.error('Error al obtener registros:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    obtenerRegistros();
  };

  const handleDownloadExcel = () => {
    if (registros.length === 0) return;

    const dataForExcel = registros.map((registro) => ({
      ID: registro.id,
      Nombre: registro.nombreCompleto,
      DNI: registro.dni,
      Cargo: registro.cargo,
      Area: registro.area,
      Mision: registro.missionName,
      Puntaje: `${registro.score}/${registro.total}`,
      Porcentaje: `${registro.percentage}%`,
      Resultado: registro.approved ? "Aprobado" : "Desaprobado",
      Pregunta_1: registro.answers?.[0]?.isCorrect ? "✓" : "✗",
      Pregunta_2: registro.answers?.[1]?.isCorrect ? "✓" : "✗",
      Pregunta_3: registro.answers?.[2]?.isCorrect ? "✓" : "✗",
      Pregunta_4: registro.answers?.[3]?.isCorrect ? "✓" : "✗",
      Pregunta_5: registro.answers?.[4]?.isCorrect ? "✓" : "✗",
      Pregunta_6: registro.answers?.[5]?.isCorrect ? "✓" : "✗",
      Pregunta_7: registro.answers?.[6]?.isCorrect ? "✓" : "✗",
      Pregunta_8: registro.answers?.[7]?.isCorrect ? "✓" : "✗",
      Pregunta_9: registro.answers?.[8]?.isCorrect ? "✓" : "✗",
      Pregunta_10: registro.answers?.[9]?.isCorrect ? "✓" : "✗",
      Pregunta_11: registro.answers?.[10]?.isCorrect ? "✓" : "✗",
      Pregunta_12: registro.answers?.[11]?.isCorrect ? "✓" : "✗",
      Pregunta_13: registro.answers?.[12]?.isCorrect ? "✓" : "✗",
      Pregunta_14: registro.answers?.[13]?.isCorrect ? "✓" : "✗",
      Pregunta_15: registro.answers?.[14]?.isCorrect ? "✓" : "✗",


      Fecha: formatearFecha(registro.completedAt),
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataForExcel);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Registros");
    XLSX.writeFile(workbook, `registros_misiones_${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  // 🔎 filtrado
  const registrosFiltrados = registros.filter((r) => {
    const coincideBusqueda =
      r.nombreCompleto.toLowerCase().includes(buscar.toLowerCase()) ||
      r.dni.includes(buscar) ||
      r.cargo.toLowerCase().includes(buscar.toLowerCase()) ||
      r.missionName.toLowerCase().includes(buscar.toLowerCase());

    const coincideFiltro =
      filtro === "todos" ||
      (filtro === "aprobados" && r.approved) ||
      (filtro === "desaprobados" && !r.approved);

    const coincideArea =
      filtroArea === "todos" ||
      (r.area && r.area.toLowerCase() === filtroArea.toLowerCase());

    return coincideBusqueda && coincideFiltro && coincideArea;
  });

  const totalPaginas = Math.max(1, Math.ceil(registrosFiltrados.length / registrosPorPagina));

  useEffect(() => {
    setPaginaActual(1);
  }, [buscar, filtro, filtroArea, registrosPorPagina]);

  useEffect(() => {
    if (paginaActual > totalPaginas) {
      setPaginaActual(totalPaginas);
    }
  }, [paginaActual, totalPaginas]);

  const inicio = (paginaActual - 1) * registrosPorPagina;
  const fin = inicio + registrosPorPagina;
  const registrosPaginados = registrosFiltrados.slice(inicio, fin);

  const formatearFecha = (fecha: string) =>
    new Date(fecha).toLocaleString("es-ES");

  const openDetailModal = (registro: Registro) => {
    setSelectedRegistro(registro);
    const answersData = registro.answers && Array.isArray(registro.answers) ? registro.answers : [];
    console.log('Abriendo modal con respuestas:', answersData);
    setSelectedAnswers(answersData);
    setShowModal(true);
  };

  const closeDetailModal = () => {
    setShowModal(false);
    setSelectedAnswers([]);
    setSelectedRegistro(null);
  };

  const openCertificateModal = (registro: Registro) => {
    const certData: CertificateData = {
      nombreCompleto: registro.nombreCompleto,
      dni: registro.dni,
      cargo: registro.cargo,
      area: registro.area || "N/A",
      missionId: registro.id,
      missionName: registro.missionName,
      score: registro.score,
      total: registro.total,
      percentage: registro.percentage,
      approved: registro.approved,
      pokeball: "https://res.cloudinary.com/dvrsdqsl1/image/upload/v1777963768/pokeball_w4kzn0.png",
      date: registro.completedAt
    };
    setCertificateData(certData);
    setShowCertificateModal(true);
  };

  const closeCertificateModal = () => {
    setShowCertificateModal(false);
    setCertificateData(null);
  };

  return (
    <div className="layout">
      <Sidebar />

      <div className="layout-content">
        <div className="layout-header">
          <Header />
        </div>

        <main className="layout-main">
          <div className="container">

            {/* HEADER + BOTÓN */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
              <h1 style={{ fontSize: "24px", fontWeight: "bold" }}>
                REGISTRO - SSTMON
              </h1>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button
                  onClick={handleDownloadExcel}
                  disabled={registros.length === 0}
                  style={{
                    padding: "8px 14px",
                    background: registros.length === 0 ? "#9ca3af" : "#16a34a",
                    color: "white",
                    borderRadius: "8px",
                    border: "none",
                    cursor: registros.length === 0 ? "not-allowed" : "pointer",
                    fontSize: "14px",
                    fontWeight: "500"
                  }}
                >
                  Descargar Excel
                </button>

              <button
                onClick={handleRefresh}
                style={{
                  padding: "8px 14px",
                  background: "#2563eb",
                  color: "white",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "500"
                }}
              >
                Actualizar
              </button>
              </div>
            </div>

            {/* FILTROS */}
            <div className="card" style={{ padding: "16px", marginBottom: "16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "10px" }}>

                {/* BUSCADOR */}
                <input
                  type="text"
                  placeholder="Buscar por nombre, DNI, cargo..."
                  value={buscar}
                  onChange={(e) => setBuscar(e.target.value)}
                  style={{
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #d1d5db",
                    fontSize: "14px"
                  }}
                />

                {/* SELECT FILTRO RESULTADO */}
                <select
                  value={filtro}
                  onChange={(e) => setFiltro(e.target.value)}
                  style={{
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #d1d5db",
                    fontSize: "14px"
                  }}
                >
                  <option value="todos">Resultado: Todos</option>
                  <option value="aprobados">Aprobados</option>
                  <option value="desaprobados">Desaprobados</option>
                </select>

                {/* SELECT FILTRO ÁREA */}
                <select
                  value={filtroArea}
                  onChange={(e) => setFiltroArea(e.target.value)}
                  style={{
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #d1d5db",
                    fontSize: "14px"
                  }}
                >
                  <option value="todos">Área: Todas</option>
                  <option value="FLM Entel">FLM Entel</option>
                  <option value="FLM IPT">FLM IPT</option>
                  <option value="Proyecto Orygen">Proyecto Orygen</option>
                  <option value="Proyecto San Fernando">Proyecto San Fernando</option>
                  <option value="Proyecto Chinalco">Proyecto Chinalco</option>
                  <option value="Proyecto Hispasat">Proyecto Hispasat</option>
                  <option value="Proyecto Radares">Proyecto Radares</option>
                  <option value="ICATEC">ICATEC</option>
                  <option value="Proyecto Claro">Proyecto Claro</option>
                  <option value="Proyecto WOW">Proyecto WOW</option>
                  <option value="Consorcio Antanka">Consorcio Antanka</option>
                  <option value="Proyecto de Matenimiento Aeropuerto">Proyecto de Matenimiento Aeropuerto</option>
                  <option value="Proyecto L2ML">Proyecto L2ML</option>
                </select>
              </div>
            </div>

            {/* TABLA Y PAGINACIÓN */}
            {loading ? (
              <div style={{ textAlign: "center", padding: "40px" }}>
                <p>Cargando registros...</p>
              </div>
            ) : registrosFiltrados.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px" }}>
                <p style={{ color: "#6b7280" }}>No hay registros que coincidan con tu búsqueda.</p>
              </div>
            ) : (
              <>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>DNI</th>
                        <th>Cargo</th>
                        <th>Área</th>
                        <th>Misión</th>
                        <th>Puntaje</th>
                        <th>%</th>
                        <th>Resultado</th>
                        <th>Fecha</th>
                        <th>Detalle</th>
                      </tr>
                    </thead>

                    <tbody>
                      {registrosPaginados.map((r) => (
                        <tr key={r.id}>
                          <td>{r.id}</td>
                          <td>{r.nombreCompleto}</td>
                          <td>{r.dni}</td>
                          <td>{r.cargo}</td>
                          <td>{r.area || "N/A"}</td>
                          <td>{r.missionName}</td>
                          <td>{r.score}/{r.total}</td>
                          <td>{r.percentage}%</td>
                          <td>
                            <span className={`badge ${r.approved ? "badge-success" : "badge-error"}`}>
                              {r.approved ? "Aprobado" : "Desaprobado"}
                            </span>
                          </td>
                          <td>{formatearFecha(r.completedAt)}</td>
                          <td>
                            <div style={{
                              display: "flex",
                              gap: "8px",
                              alignItems: "center"
                            }}>
                              <button
                                onClick={() => openDetailModal(r)}
                                aria-label="Ver detalle"
                                title="Ver detalle"
                                style={{
                                  padding: "6px 10px",
                                  background: "#3b82f6",
                                  color: "white",
                                  border: "none",
                                  borderRadius: "6px",
                                  cursor: "pointer",
                                  fontSize: "12px",
                                  fontWeight: "500",
                                  display: "inline-flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  lineHeight: 0
                                }}
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                  focusable="false"
                                >
                                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                                  <circle cx="12" cy="12" r="3" />
                                </svg>
                              </button>

                              {r.approved && (
                                <button
                                  onClick={() => openCertificateModal(r)}
                                  aria-label="Ver certificado"
                                  title="Ver certificado"
                                  style={{
                                    padding: "6px 10px",
                                    background: "#10b981",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "6px",
                                    cursor: "pointer",
                                    fontSize: "12px",
                                    fontWeight: "500",
                                    display: "inline-flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    lineHeight: 0
                                  }}
                                >
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    focusable="false"
                                  >
                                    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-3 7h3m-3 4h3" />
                                  </svg>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* PAGINACIÓN */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                    flexWrap: "wrap",
                    padding: "12px 16px",
                    borderTop: "1px solid #e5e7eb",
                    borderRadius: "0 0 8px 8px",
                    backgroundColor: "#f9fafb"
                  }}
                >
                  <div style={{ fontSize: "14px", color: "#4b5563", fontWeight: "500" }}>
                    Mostrando {inicio + 1} - {Math.min(fin, registrosFiltrados.length)} de {registrosFiltrados.length}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <label htmlFor="registrosPorPagina" style={{ fontSize: "14px", color: "#374151", fontWeight: "500" }}>
                      Filas por página:
                    </label>
                    <select
                      id="registrosPorPagina"
                      value={registrosPorPagina}
                      onChange={(e) => setRegistrosPorPagina(Number(e.target.value))}
                      style={{
                        padding: "6px 8px",
                        borderRadius: "6px",
                        border: "1px solid #d1d5db",
                        fontSize: "13px",
                        cursor: "pointer"
                      }}
                    >
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                      <option value={50}>50</option>
                      <option value={100}>100</option>
                    </select>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <button
                      onClick={() => setPaginaActual((prev) => Math.max(1, prev - 1))}
                      disabled={paginaActual === 1}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "6px",
                        border: "1px solid #d1d5db",
                        background: paginaActual === 1 ? "#f3f4f6" : "#ffffff",
                        color: paginaActual === 1 ? "#9ca3af" : "#374151",
                        cursor: paginaActual === 1 ? "not-allowed" : "pointer",
                        fontSize: "13px",
                        fontWeight: "500"
                      }}
                    >
                      ← Anterior
                    </button>

                    <span
                      style={{
                        minWidth: "60px",
                        textAlign: "center",
                        fontWeight: "600",
                        fontSize: "14px",
                        color: "#374151"
                      }}
                    >
                      {paginaActual} / {totalPaginas}
                    </span>

                    <button
                      onClick={() => setPaginaActual((prev) => Math.min(totalPaginas, prev + 1))}
                      disabled={paginaActual === totalPaginas}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "6px",
                        border: "1px solid #d1d5db",
                        background: paginaActual === totalPaginas ? "#f3f4f6" : "#ffffff",
                        color: paginaActual === totalPaginas ? "#9ca3af" : "#374151",
                        cursor: paginaActual === totalPaginas ? "not-allowed" : "pointer",
                        fontSize: "13px",
                        fontWeight: "500"
                      }}
                    >
                      Siguiente →
                    </button>
                  </div>
                </div>
              </>
            )}

          </div>
        </main>

        {/* MODAL DE DETALLES */}
        {showModal && (
          <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000
          }}>
            <div style={{
              background: "white",
              borderRadius: "12px",
              maxWidth: "900px",
              width: "90%",
              maxHeight: "90vh",
              overflow: "auto",
              padding: "24px"
            }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
                borderBottom: "2px solid #e5e7eb",
                paddingBottom: "12px"
              }}>
                <h2 style={{ fontSize: "20px", fontWeight: "bold" }}>
                  Detalles de Respuestas
                </h2>
                <button
                  onClick={closeDetailModal}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "24px",
                    cursor: "pointer",
                    color: "#6b7280"
                  }}
                >
                  ×
                </button>
              </div>

              {selectedRegistro && (
                <div style={{ marginBottom: "20px" }}>
                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: "12px",
                    padding: "16px",
                    backgroundColor: "#f9fafb",
                    borderRadius: "8px",
                    marginBottom: "20px"
                  }}>
                    <div>
                      <span style={{ fontWeight: "600", color: "#374151" }}>Nombre:</span> {selectedRegistro.nombreCompleto}
                    </div>
                    <div>
                      <span style={{ fontWeight: "600", color: "#374151" }}>DNI:</span> {selectedRegistro.dni}
                    </div>
                    <div>
                      <span style={{ fontWeight: "600", color: "#374151" }}>Cargo:</span> {selectedRegistro.cargo}
                    </div>
                    <div>
                      <span style={{ fontWeight: "600", color: "#374151" }}>Misión:</span> {selectedRegistro.missionName}
                    </div>
                    <div>
                      <span style={{ fontWeight: "600", color: "#374151" }}>Puntaje:</span> {selectedRegistro.score}/{selectedRegistro.total}
                    </div>
                    <div>
                      <span style={{ fontWeight: "600", color: "#374151" }}>Porcentaje:</span> {selectedRegistro.percentage}%
                    </div>
                  </div>
                </div>
              )}

              <div style={{ marginBottom: "20px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "12px", color: "#1f2937" }}>
                  Respuestas ({selectedAnswers.length} preguntas)
                </h3>
                
                {selectedAnswers.length > 0 ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {selectedAnswers.map((answer, index) => (
                      <div key={index} style={{
                        padding: "16px",
                        border: `2px solid ${answer.isCorrect ? "#10b981" : "#ef4444"}`,
                        borderRadius: "8px",
                        backgroundColor: answer.isCorrect ? "#f0fdf4" : "#fef2f2"
                      }}>
                        <div style={{
                          marginBottom: "12px",
                          paddingBottom: "12px",
                          borderBottom: "1px solid #e5e7eb"
                        }}>
                          <p style={{
                            fontWeight: "600",
                            color: "#1f2937",
                            marginBottom: "8px"
                          }}>
                            P{answer.questionId}: {answer.question}
                          </p>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                          <div>
                            <p style={{ fontSize: "12px", fontWeight: "600", color: "#6b7280", marginBottom: "4px" }}>
                              TU RESPUESTA
                            </p>
                            <p style={{
                              padding: "8px 12px",
                              backgroundColor: "white",
                              borderRadius: "6px",
                              border: `1px solid ${answer.isCorrect ? "#10b981" : "#ef4444"}`,
                              fontWeight: "500",
                              color: answer.isCorrect ? "#047857" : "#dc2626"
                            }}>
                              <span style={{ fontWeight: "bold", fontSize: "14px" }}>
                                {answer.userAnswer}
                              </span> - {answer.userAnswerText}
                            </p>
                            {answer.isCorrect && (
                              <div style={{
                                marginTop: "8px",
                                padding: "6px 8px",
                                backgroundColor: "#d1fae5",
                                borderRadius: "4px",
                                color: "#047857",
                                fontWeight: "600",
                                fontSize: "13px",
                                textAlign: "center"
                              }}>
                                ✓ CORRECTA
                              </div>
                            )}
                          </div>

                          <div>
                            <p style={{ fontSize: "12px", fontWeight: "600", color: "#6b7280", marginBottom: "4px" }}>
                              RESPUESTA CORRECTA
                            </p>
                            <p style={{
                              padding: "8px 12px",
                              backgroundColor: "white",
                              borderRadius: "6px",
                              border: "1px solid #10b981",
                              fontWeight: "500",
                              color: "#047857"
                            }}>
                              <span style={{ fontWeight: "bold", fontSize: "14px" }}>
                                {answer.correctAnswer}
                              </span> - {answer.correctAnswerText}
                            </p>
                            {!answer.isCorrect && (
                              <div style={{
                                marginTop: "8px",
                                padding: "6px 8px",
                                backgroundColor: "#fee2e2",
                                borderRadius: "4px",
                                color: "#dc2626",
                                fontWeight: "600",
                                fontSize: "13px",
                                textAlign: "center"
                              }}>
                                ✗ INCORRECTA
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: "#6b7280", textAlign: "center", padding: "20px" }}>
                    No hay respuestas disponibles
                  </p>
                )}
              </div>

              <div style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "12px",
                paddingTop: "20px",
                borderTop: "1px solid #e5e7eb"
              }}>
                <button
                  onClick={closeDetailModal}
                  style={{
                    padding: "10px 20px",
                    background: "#6b7280",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "600"
                  }}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL DE CERTIFICADO */}
        {showCertificateModal && certificateData && (
          <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1001
          }}>
            <div style={{
              background: "white",
              borderRadius: "12px",
              maxWidth: "1000px",
              width: "95%",
              maxHeight: "90vh",
              overflow: "auto",
              padding: "24px"
            }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
                borderBottom: "2px solid #e5e7eb",
                paddingBottom: "12px"
              }}>
                <h2 style={{ fontSize: "20px", fontWeight: "bold" }}>
                  CERTIFICADO - {certificateData.nombreCompleto}
                </h2>
                <button
                  onClick={closeCertificateModal}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "24px",
                    cursor: "pointer",
                    color: "#6b7280"
                  }}
                >
                  ×
                </button>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <CertificatePreview 
                  data={certificateData}
                  onDownload={() => {
                    console.log('Certificado descargado');
                  }}
                />
              </div>

              <div style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "12px",
                paddingTop: "20px",
                borderTop: "1px solid #e5e7eb"
              }}>
                <button
                  onClick={closeCertificateModal}
                  style={{
                    padding: "10px 20px",
                    background: "#6b7280",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "600"
                  }}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegistrosSstmonPage;