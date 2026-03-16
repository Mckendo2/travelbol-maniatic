import { Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';

// Hooks
import { useScrollToTop } from './shared/hooks/useScrollToTop';

// Layouts
import { DefaultLayout } from './layouts';

// Pages
import Inicio from './features/home/pages/Inicio';
import Paquetes from './features/packages/pages/Paquetes';
import PaqueteDetalle from './features/packages/pages/PaqueteDetalle';
import Biking from './features/biking/pages/Biking';

/**
 * App Component
 * Main application component with routing
 * Uses centralized context for state management
 */
function App() {
  // Reset scroll position when route changes
  useScrollToTop();

  return (
    <DefaultLayout>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/paquetes" element={<Paquetes />} />
        <Route path="/biking" element={<Biking />} />
        <Route path="/paquete/:id" element={<PaqueteDetalle />} />
      </Routes>
    </DefaultLayout>
  );
}

export default App;