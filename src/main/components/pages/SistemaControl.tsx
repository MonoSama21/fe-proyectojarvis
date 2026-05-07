import React, { useState, useEffect } from 'react';
import farmApiClient from '../../services/farmApiClient';
import Header from '../sections/Header';
import Sidebar from '../sections/Sidebar';

interface Maquina {
  id: number;
  name: string;
  status: number;
}

interface ControlListResponse {
  data: Maquina[];
  [key: string]: any;
}

const SistemaControl: React.FC = () => {
  const [maquinas, setMaquinas] = useState<Maquina[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchMaquinas();
  }, []);

  const fetchMaquinas = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await farmApiClient.post('/device_chunk/control_list', {
        room_id: 8613
      });

      if (response.data && response.data.data) {
        setMaquinas(response.data.data);
      } else {
        setError('No se pudo obtener la información de máquinas');
      }
    } catch (err: any) {
      console.error('Error fetching machines:', err);
      setError(err.response?.data?.message || 'Error al obtener el estado de las máquinas');
    } finally {
      setLoading(false);
    }
  };

  const getStatusText = (status: number): string => {
    switch (status) {
      case 5:
        return 'ABIERTO';
      case 6:
        return 'CERRAR';
      case 0:
        return 'NO ABIERTO';
      default:
        return 'NO RECONOCIDO';
    }
  };

  const getStatusColor = (status: number): string => {
    switch (status) {
      case 5:
        return 'bg-green-100 border-green-300 text-green-800';
      case 6:
        return 'bg-red-100 border-red-300 text-red-800';
      case 0:
        return 'bg-gray-100 border-gray-300 text-gray-800';
      default:
        return 'bg-yellow-100 border-yellow-300 text-yellow-800';
    }
  };

  const getStatusBulbColor = (status: number): string => {
    switch (status) {
      case 5:
        return '#10b981'; // verde
      case 6:
        return '#ef4444'; // rojo
      case 0:
        return '#6b7280'; // gris
      default:
        return '#eab308'; // amarillo
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />

      <main className="ml-0 md:ml-64 pt-16 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Título */}
          <div className="mb-6 mt-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-extrabold text-blue-900 tracking-tight">
                SISTEMA DE CONTROL DE MÁQUINAS AGRÍCOLAS
              </h1>
              <p className="text-gray-600 text-sm mt-2">
                Estado en tiempo real de máquinas agrícolas
              </p>
            </div>
            <button
              onClick={fetchMaquinas}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold rounded-lg shadow-md transition-all duration-200"
            >
              <svg className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refrescar
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-6 py-4 rounded-lg mb-6">
              <p className="font-semibold">{error}</p>
              <button
                onClick={fetchMaquinas}
                className="mt-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700"
              >
                Reintentar
              </button>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-16">
              <div className="text-center">
                <div className="inline-block">
                  <svg
                    className="animate-spin h-12 w-12 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                </div>
                <p className="mt-4 text-gray-600 font-medium">Cargando estado de máquinas...</p>
              </div>
            </div>
          )}

          {/* Machines Grid */}
          {!loading && !error && maquinas.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {maquinas.map((maquina) => (
                <div
                  key={maquina.id}
                  className={`p-5 rounded-xl border-2 shadow-md transition-all hover:shadow-lg ${getStatusColor(
                    maquina.status
                  )}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold">Máquina {maquina.name}</h3>
                      <p className="text-xs opacity-70 mt-0.5">ID: {maquina.id}</p>
                    </div>
                    <svg
                      className="w-14 h-14 flex-shrink-0 ml-2"
                      viewBox="0 0 24 24"
                      fill={getStatusBulbColor(maquina.status)}
                      opacity="0.8"
                    >
                      {/* Bulbo de la bombilla */}
                      <circle cx="12" cy="8" r="4" />
                      {/* Base de la bombilla */}
                      <rect x="10" y="12" width="4" height="2" rx="1" />
                      {/* Rosca */}
                      <rect x="10" y="14" width="4" height="1" rx="0.5" />
                      <rect x="10" y="15.5" width="4" height="1" rx="0.5" />
                      {/* Contacto */}
                      <circle cx="12" cy="18" r="0.8" />
                    </svg>
                  </div>

                  <div className="bg-white bg-opacity-40 rounded-lg p-3">
                    <p className="text-xs uppercase font-bold tracking-wider opacity-75 mb-1">
                      Estado
                    </p>
                    <p className="text-sm font-bold">{getStatusText(maquina.status)}</p>
                  </div>

                  <div className="mt-3 text-xs opacity-70">
                    <p>Código: {maquina.status}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && maquinas.length === 0 && (
            <div className="bg-white rounded-2xl shadow-md p-12 text-center border border-gray-100">
              <svg
                className="mx-auto h-12 w-12 text-gray-400 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sin máquinas disponibles</h3>
              <p className="text-gray-500 mb-4">
                No hay máquinas para mostrar en este momento.
              </p>
              <button
                onClick={fetchMaquinas}
                className="inline-flex items-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700"
              >
                Actualizar
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default SistemaControl;
