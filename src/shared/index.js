/**
 * Shared Utilities Exports
 * Common utilities, hooks, and types
 */

// Hooks
export { useScrollToTop } from './hooks/useScrollToTop';

// Utils
export {
  formatCurrency,
  formatRating,
  truncateText,
  delay,
  generateWhatsAppURL,
  getPackageById,
} from './utils/helpers';

export {
  ROUTES,
  SCROLL_BEHAVIOR,
  CATEGORIES,
  CURRENCY,
} from './utils/constants';

// Types
export { PACKAGE_SHAPE } from './types';
