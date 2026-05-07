/**
 * Exports de módulo de certificados
 */

export { generateCertificatePDF, downloadCertificate, getCertificateDataUrl } from './certificateGenerator';
export { CertificatePreview } from './CertificatePreview';
export { type CertificateData, type CertificateConfig, DEFAULT_CERTIFICATE_CONFIG } from './types';
