import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Custom hook to reset scroll position when route changes
 * Excludes hash-based navigation to allow smooth section scrolling
 */
export const useScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Only scroll to top for non-hash routes
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
};
