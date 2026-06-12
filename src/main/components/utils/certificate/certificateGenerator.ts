/**
 * Generador de Certificado en PDF
 * Formato: Horizontal (Landscape)
 */

import jsPDF from 'jspdf';
import { CertificateData, CertificateConfig, DEFAULT_CERTIFICATE_CONFIG } from './types';

interface SignatureByArea {
  signaturePath: string;
  responsable: string;
}

const SIGNATURE_BY_AREA: Record<string, SignatureByArea> = {
  'flm entel': {
    signaturePath: '/assets/FIRMACRISTIAN.jpg',
    responsable: 'Cristian Pantoja'
  },
  'flm ipt': {
    signaturePath: '/assets/FIRMAANAPUENTE.jpg',
    responsable: 'Ana Puente'
  },
  'proyecto orygen': {
    signaturePath: '/assets/FIRMANELLYMORALES.jpg',
    responsable: 'Nelly Morales'
  },
  'proyecto san fernando': {
    signaturePath: '/assets/FIRMANELLYMORALES.jpg',
    responsable: 'Nelly Morales'
  },
  'proyecto chinalco': {
    signaturePath: '/assets/FIRMANELLYMORALES.jpg',
    responsable: 'Nelly Morales'
  },
  'proyecto hispasat': {
    signaturePath: '/assets/FIRMANELLYMORALES.jpg',
    responsable: 'Nelly Morales'
  },
  'proyecto radares': {
    signaturePath: '/assets/FIRMANELLYMORALES.jpg',
    responsable: 'Nelly Morales'
  },
  'icatec': {
    signaturePath: '/assets/FIRMAISABELPOLO.jpg',
    responsable: 'Isabel Polo y La Borda Reategui'
  },
  'proyecto claro': {
    signaturePath: '/assets/FIRMASAMANTHAGUEVARA.jpg',
    responsable: 'Samantha Guevara Valencia'
  },
  'proyecto wow': {
    signaturePath: '/assets/FIRMASAMANTHAGUEVARA.jpg',
    responsable: 'Samantha Guevara Valencia'
  },
  'consorcio antanka': {
    signaturePath: '/assets/FIRMAARMANDOOLAYA.jpg',
    responsable: 'Armando Olaya'
  },
  'proyecto de mantenimiento aeropuerto': {
    signaturePath: '/assets/FIRMAJAIROVALER.jpg',
    responsable: 'Jairo Valer'
  },
  // Compatibilidad con opcion escrita con error tipografico en formulario.
  'proyecto de matenimiento aeropuerto': {
    signaturePath: '/assets/FIRMAJAIROVALER.jpg',
    responsable: 'Jairo Valer'
  },
  'proyecto l2ml': {
    signaturePath: '/assets/FIRMADIEGOOLIAS.jpg',
    responsable: 'Diego Olivas'
  }
};

const normalizeAreaKey = (value: string): string => {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
};

const getSignatureByArea = (area: string): SignatureByArea => {
  const key = normalizeAreaKey(area || '');
  return (
    SIGNATURE_BY_AREA[key] || {
      signaturePath: '/assets/FIRMACRISTIAN.jpg',
      responsable: 'Cristian Pantoja'
    }
  );
};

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
 * Invierte los colores de una imagen (para hacerla blanca si es negra)
 */
const invertImageColors = (img: HTMLImageElement): string => {
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('No se pudo obtener el contexto del canvas');
  
  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  
  // Invertir colores: 255 - valor para cada píxel RGB
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 255 - data[i];       // R
    data[i + 1] = 255 - data[i + 1]; // G
    data[i + 2] = 255 - data[i + 2]; // B
    // data[i + 3] es alpha, no lo tocamos
  }
  
  ctx.putImageData(imageData, 0, 0);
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
  let personaSstBase64: string | null = null;
  let yPos = margin;
  const logoSize = 40;

  try {
    // Logo de la compañía (izquierda)
    if (config.companyLogo) {
      const companyImg = await loadImage(config.companyLogo);
      const companyBase64 = imageToBase64(companyImg);
      pdf.addImage(companyBase64, 'PNG', margin, yPos, 70, 20);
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

    // Personaje SST (lado inferior izquierdo)
    try {
      const personaSstImg = await loadImage('/assets/personasst.png');
      personaSstBase64 = imageToBase64(personaSstImg);
    } catch (err) {
      console.warn('No se pudo cargar personasst.png:', err);
    }

    console.log('Logos cargados exitosamente');
  } catch (error) {
    console.error('Error cargando logos:', error);
  }

  // ===============================
  // ENCABEZADO
  // ===============================
  yPos = margin + 35;

  // Título principal
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(32);
  pdf.setTextColor(config.headerColor.r, config.headerColor.g, config.headerColor.b);
  pdf.text(config.certificateTitle, pageWidth / 2, yPos, { align: 'center' });


  try {
    // Logo personalizado - CARGAR UNA SOLA VEZ para usar en footer
    if ((config as any).customLogo) {
      try {
        const customImg = await loadImage((config as any).customLogo);
        customBase64 = imageToBase64(customImg);
        pdf.addImage(customBase64, 'PNG', 100, 30, 100,30 );
      } catch (err) {
        console.warn('No se pudo cargar customLogo, se usará fallback en footer:', err);
      }
    }

    console.log('Logos cargados exitosamente');
  } catch (error) {
    console.error('Error cargando logos:', error);
  }
  // Subtítulo
  yPos += 10;
  pdf.setFontSize(11);
  pdf.setTextColor(config.accentColor.r, config.accentColor.g, config.accentColor.b);
  pdf.text(config.subtitle, pageWidth / 2, yPos, { align: 'center' });

  // Tipo de certificado
  yPos += 14;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(20);
  pdf.setTextColor(100, 100, 100);
  pdf.text('CERTIFICADO DE PARTICIPACIÓN EN TALLER', pageWidth / 2, yPos, { align: 'center' });

  // DNI
  yPos += 9;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(18);
  pdf.setTextColor(102, 102, 102);
  pdf.text(`DNI: ${data.dni}`, pageWidth / 2, yPos, { align: 'center' });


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
  pdf.setFontSize(13);
  pdf.setTextColor(51, 51, 51);
  pdf.text('Se otorga el presente certificado a:', margin + 20, yPos);

  // ===============================
  // NOMBRE DEL BENEFICIARIO
  // ===============================
  yPos += 11;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(18);
  pdf.setTextColor(config.accentColor.r, config.accentColor.g, config.accentColor.b);
  pdf.text(data.nombreCompleto.toUpperCase(), pageWidth / 2, yPos, { align: 'center' });


  // Cargo
  yPos += 8;
  pdf.setFontSize(13);
  pdf.setTextColor(config.accentColor.r, config.accentColor.g, config.accentColor.b);
  pdf.text(`CARGO: ${data.cargo}`, pageWidth / 2, yPos, { align: 'center' });

  // ===============================
  // LOGRO
  // ===============================
  yPos += 10;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(13);
  pdf.setTextColor(51, 51, 51);
  pdf.text('Por haber aprobado la capacitación de IPERC - Identificación de Peligros,', pageWidth / 2, yPos, { align: 'center' });
  pdf.text(' Evaluación de Riesgos y Medidas de Control.', pageWidth / 2, yPos +7 , { align: 'center' });

  // ===============================
  // CAJA CON INFORMACIÓN DE LA MISIÓN
  // ===============================
  yPos += 10;
  const boxHeight = 22;
  const boxWidth = contentWidth - 40;
  const boxX = margin + 20;
  const boxY = yPos;

  pdf.setFillColor(config.accentColor.r, config.accentColor.g, config.accentColor.b);
  pdf.rect(boxX, boxY, boxWidth, boxHeight, 'F');

  pdf.setTextColor(255, 255, 255);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.text(data.missionName, pageWidth / 2, boxY + 5, { align: 'center' });

  // Fecha y Puntaje en la segunda línea con iconos
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'normal');
  
  const missionDateStr = data.date || new Date().toLocaleDateString('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
  
  // Cargar iconos
  let iconCalendarBase64: string | null = null;
  let iconTrophyBase64: string | null = null;
  
  try {
    const iconCalendar = await loadImage('/assets/iconfecha.png');
    iconCalendarBase64 = invertImageColors(iconCalendar);
  } catch (err) {
    console.warn('No se pudo cargar icon calendar:', err);
  }
  
  try {
    const iconTrophy = await loadImage('/assets/icontrofeo.png');
    iconTrophyBase64 = invertImageColors(iconTrophy);
  } catch (err) {
    console.warn('No se pudo cargar icon trophy:', err);
  }
  
  // Mostrar ícono de calendario + fecha (izquierda)
  if (iconCalendarBase64) {
    pdf.addImage(iconCalendarBase64, 'PNG', boxX + 48, boxY + 7, 10, 10);
    pdf.setFontSize(10);
    pdf.text(`Fecha: ${missionDateStr}`, boxX + 60, boxY + 13);
  } else {
    pdf.setFontSize(10);
    pdf.text(`Fecha: ${missionDateStr}`, boxX + 5, boxY + 15);
  }
  
  // Mostrar ícono de trofeo + puntaje (derecha)
  if (iconTrophyBase64) {
    pdf.addImage(iconTrophyBase64, 'PNG', boxX -20 + boxWidth - 68, boxY + 7, 10, 10);
    pdf.setFontSize(10);
    pdf.text(`Puntaje: ${data.score}/${data.total} (${data.percentage}%)`, boxX -15 + boxWidth - 63, boxY + 14);
  } else {
    pdf.setFontSize(10);
    pdf.text(`Puntaje: ${data.score}/${data.total} (${data.percentage}%)`, boxX + boxWidth - 70, boxY + 15);
  }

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

  // Personaje decorativo en la parte inferior izquierda
  if (personaSstBase64) {
    try {
      const personaHeight = 72;
      const personaWidth = 36;
      const personaX = margin + 232 ;
      const personaY = pageHeight - personaHeight - 8;
      pdf.addImage(personaSstBase64, 'PNG', personaX, personaY, personaWidth, personaHeight);
    } catch (err) {
      console.warn('No se pudo añadir personasst.png al PDF:', err);
    }
  }

  // ===============================
  // FOOTER - Información de firma y sello
  // ===============================
  yPos = pageHeight - 25;

  const signatureConfig = getSignatureByArea(data.area);

  let firmaBase64: string | null = null;

  try {
    // Firma por area (fallback a config.firmacustom y luego default).
    const signaturePath = signatureConfig.signaturePath || (config as any).firmacustom;
    if (signaturePath) {
      try {
        const firmaImg = await loadImage(signaturePath);
        firmaBase64 = imageToBase64(firmaImg);
      } catch (err) {
        console.warn('No se pudo cargar firmacustom:', err);
      }
    }
  } catch (error) {
    console.error('Error cargando firma:', error);
  }

  // Línea para firma
  pdf.setDrawColor(51, 51, 51);
  pdf.setLineWidth(0.5);
  pdf.line(pageWidth / 2 - 20, yPos, pageWidth / 2 + 20, yPos);

  // Mostrar firma encima de la línea
  if (firmaBase64) {
    try {
      const firmaWidth = 12;
      const firmaHeight = 19;
      const firmaX = pageWidth / 2 - firmaWidth / 2;
      const firmaY = yPos - firmaHeight ;
      pdf.addImage(firmaBase64, 'PNG', firmaX, firmaY, firmaWidth, firmaHeight);
    } catch (err) {
      console.error('Error añadiendo firma al PDF:', err);
    }
  }

  yPos += 5;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  pdf.setTextColor(51, 51, 51);
  pdf.text(`Área de SST - ${signatureConfig.responsable}`, pageWidth / 2, yPos, { align: 'center' });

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
  //pdf.text(`Fecha: ${dateStr}`, margin, yPos);

  //const code = `IPERC-${dateStr.replace(/\//g, '')}-${data.dni}`;
  //pdf.text(`Código: ${code}`, margin, yPos + 5);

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
