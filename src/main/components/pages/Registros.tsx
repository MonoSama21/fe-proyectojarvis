import React, { useEffect, useState } from "react";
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

  // 🔍 filtros
  const [buscar, setBuscar] = useState("");
  const [filtro, setFiltro] = useState("todos");

  useEffect(() => {
    obtenerRegistros();
  }, []);

  const obtenerRegistros = async () => {
    setLoading(true);
    try {
      const res = await apiClient.get("/registros");
      setRegistros(res.data?.items || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    obtenerRegistros();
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
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
              <h1 style={{ fontSize: "24px", fontWeight: "bold" }}>
                REGISTRO DE MISIONES
              </h1>

              <button
                onClick={handleRefresh}
                style={{
                  padding: "8px 14px",
                  background: "#2563eb",
                  color: "white",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer"
                }}
              >
                Refrescar
              </button>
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
                    border: "1px solid #d1d5db"
                  }}
                />

                {/* SELECT */}
                <select
                  value={filtro}
                  onChange={(e) => setFiltro(e.target.value)}
                  style={{
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #d1d5db"
                  }}
                >
                  <option value="todos">Todos</option>
                  <option value="aprobados">Aprobados</option>
                  <option value="desaprobados">Desaprobados</option>
                </select>
              </div>
            </div>

            {/* TABLA */}
            <div className="card">
              {loading ? (
                <div className="loader">Cargando...</div>
              ) : registrosFiltrados.length === 0 ? (
                <div className="loader">No hay registros</div>
              ) : (
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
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
                      {registrosFiltrados.map((r) => (
                        <tr key={r.id}>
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
              )}
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default RegistrosPage;