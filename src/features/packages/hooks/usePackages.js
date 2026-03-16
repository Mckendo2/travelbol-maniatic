/**
 * Custom hook for package operations
 * Provides methods for interacting with packages and cart
 */

import { useApp, ACTIONS } from '../../../core/context/AppContext.jsx';

/**
 * Hook for package-related operations
 * @returns {Object} Package operations and state
 */
export const usePackages = () => {
  const { packages, selectedPackage, dispatch } = useApp();

  const selectPackage = (packageId) => {
    const pkg = packages.find((p) => p.id === packageId);
    if (pkg) {
      dispatch({
        type: ACTIONS.SET_SELECTED_PACKAGE,
        payload: pkg,
      });
    }
  };

  const addToCart = (packageData) => {
    dispatch({
      type: ACTIONS.ADD_TO_CART,
      payload: packageData,
    });
  };

  const clearSelection = () => {
    dispatch({
      type: ACTIONS.SET_SELECTED_PACKAGE,
      payload: null,
    });
  };

  return {
    packages,
    selectedPackage,
    selectPackage,
    addToCart,
    clearSelection,
  };
};
