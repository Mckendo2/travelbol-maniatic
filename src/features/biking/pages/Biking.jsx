import React, { useRef, useState } from 'react';
import {
  Box, Container, Typography, Grid, Card,
  Accordion, AccordionSummary, AccordionDetails, Button, Dialog, IconButton
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CloseIcon from '@mui/icons-material/Close';
import BikeCatalog from '../components/BikeCatalog.jsx';

// Imagenes locales
import deathRoadImg from '../../../assets/death-road-Bolivia-3.jpg';
import rutaMuerteMapImg from '../../../assets/RUTA DE LA MUERTE.png';

// Colores de la marca
const BRAND_GREEN = '#00FF00';
const BRAND_GREEN_DARK = '#00CC00';
const BRAND_BLACK = '#0A0A0A';

const equipmentItems = [
  {
    number: '01',
    title: 'Casco integral',
    description: 'Proteccion total para el descenso y cobertura confiable en tramos tecnicos.',
    image: 'https://demon-united.com/cdn/shop/products/Demon_2018Podium_Green_LSide_20copy_56495483-510c-42ae-b5e9-473c2a7b6f1a.jpg?v=1618245046&width=1080'
  },
  {
    number: '02',
    title: 'Chaqueta',
    description: 'Capa exterior resistente para acompanar cambios de clima y velocidad.',
    image: 'https://sprockets.uk.com/cdn/shop/files/Screen_Shot_2024-12-18_at_11.27.56__16276.1734521299.1280.1280__22326.1760005139.1280.1280.png?v=1761002205&width=750'
  },
  {
    number: '03',
    title: 'Guantes',
    description: 'Agarre firme y proteccion extra para mantener control en cada curva.',
    image: 'https://rockbrosbike.us/cdn/shop/files/image_1_9c5a6012-60a7-40c7-926c-5c37502d280a.jpg?v=1762305143&width=1000'
  },
  {
    number: '04',
    title: 'Coderas',
    description: 'Refuerzo articulado para absorber impactos sin limitar el movimiento.',
    image: 'https://res.cloudinary.com/ekoweb/image/upload/s--ljQ4DM4e--/f_auto,h_600,q_auto:eco,w_600/v1/products/9-153247/views/9-153247__47220-5912-900_01'
  },
  {
    number: '05',
    title: 'Pantalones',
    description: 'Diseno tecnico y comodo para un descenso seguro de principio a fin.',
    image: 'https://images-na.ssl-images-amazon.com/images/I/61Z9WMx5iRL._AC_UL375_SR375,375_.jpg'
  },
  {
    number: '06',
    title: 'Rodilleras',
    description: 'Cobertura esencial para sumar confianza y estabilidad en la bajada.',
    image: 'https://m.media-amazon.com/images/I/71Y1cWxQABL._AC_SX679_.jpg'
  }
];

const faqs = [
  {
    question: 'Necesito experiencia previa para el Camino de la Muerte?',
    answer: 'Se recomienda tener experiencia basica en manejo de bicicleta. Nuestros guias te daran instrucciones detalladas de seguridad y tecnicas de descenso antes de comenzar, pero deberas sentirte comodo controlando la bicicleta en bajadas.'
  },
  {
    question: 'Que tipo de ropa debo llevar?',
    answer: 'Recomendamos llevar ropa comoda por capas. Empezamos en un clima frio (La Cumbre) y terminamos en clima tropical (Yolosa). Trae una chaqueta cortavientos, gafas de sol, protector solar, pantalones comodos y zapatillas deportivas (no sandalias).'
  },
  {
    question: 'Que pasa si llueve?',
    answer: 'La lluvia es comun en la region de los Yungas. Te proporcionaremos equipo impermeable si es necesario. El tour se realiza lloviendo o no, a menos que las condiciones extremas comprometan tu seguridad.'
  },
  {
    question: 'Puedo ir en el bus si me canso?',
    answer: 'Absolutamente. Nuestro vehiculo de apoyo siempre va detras del grupo. Si en cualquier momento te sientes cansado o inseguro, puedes subir tu bicicleta al bus y disfrutar del paisaje desde adentro.'
  }
];

const Biking = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const mainImageRef = useRef(null);
  const lensRef = useRef(null);

  const handleOpenViewer = (item) => {
    setSelectedItem(item);
    setIsZoomed(false);
  };

  const handleCloseViewer = () => {
    setSelectedItem(null);
    setIsZoomed(false);
  };

  const handleToggleZoom = () => {
    setIsZoomed((current) => {
      const next = !current;

      if (mainImageRef.current) {
        mainImageRef.current.style.transform = next ? 'scale(2.1)' : 'scale(1)';
      }

      return next;
    });
  };

  const handleMagnifierMove = (event) => {
    if (!lensRef.current) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    const safeX = Math.min(100, Math.max(0, x));
    const safeY = Math.min(100, Math.max(0, y));

    lensRef.current.style.left = `calc(${safeX}% - 80px)`;
    lensRef.current.style.top = `calc(${safeY}% - 80px)`;

    if (mainImageRef.current) {
      mainImageRef.current.style.transformOrigin = `${safeX}% ${safeY}%`;
    }
  };

  const handleMagnifierEnter = () => {
    if (lensRef.current) {
      lensRef.current.style.opacity = '1';
    }
  };

  const handleMagnifierLeave = () => {
    if (lensRef.current) {
      lensRef.current.style.opacity = '0';
    }
  };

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
          mt: { xs: '60px', md: '80px' }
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
            Descenso <span style={{ color: BRAND_GREEN }}>Epico</span>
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
            Adrenalina, paisajes increibles y maxima seguridad en el Camino de la Muerte.
          </Typography>
          <Button
            variant="contained"
            href="https://wa.me/59168181644?text=Hola,%20quisiera%20mas%20informacion%20sobre%20el%20tour%20de%20Biking"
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

      {/* Equipamiento de descenso */}
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 4, lg: 8 }, mt: { xs: -2, md: -3 }, position: 'relative', zIndex: 10 }}>
        <Box
          sx={{
            p: { xs: 2.5, md: 4 },
            borderRadius: '28px',
            background: 'linear-gradient(180deg, rgba(18,18,18,0.95) 0%, rgba(10,10,10,0.88) 100%)',
            border: '1px solid rgba(255,255,255,0.06)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
            overflow: 'hidden'
          }}
        >
          <Box sx={{ mb: 4, maxWidth: '760px' }}>
            <Typography
              variant="overline"
              sx={{
                color: BRAND_GREEN,
                letterSpacing: '0.3em',
                fontWeight: 800
              }}
            >
              Equipamiento de descenso
            </Typography>
            <Typography
              variant="h3"
              sx={{
                mt: 1,
                mb: 1.5,
                fontWeight: 900,
                textTransform: 'uppercase',
                fontSize: { xs: '2rem', md: '2.8rem' }
              }}
            >
              Proteccion armada <span style={{ color: BRAND_GREEN }}>pieza por pieza</span>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: 'rgba(255,255,255,0.68)',
                lineHeight: 1.8,
                maxWidth: '680px'
              }}
            >
              Cada rider cuenta con un set tecnico completo para bajar con seguridad, comodidad y presencia profesional en toda la ruta.
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            {equipmentItems.map((item, index) => (
              <Grid item xs={12} sm={6} lg={4} key={item.number} sx={{ display: 'flex' }}>
                <Card
                  sx={{
                    width: '100%',
                    p: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    color: 'white',
                    borderRadius: '22px',
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.015) 100%)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: '0 14px 34px rgba(0,0,0,0.22)',
                    animation: `gearReveal 0.7s ease ${index * 0.12}s both`,
                    transition: 'transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
                    '@keyframes gearReveal': {
                      '0%': {
                        opacity: 0,
                        transform: 'translateY(30px) scale(0.98)'
                      },
                      '100%': {
                        opacity: 1,
                        transform: 'translateY(0) scale(1)'
                      }
                    },
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      borderColor: 'rgba(0,255,0,0.3)',
                      boxShadow: '0 22px 44px rgba(0,255,0,0.08)'
                    },
                    '&:hover .gear-image': {
                      transform: 'scale(1.04)'
                    }
                  }}
                >
                  <Box
                    onClick={() => handleOpenViewer(item)}
                    sx={{
                      height: { xs: 220, md: 250 },
                      borderRadius: '18px',
                      background: 'radial-gradient(circle at top, rgba(0,255,0,0.14), rgba(255,255,255,0.02) 45%, rgba(255,255,255,0.01) 100%)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      p: 2,
                      overflow: 'hidden',
                      cursor: 'zoom-in',
                      position: 'relative',
                      '&:after': {
                        content: '"Click para ampliar"',
                        position: 'absolute',
                        right: 14,
                        bottom: 14,
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        color: 'white',
                        bgcolor: 'rgba(0,0,0,0.55)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '999px',
                        px: 1.2,
                        py: 0.5
                      }
                    }}
                  >
                    <Box
                      component="img"
                      className="gear-image"
                      src={item.image}
                      alt={item.title}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        objectPosition: 'center',
                        transition: 'transform 0.45s ease'
                      }}
                    />
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.62)', lineHeight: 1.7 }}>
                        {item.description}
                      </Typography>
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{
                        color: BRAND_GREEN,
                        fontWeight: 900,
                        fontSize: '0.95rem',
                        letterSpacing: '0.18em',
                        pt: 0.3
                      }}
                    >
                      {item.number}
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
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
              alt="Mapa o infografia de la Ruta de la Muerte"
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
              Desciende desde las cumbres nevadas de los Andes hasta la exuberante selva de los Yungas en uno de los recorridos en bicicleta mas espectaculares y famosos del mundo. Mas de 3,000 metros de desnivel en un paisaje que te dejara sin aliento.
            </Typography>

            <Grid container spacing={2} sx={{ mb: 4 }}>
              <Grid item xs={6}>
                <Typography variant="subtitle2" sx={{ color: BRAND_GREEN }}>Dificultad</Typography>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Intermedia / Avanzada</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="subtitle2" sx={{ color: BRAND_GREEN }}>Duracion</Typography>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Dia Completo (12 hrs)</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="subtitle2" sx={{ color: BRAND_GREEN }}>Distancia</Typography>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>~ 64 km de puro descenso</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="subtitle2" sx={{ color: BRAND_GREEN }}>Clima</Typography>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Frio a Tropical</Typography>
              </Grid>
            </Grid>

            <Button
              variant="outlined"
              href="/paquete/12"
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

      {/* Catalogo Interactivo de Bicicletas */}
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

      <Dialog
        open={Boolean(selectedItem)}
        onClose={handleCloseViewer}
        fullWidth
        maxWidth="xl"
        PaperProps={{
          sx: {
            backgroundColor: 'rgba(8,8,8,0.96)',
            backgroundImage: 'none',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '26px',
            overflow: 'hidden'
          }
        }}
      >
        {selectedItem && (
          <Box sx={{ p: { xs: 2, md: 3 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 2 }}>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>
                  {selectedItem.title}
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.65)' }}>
                  La lupa sigue el puntero y cada click alterna entre acercar y alejar
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton
                  onClick={handleCloseViewer}
                  sx={{
                    color: 'white',
                    bgcolor: 'rgba(255,255,255,0.06)',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.12)' }
                  }}
                >
                  <CloseIcon />
                </IconButton>
              </Box>
            </Box>

            <Grid container spacing={2.5} justifyContent="center">
              <Grid item xs={12} md={10} lg={9}>
                <Box
                  onMouseEnter={handleMagnifierEnter}
                  onMouseLeave={handleMagnifierLeave}
                  onMouseMove={handleMagnifierMove}
                  onClick={handleToggleZoom}
                  sx={{
                    minHeight: { xs: '58vh', md: '75vh' },
                    borderRadius: '22px',
                    background: 'radial-gradient(circle at top, rgba(0,255,0,0.12), rgba(255,255,255,0.03) 35%, rgba(255,255,255,0.01) 100%)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    p: { xs: 2, md: 4 },
                    position: 'relative',
                    cursor: { xs: 'default', md: 'zoom-in' }
                  }}
                >
                  <Box
                    ref={mainImageRef}
                    component="img"
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    sx={{
                      maxWidth: '100%',
                      maxHeight: '70vh',
                      width: 'auto',
                      height: 'auto',
                      objectFit: 'contain',
                      transform: 'scale(1)',
                      transformOrigin: '50% 50%',
                      transition: 'transform 0.18s ease-out'
                    }}
                  />

                  <Box
                    ref={lensRef}
                    sx={{
                      display: { xs: 'none', md: 'block' },
                      position: 'absolute',
                      width: 160,
                      height: 160,
                      left: 'calc(50% - 80px)',
                      top: 'calc(50% - 80px)',
                      borderRadius: '50%',
                      border: `2px solid ${isZoomed ? 'rgba(255,255,255,0.9)' : 'rgba(0,255,0,0.7)'}`,
                      bgcolor: 'rgba(255,255,255,0.06)',
                      boxShadow: '0 0 0 9999px rgba(0,0,0,0.12)',
                      pointerEvents: 'none',
                      backdropFilter: 'blur(1px)',
                      opacity: 1,
                      transition: 'opacity 0.15s ease'
                    }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}
      </Dialog>
    </Box>
  );
};

export default Biking;
