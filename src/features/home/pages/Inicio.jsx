import { Box } from '@mui/material';
import HeroCarousel from '../components/HeroCarousel.jsx';
import AboutMTB from '../components/AboutMTB.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import PaquetesGrid from '../../packages/components/PaquetesGrid.jsx';
import LocationMap from '../../contact/components/LocationMap.jsx';

const Inicio = () => {
  return (
    <Box>
      <HeroCarousel />
      <AboutMTB />
      <WhyChooseUs />
      <PaquetesGrid />
      <LocationMap />
    </Box>
  );
};

export default Inicio;