/**
 * Utility Helper Functions
 */

/**
 * Format currency value
 * @param {number} value - Value to format
 * @param {string} currency - Currency code (default: USD)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (value, currency = 'USD') => {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  });
  return formatter.format(value);
};

/**
 * Format rating to single decimal
 * @param {number} rating - Rating value
 * @returns {string} Formatted rating
 */
export const formatRating = (rating) => {
  return rating.toFixed(1);
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} length - Max length
 * @returns {string} Truncated text
 */
export const truncateText = (text, length = 100) => {
  if (text.length <= length) return text;
  return `${text.substring(0, length)}...`;
};

/**
 * Delay execution
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise} Promise that resolves after delay
 */
export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Generate WhatsApp message URL
 * @param {string} phoneNumber - Phone number without country code
 * @param {string} message - Message to send
 * @returns {string} WhatsApp URL
 */
export const generateWhatsAppURL = (phoneNumber, message) => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};

/**
 * Get package by ID from array
 * @param {Array} packages - Array of packages
 * @param {number|string} id - Package ID
 * @returns {Object|null} Found package or null
 */
export const getPackageById = (packages, id) => {
  return packages.find((pkg) => pkg.id === parseInt(id, 10)) || null;
};
