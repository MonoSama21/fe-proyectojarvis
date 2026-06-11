/**
 * Componente de previsualización de certificado
 */

import React, { useEffect, useState } from 'react';
import { CertificateData, CertificateConfig, DEFAULT_CERTIFICATE_CONFIG } from './types';
import { getCertificateDataUrl, downloadCertificate } from './certificateGenerator';

interface CertificatePreviewProps {
  data: CertificateData;
  config?: CertificateConfig;
  onDownload?: () => void;
  isLoading?: boolean;
}

export const CertificatePreview: React.FC<CertificatePreviewProps> = ({
  data,
  config = DEFAULT_CERTIFICATE_CONFIG,
  onDownload,
  isLoading = false
}) => {
  const [pdfDataUrl, setPdfDataUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const loadCertificate = async () => {
      try {
        setLoading(true);
        setError('');
        const url = await getCertificateDataUrl(data, config);
        setPdfDataUrl(url);
      } catch (err) {
        console.error('Error generando certificado:', err);
        setError('Error al generar el certificado');
      } finally {
        setLoading(false);
      }
    };

    loadCertificate();
  }, [data, config]);

  const handleDownload = async () => {
    try {
      await downloadCertificate(data, undefined, config);
      onDownload?.();
    } catch (err) {
      console.error('Error descargando certificado:', err);
      setError('Error al descargar el certificado');
    }
  };

  if (loading || isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-gray-50 rounded-lg">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-600">Generando certificado...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-red-50 rounded-lg border border-red-200">
        <p className="text-red-600 font-medium">{error}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Vista previa */}
      {pdfDataUrl && (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <iframe
            src={pdfDataUrl}
            className="w-full h-96 md:h-[600px] border-0"
            title="Certificate Preview"
          />
        </div>
      )}

      {/* Botones de acción */}
      <div className="flex gap-3 justify-center">
        
      </div>

      {/* Información del certificado */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-gray-600 font-semibold">Nombre</p>
            <p className="text-gray-900">{data.nombreCompleto}</p>
          </div>
          <div>
            <p className="text-gray-600 font-semibold">DNI</p>
            <p className="text-gray-900">{data.dni}</p>
          </div>
          <div>
            <p className="text-gray-600 font-semibold">Misión</p>
            <p className="text-gray-900">{data.missionName}</p>
          </div>
          <div>
            <p className="text-gray-600 font-semibold">Puntaje</p>
            <p className="text-gray-900">{data.score}/{data.total} ({data.percentage}%)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificatePreview;
