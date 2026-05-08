import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import Sidebar from "../sections/Sidebar";
import Header from "../sections/Header";
import apiClient from "../../services/apiClient";
import '../../styles/RegistrosLayout.css';

interface Registro {
  id: number;
  nombreCompleto: string;
  dni: string;
  cargo: string;
  missionName: string;
  score: number;
  total: number;
  percentage: number;
  approved: boolean;
  completedAt: string;
}

const RegistrosPage = () => {
  const [registros, setRegistros] = useState<Registro[]>([]);
  const [loading, setLoading] = useState(true);
  const [paginaActual, setPaginaActual] = useState(1);
  const [registrosPorPagina, setRegistrosPorPagina] = useState(10);

  // 🔍 filtros
  const [buscar, setBuscar] = useState("");
  const [filtro, setFiltro] = useState("todos");

  useEffect(() => {
    obtenerRegistros();
  }, []);

  const obtenerRegistros = async () => {
    setLoading(true);
    try {
      const res = await apiClient.get("/registros", {
        params: {
          all: true,
          page: 1,
          limit: 10000,
        },
      });

      const payload = res.data;
      const items = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.items)
          ? payload.items
          : [];

      setRegistros(items);
      setPaginaActual(1);
    } catch (err) {
      console.error(err);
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
      Mision: registro.missionName,
      Puntaje: `${registro.score}/${registro.total}`,
      Porcentaje: `${registro.percentage}%`,
      Resultado: registro.approved ? "Aprobado" : "Desaprobado",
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

    return coincideBusqueda && coincideFiltro;
  });

  const totalPaginas = Math.max(1, Math.ceil(registrosFiltrados.length / registrosPorPagina));

  useEffect(() => {
    setPaginaActual(1);
  }, [buscar, filtro, registrosPorPagina]);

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
                REGISTRO DE MISIONES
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
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>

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

                {/* SELECT FILTRO */}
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
                  <option value="todos">Todos</option>
                  <option value="aprobados">Aprobados</option>
                  <option value="desaprobados">Desaprobados</option>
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
                        <th>Misión</th>
                        <th>Puntaje</th>
                        <th>%</th>
                        <th>Resultado</th>
                        <th>Fecha</th>
                      </tr>
                    </thead>

                    <tbody>
                      {registrosPaginados.map((r) => (
                        <tr key={r.id}>
                          <td>{r.id}</td>
                          <td>{r.nombreCompleto}</td>
                          <td>{r.dni}</td>
                          <td>{r.cargo}</td>
                          <td>{r.missionName}</td>
                          <td>{r.score}/{r.total}</td>
                          <td>{r.percentage}%</td>
                          <td>
                            <span className={`badge ${r.approved ? "badge-success" : "badge-error"}`}>
                              {r.approved ? "Aprobado" : "Desaprobado"}
                            </span>
                          </td>
                          <td>{formatearFecha(r.completedAt)}</td>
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
      </div>
    </div>
  );
};

export default RegistrosPage;