/**
 * Package Service
 * Handles all package-related business logic and data fetching
 */

import { paquetes } from '../../../data/paquetes.js';

/**
 * Get all packages
 * @returns {Promise<Array>} List of all packages
 */
export const fetchAllPackages = async () => {
  try {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(paquetes);
      }, 300);
    });
  } catch (error) {
    console.error('Error fetching packages:', error);
    throw error;
  }
};

/**
 * Get package by ID
 * @param {number|string} id - Package ID
 * @returns {Promise<Object|null>} Package data or null if not found
 */
export const fetchPackageById = async (id) => {
  try {
    return new Promise((resolve) => {
      setTimeout(() => {
        const packageData = paquetes.find((pkg) => pkg.id === parseInt(id, 10));
        resolve(packageData || null);
      }, 300);
    });
  } catch (error) {
    console.error(`Error fetching package ${id}:`, error);
    throw error;
  }
};

/**
 * Get packages by category
 * @param {string} category - Category filter
 * @returns {Promise<Array>} Filtered packages
 */
export const fetchPackagesByCategory = async (category) => {
  try {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = paquetes.filter((pkg) => pkg.categoria === category);
        resolve(filtered);
      }, 300);
    });
  } catch (error) {
    console.error(`Error fetching packages for category ${category}:`, error);
    throw error;
  }
};

/**
 * Search packages by query
 * @param {string} query - Search query
 * @returns {Promise<Array>} Matching packages
 */
export const searchPackages = async (query) => {
  try {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lowerQuery = query.toLowerCase();
        const results = paquetes.filter(
          (pkg) =>
            pkg.nombre.toLowerCase().includes(lowerQuery) ||
            pkg.destino.toLowerCase().includes(lowerQuery) ||
            pkg.categoria.toLowerCase().includes(lowerQuery)
        );
        resolve(results);
      }, 300);
    });
  } catch (error) {
    console.error('Error searching packages:', error);
    throw error;
  }
};

/**
 * Get featured packages (e.g., packages with badge)
 * @returns {Promise<Array>} Featured packages
 */
export const fetchFeaturedPackages = async () => {
  try {
    return new Promise((resolve) => {
      setTimeout(() => {
        const featured = paquetes.filter((pkg) => pkg.badge);
        resolve(featured);
      }, 300);
    });
  } catch (error) {
    console.error('Error fetching featured packages:', error);
    throw error;
  }
};
