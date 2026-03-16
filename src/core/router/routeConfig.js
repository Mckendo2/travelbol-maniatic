import { ROUTES } from '../../shared/utils/constants.js';

/**
 * Centralized Routes Configuration
 * All routes are defined here for easy management
 * 
 * Structure:
 * - path: The URL path
 * - label: Display name for navigation
 * - component: The component to render (imported separately)
 * - layout: Type of layout to use
 * - private: Whether route requires authentication
 * - exact: Exact path matching
 */

export const routeConfig = [
  {
    path: ROUTES.HOME,
    label: 'Inicio',
    layout: 'default',
    exact: true,
  },
  {
    path: ROUTES.PACKAGES,
    label: 'Paquetes',
    layout: 'default',
  },
  {
    path: ROUTES.PACKAGE_DETAIL,
    label: 'Detalle Paquete',
    layout: 'default',
  },
  {
    path: ROUTES.BIKING,
    label: 'Biking',
    layout: 'default',
  },
  {
    path: ROUTES.CONTACT,
    label: 'Contacto',
    layout: 'default',
  },
];

/**
 * Get route config by path
 * @param {string} path - Path to search
 * @returns {Object|null} Route config or null
 */
export const getRouteConfig = (path) => {
  return routeConfig.find((route) => route.path === path) || null;
};

/**
 * Get navigation routes (routes to display in navbar)
 * @returns {Array} Array of routes for navigation
 */
export const getNavigationRoutes = () => {
  return routeConfig.filter((route) => !route.hideFromNav);
};
