import { Box } from '@mui/material';
import TopBar from '../shared/components/TopBar.jsx';
import Navbar from '../shared/components/Navbar.jsx';
import Footer from '../shared/components/Footer.jsx';
import FloatingWhatsApp from '../shared/components/FloatingWhatsApp.jsx';

/**
 * Default Layout Component
 * Used for most pages with header, navbar, footer and floating components
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Page content to render
 * @param {Object} [props.sx] - Additional MUI sx props
 * @returns {React.ReactNode} Rendered layout
 */
export const DefaultLayout = ({ children, sx = {} }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', ...sx }}>
      <TopBar />
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>
      <Footer />
      <FloatingWhatsApp />
    </Box>
  );
};

/**
 * Minimal Layout Component
 * Used for pages that need minimal chrome (e.g., auth pages, landing pages)
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Page content to render
 * @param {Object} [props.sx] - Additional MUI sx props
 * @returns {React.ReactNode} Rendered layout
 */
export const MinimalLayout = ({ children, sx = {} }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', ...sx }}>
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>
      <FloatingWhatsApp />
    </Box>
  );
};

/**
 * Dashboard Layout Component
 * Reserved for future admin/dashboard pages
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Page content to render
 * @param {Object} [props.sx] - Additional MUI sx props
 * @returns {React.ReactNode} Rendered layout
 */
export const DashboardLayout = ({ children, sx = {} }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', ...sx }}>
      <TopBar />
      <Box sx={{ display: 'flex', flexGrow: 1 }}>
        {/* Sidebar will go here */}
        <Box component="main" sx={{ flexGrow: 1 }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
};

/**
 * Get layout component by name
 * @param {string} layoutName - Name of layout
 * @returns {Function} Layout component
 */
export const getLayout = (layoutName = 'default') => {
  const layouts = {
    default: DefaultLayout,
    minimal: MinimalLayout,
    dashboard: DashboardLayout,
  };
  return layouts[layoutName] || DefaultLayout;
};
