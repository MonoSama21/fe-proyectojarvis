/**
 * Types para Certificado
 */

export interface CertificateData {
  nombreCompleto: string;
  dni: string;
  cargo: string;
  area: string;
  missionId: number;
  missionName: string;
  score: number;
  total: number;
  percentage: number;
  approved: boolean;
  pokeball: string;
  date?: string;
}

export interface CertificateConfig {
  companyLogo: string;
  gameLogo: string;
  // Logo personalizado opcional (p.ej. public/assets/sstmon.png)
  customLogo?: string;
  firmacustom?: string;
  certificateTitle: string;
  subtitle: string;
  headerColor: {
    r: number;
    g: number;
    b: number;
  };
  accentColor: {
    r: number;
    g: number;
    b: number;
  };
  borderColor: {
    r: number;
    g: number;
    b: number;
  };
}

export const DEFAULT_CERTIFICATE_CONFIG: CertificateConfig = {
  companyLogo: 'https://res.cloudinary.com/dvrsdqsl1/image/upload/v1777963768/WhatsApp_Image_2026-05-05_at_1.48.29_AM_kexjim.jpg',
  gameLogo: '',
  customLogo: '/assets/sstmon.jpg',
  certificateTitle: 'SSTMON',
  firmacustom: '/assets/FIRMACRISTIAN.jpg',
  subtitle: '¡ATRAPA EL RIESGO!',
  headerColor: { r: 255, g: 0, b: 0 },
  accentColor: { r: 0, g: 81, b: 186 },
  borderColor: { r: 139, g: 117, b: 0 }
};
