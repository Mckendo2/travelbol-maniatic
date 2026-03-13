import React, { useState } from 'react';
import {
  Box, Container, Typography, Grid, Card, CardMedia, CardContent,
  Button, Dialog, DialogContent, DialogTitle, IconButton, Stack, Divider, Chip
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SettingsIcon from '@mui/icons-material/Settings'; // Para especificaciones

// Colores de la marca (importados o definidos localmente para asegurar consistencia)
const BRAND_GREEN = '#00FF00';
const BRAND_GREEN_DARK = '#00CC00';
const BRAND_BLACK = '#0A0A0A';

// Mock Data: 6 Bicicletas Premium
const bikes = [
  {
    id: 1,
    name: 'Trek Slash 9.9 XTR',
    category: 'Enduro',
    shortDescription: 'La bestia del descenso y la eficiencia en subida.',
    fullDescription: 'Construida con cuadro de carbono OCLV Mountain completo, esta máquina de enduro cuenta con suspensión de alto recorrido y componentes Shimano XTR de nivel profesional. Perfecta para conquistar los terrenos más salvajes del Camino de la Muerte.',
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Usa Unsplash realista
    gallery: [
      'https://images.unsplash.com/photo-1544191696-102dbdce06b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1579308107772-56c6db23cbd5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      type: 'Mountain Bike / Enduro',
      frameMaterial: 'Carbono OCLV Mountain',
      wheelSize: '29"',
      speeds: '12 Velocidades (1x12)',
      brakes: 'Shimano XTR M9120 hidráulicos (4 pistones)',
      suspension: 'Doble (Frontal 170mm / Trasera 160mm)',
      weight: '14.2 kg'
    }
  },
  {
    id: 2,
    name: 'Specialized Stumpjumper EVO',
    category: 'Trail / All-Mountain',
    shortDescription: 'Geometría ajustable y rendimiento sin concesiones.',
    fullDescription: 'La Stumpjumper EVO Elite Alloy ofrece un control sin precedentes, tracción envidiable y características de resistencia al tope. Su cuadro de aleación M5 es súper resistente, ideal para los descensos largos de los Yungas.',
    image: 'https://images.unsplash.com/photo-1571333149880-9759750b2aa7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1558980394-0a37c3da33f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      type: 'Mountain Bike / Trail',
      frameMaterial: 'Aluminio M5',
      wheelSize: '29"',
      speeds: '12 Velocidades SRAM GX Eagle',
      brakes: 'SRAM Code RS hidráulicos (4 pistones)',
      suspension: 'Doble (Frontal 160mm / Trasera 150mm)',
      weight: '15.1 kg'
    }
  },
  {
    id: 3,
    name: 'Santa Cruz V10 CC',
    category: 'Downhill',
    shortDescription: 'La leyenda del circuito mundial de Downhill.',
    fullDescription: 'Diseñada específicamente para ir rápido cuesta abajo. La V10 es la bicicleta perfecta para quienes buscan destrozar los tiempos de descenso con una confianza absoluta gracias a su cuadro de carbono CC de primer nivel.',
    image: 'https://images.unsplash.com/photo-1528629297340-d1d466945dc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    gallery: [],
    specs: {
      type: 'Mountain Bike / Downhill',
      frameMaterial: 'Carbono CC Pro',
      wheelSize: '29" Delantera / 27.5" Trasera (Mullet)',
      speeds: '7 Velocidades SRAM X01 DH',
      brakes: 'SRAM Code RSC hidráulicos',
      suspension: 'Doble (Frontal 203mm / Trasera 215mm)',
      weight: '16.5 kg'
    }
  }
];

const BikeCatalog = () => {
  const [openModal, setOpenModal] = useState(false);
  const [selectedBike, setSelectedBike] = useState(null);

  const handleOpen = (bike) => {
    setSelectedBike(bike);
    setOpenModal(true);
  };

  const handleClose = () => {
    setOpenModal(false);
    // Pequeño retardo para limpiar la bici y que la animación de cierre se vea fluida
    setTimeout(() => setSelectedBike(null), 300);
  };

  return (
    <Box sx={{ py: 10, bgcolor: '#111' }}>
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 4, lg: 8 } }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, textTransform: 'uppercase', mb: 2, color: 'white' }}>
            Nuestra <span style={{ color: BRAND_GREEN }}>Flota Premium</span>
          </Typography>
          <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.7)', fontWeight: 300, mb: 4 }}>
            Conoce las máquinas que garantizan tu seguridad y diversión.
          </Typography>
          <Box sx={{ width: '80px', height: '4px', bgcolor: BRAND_GREEN, mx: 'auto' }} />
        </Box>

        {/* Grid Responsivo: 1 col móvil (xs), 2 cols tablet (sm), 3 cols desktop (md) */}
        <Grid container spacing={5} alignItems="stretch">
          {bikes.map((bike) => (
            <Grid item xs={12} sm={6} md={4} key={bike.id} sx={{ display: 'flex' }}>
              <Card
                onClick={() => handleOpen(bike)}
                sx={{
                  bgcolor: '#1A1A1A',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  width: '100%',
                  border: '1px solid rgba(255,255,255,0.05)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                  '&:hover': {
                    border: `1px solid ${BRAND_GREEN}`,
                    boxShadow: `0 15px 40px rgba(0,255,0,0.1)`,
                    '& .bike-image': { transform: 'scale(1.1)' },
                    '& .hover-overlay': { opacity: 1 }
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                <Box sx={{ position: 'relative', overflow: 'hidden', height: { xs: 280, md: 350 } }}>
                  <CardMedia
                    className="bike-image"
                    component="img"
                    height="100%"
                    image={bike.image}
                    alt={bike.name}
                    sx={{ transition: 'transform 0.5s ease', objectFit: 'cover', height: '100%' }}
                  />
                  {/* Overlay oscuro y botón on hover */}
                  <Box
                    className="hover-overlay"
                    sx={{
                      position: 'absolute',
                      top: 0, left: 0, right: 0, bottom: 0,
                      bgcolor: 'rgba(0,0,0,0.6)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: 0,
                      transition: 'opacity 0.3s ease'
                    }}
                  >
                    <Button
                      variant="outlined"
                      onClick={(e) => { e.stopPropagation(); handleOpen(bike); }}
                      sx={{
                        color: BRAND_GREEN,
                        borderColor: BRAND_GREEN,
                        bgcolor: 'rgba(0,0,0,0.4)',
                        backdropFilter: 'blur(4px)',
                        px: 4,
                        py: 1.5,
                        fontSize: '1.1rem',
                        '&:hover': { bgcolor: BRAND_GREEN, color: BRAND_BLACK }
                      }}
                    >
                      Ver Detalles
                    </Button>
                  </Box>
                  <Chip
                    label={bike.category}
                    size="medium"
                    sx={{
                      position: 'absolute', top: 20, right: 20,
                      bgcolor: BRAND_GREEN, color: BRAND_BLACK, fontWeight: 'bold'
                    }}
                  />
                </Box>
                <CardContent sx={{ p: { xs: 3, md: 4 }, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Typography variant="h4" sx={{ color: 'white', fontWeight: 'bold', mb: 2, fontSize: { xs: '1.5rem', md: '1.8rem' } }}>
                    {bike.name}
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, fontSize: '1.1rem' }}>
                    {bike.shortDescription}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Modal de Detalles de Bicicleta */}
      <Dialog
        open={openModal}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: '#1E1E1E',
            borderRadius: '20px',
            color: 'white',
            overflow: 'hidden',
            border: `1px solid rgba(0,255,0,0.2)`
          }
        }}
      >
        {selectedBike && (
          <>
            {/* Cabecera del Dialog: Imagen principal */}
            <Box sx={{ position: 'relative', height: { xs: 250, md: 400 }, overflow: 'hidden' }}>
              <CardMedia
                component="img"
                image={selectedBike.image}
                alt={selectedBike.name}
                sx={{ height: '100%', objectFit: 'cover' }}
              />
              <IconButton
                aria-label="close"
                onClick={handleClose}
                sx={{
                  position: 'absolute',
                  right: 16,
                  top: 16,
                  color: 'white',
                  bgcolor: 'rgba(0,0,0,0.5)',
                  '&:hover': { bgcolor: BRAND_GREEN, color: BRAND_BLACK }
                }}
              >
                <CloseIcon />
              </IconButton>
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 0, left: 0, right: 0,
                  background: 'linear-gradient(transparent, rgba(30,30,30,1))',
                  p: 3, pt: 8
                }}
              >
                <Chip label={selectedBike.category} sx={{ bgcolor: BRAND_GREEN, color: BRAND_BLACK, fontWeight: 'bold', mb: 1 }} />
                <Typography variant="h3" sx={{ fontWeight: 900 }}>{selectedBike.name}</Typography>
              </Box>
            </Box>

            <DialogContent sx={{ p: { xs: 3, md: 5 } }}>
              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" sx={{ color: BRAND_GREEN, mb: 2, fontWeight: 'bold' }}>
                    Descripción
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.8, mb: 4 }}>
                    {selectedBike.fullDescription}
                  </Typography>

                  {/* Galería pequeña (si hay más imágenes) */}
                  {selectedBike.gallery.length > 0 && (
                    <Box sx={{ mb: 4 }}>
                      <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.5)', mb: 1, textTransform: 'uppercase' }}>
                        Galería
                      </Typography>
                      <Stack direction="row" spacing={2}>
                        {selectedBike.gallery.map((img, idx) => (
                          <Box
                            key={idx}
                            sx={{
                              width: 80, height: 60, borderRadius: '8px',
                              overflow: 'hidden', border: '1px solid rgba(255,255,255,0.2)'
                            }}
                          >
                            <img src={img} alt={`Gallery ${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          </Box>
                        ))}
                      </Stack>
                    </Box>
                  )}
                </Grid>

                <Grid item xs={12} md={6}>
                  <Box sx={{ bgcolor: 'rgba(0,0,0,0.3)', borderRadius: '16px', p: 3, border: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                      <SettingsIcon sx={{ color: BRAND_GREEN, mr: 1 }} />
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        Especificaciones Técnicas
                      </Typography>
                    </Box>
                    <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 2 }} />

                    <Stack spacing={2.5}>
                      {[
                        { label: 'Tipo', value: selectedBike.specs.type },
                        { label: 'Cuadro', value: selectedBike.specs.frameMaterial },
                        { label: 'Ruedas', value: selectedBike.specs.wheelSize },
                        { label: 'Suspensión', value: selectedBike.specs.suspension },
                        { label: 'Transmisión', value: selectedBike.specs.speeds },
                        { label: 'Frenos', value: selectedBike.specs.brakes },
                        { label: 'Peso', value: selectedBike.specs.weight }
                      ].map((spec, i) => (
                        <Box key={i} sx={{ display: 'flex', flexDirection: 'column' }}>
                          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            {spec.label}
                          </Typography>
                          <Typography variant="body1" sx={{ color: 'white', fontWeight: 500 }}>
                            {spec.value}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </Box>
                </Grid>
              </Grid>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default BikeCatalog;
