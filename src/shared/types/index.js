/**
 * Types and Interfaces for TravelBol Application
 * Shared types across the entire application
 */

/**
 * @typedef {Object} Package
 * @property {number} id - Package unique identifier
 * @property {string} nombre - Package name
 * @property {string} destino - Destination
 * @property {string} duracion - Duration
 * @property {number} precio - Price
 * @property {string} moneda - Currency
 * @property {string} categoria - Category
 * @property {string} [badge] - Optional badge
 * @property {number} calificacion - Rating
 * @property {number} resenas - Number of reviews
 * @property {string} imagen - Main image URL
 * @property {string[]} imagenes - Array of image URLs
 * @property {string} descripcion - Description
 * @property {string[]} itinerario - Itinerary details
 * @property {string[]} incluye - What's included
 * @property {string[]} queLlevar - What to bring
 * @property {string[]} noIncluye - What's not included
 * @property {string} tips - Tips for the package
 */

export const PACKAGE_SHAPE = {
  id: 'number',
  nombre: 'string',
  destino: 'string',
  duracion: 'string',
  precio: 'number',
  moneda: 'string',
  categoria: 'string',
  calificacion: 'number',
  resenas: 'number',
  imagen: 'string',
  imagenes: 'array',
  descripcion: 'string',
  itinerario: 'array',
  incluye: 'array',
  queLlevar: 'array',
  noIncluye: 'array',
};

/**
 * @typedef {Object} Cart
 * @property {Package[]} items - Cart items
 * @property {number} total - Total price
 * @property {number} itemCount - Total items count
 */

/**
 * @typedef {Object} AppState
 * @property {Package[]} packages - All available packages
 * @property {Cart} cart - Shopping cart state
 * @property {Package|null} selectedPackage - Currently selected package
 * @property {boolean} isLoading - Loading state
 * @property {string|null} error - Error message
 */
