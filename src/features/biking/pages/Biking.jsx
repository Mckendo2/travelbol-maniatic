import React from 'react';
import {
  Box, Container, Typography, Grid, Card, CardContent,
  Accordion, AccordionSummary, AccordionDetails, Button
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SecurityIcon from '@mui/icons-material/Security';
import PedalBikeIcon from '@mui/icons-material/PedalBike';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import BikeCatalog from '../components/BikeCatalog.jsx';

// Imágenes locales (reutilizando las existentes)
import deathRoadImg from '../../../assets/death-road-Bolivia-3.jpg';
import mtbImg from '../../../assets/mtb.jpg';
import rutaMuerteMapImg from '../../../assets/RUTA DE LA MUERTE.png';

// Colores de la marca
const BRAND_GREEN = '#00FF00';
const BRAND_GREEN_DARK = '#00CC00';
const BRAND_BLACK = '#0A0A0A';

const features = [
  {
    icon: <SecurityIcon sx={{ fontSize: 60, color: BRAND_GREEN }} />,
    title: 'Seguridad Primero',
    description: 'Equipamiento de protección completo: cascos integrales, rodilleras, coderas y guantes de alta resistencia.'
  },
  {
    icon: <PedalBikeIcon sx={{ fontSize: 60, color: BRAND_GREEN }} />,
    title: 'Bicicletas Premium',
    description: 'Flota de bicicletas de montaña de doble suspensión y frenos de disco hidráulicos para máximo control.'
  },
  {
    icon: <LocalHospitalIcon sx={{ fontSize: 60, color: BRAND_GREEN }} />,
    title: 'Soporte Constante',
    description: 'Vehículo de apoyo logístico detrás del grupo, botiquín de primeros auxilios y mecánicos en ruta.'
  },
  {
    icon: <EmojiEventsIcon sx={{ fontSize: 60, color: BRAND_GREEN }} />,
    title: 'Guías Expertos',
    description: 'Guías certificados, bilingües y expertos en rescate para garantizar una experiencia épica y segura.'
  }
];

const faqs = [
  {
    question: '¿Necesito experiencia previa para el Camino de la Muerte?',
    answer: 'Se recomienda tener experiencia básica en manejo de bicicleta. Nuestros guías te darán instrucciones detalladas de seguridad y técnicas de descenso antes de comenzar, pero deberás sentirte cómodo controlando la bicicleta en bajadas.'
  },
  {
    question: '¿Qué tipo de ropa debo llevar?',
    answer: 'Recomendamos llevar ropa cómoda por capas. Empezamos en un clima frío (La Cumbre) y terminamos en clima tropical (Yolosa). Trae una chaqueta cortavientos, gafas de sol, protector solar, pantalones cómodos y zapatillas deportivas (no sandalias).'
  },
  {
    question: '¿Qué pasa si llueve?',
    answer: 'La lluvia es común en la región de los Yungas. Te proporcionaremos equipo impermeable si es necesario. El tour se realiza lloviendo o no, a menos que las condiciones extremas comprometan tu seguridad.'
  },
  {
    question: '¿Puedo ir en el bus si me canso?',
    answer: '¡Absolutamente! Nuestro vehículo de apoyo siempre va detrás del grupo. Si en cualquier momento te sientes cansado o inseguro, puedes subir tu bicicleta al bus y disfrutar del paisaje desde adentro.'
  }
];

const Biking = () => {
  return (
    <Box sx={{ backgroundColor: BRAND_BLACK, color: 'white', minHeight: '100vh', pb: 10 }}>
      {/* Hero Section */}
      <Box
        sx={{
          height: { xs: '70vh', md: '90vh' },
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(10,10,10,1)), url(${deathRoadImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          px: 2,
          mt: { xs: '60px', md: '80px' } // Espacio para el Navbar
        }}
      >
        <Box maxWidth="800px">
          <Typography
            variant="h1"
            sx={{
              fontWeight: 900,
              fontSize: { xs: '3rem', md: '5rem' },
              textTransform: 'uppercase',
              letterSpacing: '-1px',
              mb: 2,
              color: 'white'
            }}
          >
            Descenso <span style={{ color: BRAND_GREEN }}>Épico</span>
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: 'rgba(255,255,255,0.8)',
              fontWeight: 300,
              mb: 4,
              fontSize: { xs: '1.2rem', md: '1.5rem' }
            }}
          >
            Adrenalina, paisajes increíbles y máxima seguridad en el legendario Camino de la Muerte.
          </Typography>
          <Button
            variant="contained"
            href="https://wa.me/59168181644?text=Hola,%20quisiera%20más%20información%20sobre%20el%20tour%20de%20Biking"
            target="_blank"
            sx={{
              bgcolor: BRAND_GREEN,
              color: BRAND_BLACK,
              fontWeight: 'bold',
              px: { xs: 4, md: 6 },
              py: 2,
              fontSize: '1.1rem',
              borderRadius: '50px',
              '&:hover': { bgcolor: BRAND_GREEN_DARK, transform: 'scale(1.05)' },
              transition: 'all 0.3s ease'
            }}
          >
            Reserva tu Aventura
          </Button>
        </Box>
      </Box>

      {/* Features Section (Por qué rodar con nosotros) */}
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 4, lg: 8 }, mt: { xs: -2, md: -3 }, position: 'relative', zIndex: 10 }}>
        <Grid
          container
          spacing={4}
          alignItems="stretch"
        >
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index} sx={{ display: 'flex' }}>
              <Card
                sx={{
                  bgcolor: 'rgba(255,255,255,0.02)',
                  backdropFilter: 'blur(15px)',
                  border: `1px solid rgba(255,255,255,0.05)`,
                  borderBottom: `3px solid transparent`,
                  borderRadius: '20px',
                  width: '100%',
                  display: 'flex',
                  color: 'white',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  '&:hover': {
                    transform: 'translateY(-12px)',
                    bgcolor: 'rgba(255,255,255,0.05)',
                    borderBottom: `3px solid ${BRAND_GREEN}`,
                    boxShadow: `0 25px 50px rgba(0,255,0,0.05)`
                  }
                }}
              >
                <CardContent sx={{ textAlign: 'left', p: { xs: 3, md: 4 }, display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 3, flexGrow: 1 }}>
                  <Box sx={{ flexShrink: 0, transition: 'transform 0.3s', '&:hover': { transform: 'scale(1.1)' } }}>
                    <Box sx={{
                      width: 70, height: 70,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      borderRadius: '50%', bgcolor: 'rgba(0,255,0,0.05)',
                      border: `1px solid rgba(0,255,0,0.2)`
                    }}>
                      {React.cloneElement(feature.icon, { sx: { fontSize: 35, color: BRAND_GREEN } })}
                    </Box>
                  </Box>

                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, color: 'white', letterSpacing: '0.5px' }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, fontSize: '0.9rem' }}>
                      {feature.description}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Nuestras Rutas - Paquete Destacado */}
      <Container maxWidth="lg" sx={{ mt: 15 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, textTransform: 'uppercase', mb: 2 }}>
            La <span style={{ color: BRAND_GREEN }}>Ruta</span> Reina
          </Typography>
          <Box sx={{ width: '80px', height: '4px', bgcolor: BRAND_GREEN, mx: 'auto' }} />
        </Box>

        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src={rutaMuerteMapImg}
              alt="Mapa o infografía de la Ruta de la Muerte"
              sx={{
                width: '100%',
                borderRadius: '20px',
                boxShadow: `0 20px 40px rgba(0,255,0,0.1)`,
                border: `2px solid rgba(0,255,0,0.2)`
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h4" sx={{ fontWeight: 'bold', color: BRAND_GREEN, mb: 2 }}>
              Camino de la Muerte (Coroico)
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)', mb: 3, fontSize: '1.1rem', lineHeight: 1.8 }}>
              Desciende desde las cumbres nevadas de los Andes hasta la exuberante selva de los Yungas en uno de los recorridos en bicicleta más espectaculares y famosos del mundo. Más de 3,000 metros de desnivel en un paisaje que te dejará sin aliento.
            </Typography>

            <Grid container spacing={2} sx={{ mb: 4 }}>
              <Grid item xs={6}>
                <Typography variant="subtitle2" sx={{ color: BRAND_GREEN }}>Dificultad</Typography>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Intermedia / Avanzada</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="subtitle2" sx={{ color: BRAND_GREEN }}>Duración</Typography>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Día Completo (12 hrs)</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="subtitle2" sx={{ color: BRAND_GREEN }}>Distancia</Typography>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>~ 64 km de puro descenso</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="subtitle2" sx={{ color: BRAND_GREEN }}>Clima</Typography>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Frío a Tropical</Typography>
              </Grid>
            </Grid>

            <Button
              variant="outlined"
              href="/paquete/12" // Asumiendo que el ID 1 es Camino de la Muerte, ajustaremos si es necesario
              sx={{
                borderColor: BRAND_GREEN,
                color: BRAND_GREEN,
                fontWeight: 'bold',
                px: 4,
                py: 1.5,
                borderRadius: '50px',
                borderWidth: '2px',
                '&:hover': {
                  borderColor: BRAND_GREEN_DARK,
                  bgcolor: 'rgba(0,255,0,0.1)',
                  borderWidth: '2px'
                }
              }}
            >
              Ver Detalles del Tour
            </Button>
          </Grid>
        </Grid>
      </Container>

      {/* Catálogo Interactivo de Bicicletas */}
      <BikeCatalog />

      {/* FAQ Section */}
      <Container maxWidth="md" sx={{ mt: 15 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, textTransform: 'uppercase', mb: 2 }}>
            Preguntas <span style={{ color: BRAND_GREEN }}>Frecuentes</span>
          </Typography>
          <Box sx={{ width: '80px', height: '4px', bgcolor: BRAND_GREEN, mx: 'auto' }} />
        </Box>

        {faqs.map((faq, index) => (
          <Accordion
            key={index}
            sx={{
              bgcolor: 'rgba(30,30,30,0.6)',
              color: 'white',
              mb: 2,
              '&:before': { display: 'none' },
              border: '1px solid rgba(255,255,255,0.1)'
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: BRAND_GREEN }} />}
              sx={{ '&.Mui-expanded': { borderBottom: '1px solid rgba(255,255,255,0.1)' } }}
            >
              <Typography sx={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ bgcolor: 'rgba(20,20,20,0.8)' }}>
              <Typography sx={{ color: 'rgba(255,255,255,0.8)', py: 1, lineHeight: 1.7 }}>
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  );
};

export default Biking;
