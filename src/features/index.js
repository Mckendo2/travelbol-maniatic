/**
 * Features Exports
 * Central export point for feature-specific exports
 */

// ============================================================================
// Packages Feature
// ============================================================================
export { usePackages } from './packages/hooks/usePackages';
export {
  fetchAllPackages,
  fetchPackageById,
  fetchPackagesByCategory,
  searchPackages,
  fetchFeaturedPackages,
} from './packages/services/packageService';

// ============================================================================
// Contact Feature
// ============================================================================
export {
  getPackageInquiryURL,
  getGeneralInquiryURL,
  getSocialLinks,
  getWhatsAppConfig,
} from './contact/services/contactService';
