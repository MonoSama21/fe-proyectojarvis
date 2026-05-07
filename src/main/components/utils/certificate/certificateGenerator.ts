/**
 * Generador de Certificado en PDF
 * Formato: Horizontal (Landscape)
 */

import jsPDF from 'jspdf';
import { CertificateData, CertificateConfig, DEFAULT_CERTIFICATE_CONFIG } from './types';

/**
 * Carga una imagen desde una URL
 */
const loadImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    // NO usar crossOrigin para archivos locales/públicos
    if (src.startsWith('http')) {
      img.crossOrigin = 'Anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
};

/**
 * Convierte una imagen HTML a base64
 */
const imageToBase64 = (img: HTMLImageElement): string => {
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('No se pudo obtener el contexto del canvas');
  ctx.drawImage(img, 0, 0);
  return canvas.toDataURL('image/png');
};

/**
 * Genera un certificado en PDF (formato horizontal)
 */
export const generateCertificatePDF = async (
  data: CertificateData,
  config: CertificateConfig = DEFAULT_CERTIFICATE_CONFIG,
  returnDataUrl: boolean = false
): Promise<jsPDF | string> => {
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = pdf.internal.pageSize.getWidth(); // 297mm
  const pageHeight = pdf.internal.pageSize.getHeight(); // 210mm
  const margin = 15;
  const contentWidth = pageWidth - 2 * margin;

  // ===============================
  // FONDO BLANCO
  // ===============================
  pdf.setFillColor(255, 255, 255);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');

  // ===============================
  // BORDE DECORATIVO
  // ===============================
  pdf.setDrawColor(config.borderColor.r, config.borderColor.g, config.borderColor.b);
  pdf.setLineWidth(1);
  pdf.rect(margin - 5, margin - 5, contentWidth + 10, pageHeight - 2 * margin + 10);

  // Borde interior más delgado
  pdf.setLineWidth(0.3);
  pdf.rect(margin - 3, margin - 3, contentWidth + 6, pageHeight - 2 * margin + 6);

  // ===============================
  // CARGA DE LOGOS Y CUSTOM LOGO
  // ===============================
  let customBase64: string | null = null;
  let yPos = margin;
  const logoSize = 40;

  try {
    // Logo de la compañía (izquierda)
    if (config.companyLogo) {
      const companyImg = await loadImage(config.companyLogo);
      const companyBase64 = imageToBase64(companyImg);
      pdf.addImage(companyBase64, 'PNG', margin, yPos, 50, 15);
    }

    // Logo del juego (derecha)
    if (config.gameLogo) {
      const gameImg = await loadImage(config.gameLogo);
      const gameBase64 = imageToBase64(gameImg);
      pdf.addImage(gameBase64, 'PNG', pageWidth - margin - logoSize, yPos, logoSize, logoSize);
    }

    // Logo personalizado - CARGAR UNA SOLA VEZ para usar en footer
    if ((config as any).customLogo) {
      try {
        const customImg = await loadImage((config as any).customLogo);
        customBase64 = imageToBase64(customImg);
      } catch (err) {
        console.warn('No se pudo cargar customLogo, se usará fallback en footer:', err);
      }
    }

    console.log('Logos cargados exitosamente');
  } catch (error) {
    console.error('Error cargando logos:', error);
  }

  // ===============================
  // ENCABEZADO
  // ===============================
  yPos = margin + 12;

  // Título principal
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(32);
  pdf.setTextColor(config.headerColor.r, config.headerColor.g, config.headerColor.b);
  pdf.text(config.certificateTitle, pageWidth / 2, yPos, { align: 'center' });

  // Subtítulo
  yPos += 10;
  pdf.setFontSize(11);
  pdf.setTextColor(config.accentColor.r, config.accentColor.g, config.accentColor.b);
  pdf.text(config.subtitle, pageWidth / 2, yPos, { align: 'center' });

  // Tipo de certificado
  yPos += 6;
  pdf.setFontSize(9);
  pdf.setTextColor(100, 100, 100);
  pdf.text('CERTIFICADO DE CAPACITACIÓN', pageWidth / 2, yPos, { align: 'center' });

  // ===============================
  // LÍNEA DECORATIVA
  // ===============================
  yPos += 6;
  pdf.setDrawColor(config.accentColor.r, config.accentColor.g, config.accentColor.b);
  pdf.setLineWidth(0.5);
  pdf.line(margin + 20, yPos, pageWidth - margin - 20, yPos);

  // ===============================
  // CONTENIDO PRINCIPAL
  // ===============================
  yPos += 8;

  // Texto introductorio
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(51, 51, 51);
  pdf.text('Se otorga el presente certificado a:', margin + 10, yPos);

  // ===============================
  // NOMBRE DEL BENEFICIARIO
  // ===============================
  yPos += 11;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(18);
  pdf.setTextColor(config.headerColor.r, config.headerColor.g, config.headerColor.b);
  pdf.text(data.nombreCompleto.toUpperCase(), pageWidth / 2, yPos, { align: 'center' });

  // DNI
  yPos += 8;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(102, 102, 102);
  pdf.text(`DNI: ${data.dni}`, pageWidth / 2, yPos, { align: 'center' });

  // Cargo
  yPos += 6;
  pdf.setFontSize(8);
  pdf.text(`Cargo: ${data.cargo}`, pageWidth / 2, yPos, { align: 'center' });

  // ===============================
  // LOGRO
  // ===============================
  yPos += 10;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(51, 51, 51);
  pdf.text('Por haber aprobado la capacitación virtual', pageWidth / 2, yPos, { align: 'center' });

  // ===============================
  // CAJA CON INFORMACIÓN DE LA MISIÓN
  // ===============================
  yPos += 10;
  const boxHeight = 18;
  const boxWidth = contentWidth - 40;
  const boxX = margin + 20;
  const boxY = yPos;

  pdf.setFillColor(config.accentColor.r, config.accentColor.g, config.accentColor.b);
  pdf.rect(boxX, boxY, boxWidth, boxHeight, 'F');

  pdf.setTextColor(255, 255, 255);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.text(data.missionName, pageWidth / 2, boxY + 5.5, { align: 'center' });

  pdf.setFontSize(8);
  pdf.text(`Puntaje: ${data.score}/${data.total} (${data.percentage}%)`, pageWidth / 2, boxY + 12, { align: 'center' });

  // ===============================
  // DESCRIPCIÓN
  // ===============================
  yPos += boxHeight + 8;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor(51, 51, 51);
  const description = 'En reconocimiento a demostrar conocimientos sobre identificación de peligros y evaluación de riesgos (IPERC) en seguridad y salud en el trabajo.';
  const descriptionLines = pdf.splitTextToSize(description, contentWidth - 40);
  pdf.text(descriptionLines, margin + 20, yPos);

  // ===============================
  // FOOTER - Información de firma y sello
  // ===============================
  yPos = pageHeight - 35;

  // Línea para firma
  pdf.setDrawColor(51, 51, 51);
  pdf.setLineWidth(0.5);
  pdf.line(margin + 10, yPos, margin + 45, yPos);

  yPos += 3;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7);
  pdf.setTextColor(51, 51, 51);
  pdf.text('Área de SST', margin + 10, yPos);

  // Sello/Círculo o logo personalizado en la derecha
  yPos = pageHeight - 35;
  // Si se cargó exitosamente un logo personalizado, lo añadimos como sello
  if (customBase64) {
    try {
      const centerX = pageWidth - margin - 20;
      const centerY = yPos - 5;
      const imgSize = 18; // tamaño del sello
      const imgX = centerX - imgSize / 2;
      const imgY = centerY - imgSize / 2;
      pdf.addImage(customBase64, 'PNG', imgX, imgY, imgSize, imgSize);
    } catch (err) {
      console.error('Error añadiendo customLogo al PDF:', err);
      // Fallback: dibujar círculo y texto
      pdf.setDrawColor(config.headerColor.r, config.headerColor.g, config.headerColor.b);
      pdf.setLineWidth(0.5);
      pdf.circle(pageWidth - margin - 20, yPos - 5, 9, 'S');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8);
      pdf.setTextColor(config.headerColor.r, config.headerColor.g, config.headerColor.b);
      pdf.text('SSTMON', pageWidth - margin - 20, yPos + 2, { align: 'center' });
    }
  } else {
    // Fallback: dibujar círculo y texto si no hay custom logo
    pdf.setDrawColor(config.headerColor.r, config.headerColor.g, config.headerColor.b);
    pdf.setLineWidth(0.5);
    pdf.circle(pageWidth - margin - 20, yPos - 5, 9, 'S');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);
    pdf.setTextColor(config.headerColor.r, config.headerColor.g, config.headerColor.b);
    pdf.text('SSTMON', pageWidth - margin - 20, yPos + 2, { align: 'center' });
  }

  // ===============================
  // INFORMACIÓN DE FECHA Y CÓDIGO
  // ===============================
  yPos = pageHeight - 15;

  const dateStr = data.date || new Date().toLocaleDateString('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7);
  pdf.setTextColor(102, 102, 102);
  pdf.text(`Fecha: ${dateStr}`, margin, yPos);

  const code = `IPERC-${dateStr.replace(/\//g, '')}-${data.dni}`;
  pdf.text(`Código: ${code}`, margin, yPos + 5);

  // ===============================
  // RETORNO
  // ===============================
  if (returnDataUrl) {
    return URL.createObjectURL(pdf.output('blob'));
  }

  return pdf;
};

/**
 * Descarga el certificado como PDF
 */
export const downloadCertificate = async (
  data: CertificateData,
  filename?: string,
  config?: CertificateConfig
): Promise<void> => {
  const pdf = await generateCertificatePDF(data, config);

  if (pdf instanceof jsPDF) {
    const defaultFilename = `Certificado_${data.dni}_${new Date().getTime()}.pdf`;
    pdf.save(filename || defaultFilename);
  }
};

/**
 * Obtiene el certificado como Data URL para visualización
 */
export const getCertificateDataUrl = async (
  data: CertificateData,
  config?: CertificateConfig
): Promise<string> => {
  const result = await generateCertificatePDF(data, config, true);
  return typeof result === 'string' ? result : '';
};
