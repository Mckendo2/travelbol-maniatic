/**
 * Centralized Exports
 * Import your utilities and hooks from here
 * 
 * Usage:
 * import { useApp, AppProvider } from '@/core'
 * import { useScrollToTop } from '@/shared'
 * import { getLayout } from '@/layouts'
 */

// ============================================================================
// Core Exports
// ============================================================================
export { AppProvider, useApp, useAppState, useAppDispatch, ACTIONS } from './context/AppContext';
export { routeConfig, getRouteConfig, getNavigationRoutes } from './router/routeConfig';

