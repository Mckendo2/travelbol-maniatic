/**
 * Contact Service
 * Handles contact and inquiry related operations
 */

import { CONTACT_CONFIG } from '../../../config.js';

/**
 * Generate WhatsApp message URL for package inquiry
 * @param {string} packageName - Name of the package
 * @returns {string} WhatsApp URL
 */
export const getPackageInquiryURL = (packageName) => {
  const { whatsapp } = CONTACT_CONFIG;
  const message = whatsapp.messageTemplates.packageInquiry(packageName);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${whatsapp.fullNumber}?text=${encodedMessage}`;
};

/**
 * Generate WhatsApp general inquiry URL
 * @returns {string} WhatsApp URL
 */
export const getGeneralInquiryURL = () => {
  const { whatsapp } = CONTACT_CONFIG;
  const message = whatsapp.messageTemplates.general;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${whatsapp.fullNumber}?text=${encodedMessage}`;
};

/**
 * Get social media links
 * @returns {Object} Social media URLs
 */
export const getSocialLinks = () => {
  return CONTACT_CONFIG.social;
};

/**
 * Get WhatsApp configuration
 * @returns {Object} WhatsApp config
 */
export const getWhatsAppConfig = () => {
  return CONTACT_CONFIG.whatsapp;
};
