import React, { useRef, useState } from 'react';
import {
  Box, Container, Typography, Grid, Card, CardMedia, CardContent,
  Button, Dialog, DialogContent, IconButton, Stack, Divider, Chip
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SettingsIcon from '@mui/icons-material/Settings'; // Para especificaciones
import VisibilityIcon from '@mui/icons-material/Visibility';
import konaentorage from '../../../assets/kona-entorage.png';
// Colores de la marca (importados o definidos localmente para asegurar consistencia)
const BRAND_GREEN = '#00FF00';
const BRAND_GREEN_DARK = '#00CC00';
const BRAND_BLACK = '#0A0A0A';

// Mock Data: 6 Bicicletas Premium
const bikes = [
  {
    id: 1,
    name: 'GIANT',
    category: 'Hardtail / XC',
    shortDescription: 'Ideal para subir colinas de forma eficiente y rodar por terrenos de tierra.',
    fullDescription: 'Es una bicicleta de montaña tipo Hardtail (cola rígida, solo tiene suspensión adelante). Está diseñada para Cross Country (XC) y senderos moderados. Es ideal para subir colinas de forma eficiente y rodar por terrenos de tierra sin demasiados saltos o rocas extremas. Es una excelente bicicleta de iniciación/nivel medio.',
    image: 'https://www.sefiles.net/images/library/large/giant-talon-4-381543-11.jpg',
    gallery: [],
    specs: {
      type: 'Mountain Bike / XC',
      frameMaterial: 'Aluminio de grado ALUXX',
      wheelSize: '27.5" y 29"',
      speeds: 'Shimano Altus o Acera (3x8 o 3x9)',
      brakes: 'Disco hidráulicos (160mm)',
      suspension: 'Frontal SR Suntour XCT/XCM (100mm)',
      weight: 'N/A'
    }
  },
  {
    id: 2,
    name: 'KONA',
    category: 'Freeride / All-Mountain',
    shortDescription: 'Bicicleta robusta diseñada para soportar descensos agresivos, raíces y saltos.',
    fullDescription: 'Es un modelo clásico de la época dorada del Freeride y el All-Mountain. Es una bicicleta de doble suspensión (Full Suspension) muy robusta, diseñada para soportar descensos agresivos, raíces y saltos, pero que aún permite pedalear de subida gracias a su geometría. Es pesada pero indestructible.',
    image: 'https://marshgate.wordpress.com/wp-content/uploads/2012/11/kona-coiler-20051.jpg',
    gallery: [],
    specs: {
      type: 'Mountain Bike / Freeride',
      frameMaterial: 'Aluminio Kona Clump 7005',
      wheelSize: '26"',
      speeds: 'Shimano Deore/LX (2x9)',
      brakes: 'Disco hidráulicos Hayes HFX-9 (203mm)',
      suspension: 'Doble (Frontal Marzocchi 130-150mm / Trasera Fox Vanilla R)',
      weight: 'N/A'
    }
  },
  {
    id: 3,
    name: 'KONA NEW',
    category: 'Freeride / Downhill',
    shortDescription: 'Leyenda absoluta del Freeride extremo y el Downhill (Descenso).',
    fullDescription: 'Es una leyenda absoluta del Freeride extremo y el Downhill (Descenso). El nombre "Stinky" es famosísimo en el mundo del ciclismo. Esta bicicleta no está hecha para subir pedaleando; está diseñada para que te lleven a la cima de la montaña y bajar a toda velocidad absorbiendo rocas gigantes, cortados y saltos masivos.',
    image: konaentorage,
    gallery: [],
    specs: {
      type: 'Mountain Bike / Downhill',
      frameMaterial: 'Aluminio Kona Clump DH 7005',
      wheelSize: '26"',
      speeds: 'Shimano Deore/XT o SRAM X5 (1x9 o 2x9)',
      brakes: 'Disco hidráulicos (203mm)',
      suspension: 'Doble (Frontal 180mm / Trasera 180mm)',
      weight: 'N/A'
    }
  }
];

const BikeCatalog = () => {
  const [openModal, setOpenModal] = useState(false);
  const [selectedBike, setSelectedBike] = useState(null);
  const [openImageViewer, setOpenImageViewer] = useState(false);
  const [imageZoomed, setImageZoomed] = useState(false);
  const mainImageRef = useRef(null);
  const lensRef = useRef(null);

  const handleOpen = (bike) => {
    setSelectedBike(bike);
    setOpenModal(true);
  };

  const handleOpenImageViewer = (bike) => {
    setSelectedBike(bike);
    setImageZoomed(false);
    setOpenImageViewer(true);

    if (mainImageRef.current) {
      mainImageRef.current.style.transform = 'scale(1)';
      mainImageRef.current.style.transformOrigin = '50% 50%';
    }
  };

  const handleClose = () => {
    setOpenModal(false);
    // Pequeño retardo para limpiar la bici y que la animación de cierre se vea fluida
    setTimeout(() => setSelectedBike(null), 300);
  };

  const handleCloseImageViewer = () => {
    setOpenImageViewer(false);
    setImageZoomed(false);

    if (mainImageRef.current) {
      mainImageRef.current.style.transform = 'scale(1)';
      mainImageRef.current.style.transformOrigin = '50% 50%';
    }
  };

  const handleToggleImageZoom = () => {
    setImageZoomed((current) => {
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
                <Box
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenImageViewer(bike);
                  }}
                  sx={{ position: 'relative', overflow: 'hidden', height: { xs: 280, md: 350 } }}
                >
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
                      opacity: 0,
                      transition: 'opacity 0.3s ease'
                    }}
                  />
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
                  <Stack direction="row" spacing={1.2} sx={{ mt: 3 }}>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<VisibilityIcon />}
                      onClick={(e) => { e.stopPropagation(); handleOpen(bike); }}
                      sx={{
                        color: BRAND_GREEN,
                        borderColor: 'rgba(0,255,0,0.35)',
                        fontSize: '0.78rem',
                        px: 1.5,
                        py: 0.7,
                        borderRadius: '999px',
                        '&:hover': {
                          borderColor: BRAND_GREEN,
                          bgcolor: 'rgba(0,255,0,0.08)'
                        }
                      }}
                    >
                      Ver detalles
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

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
              <Box
                sx={{
                  position: 'relative',
                  height: { xs: 280, md: 420 },
                  overflow: 'hidden',
                  bgcolor: '#111',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  p: { xs: 2, md: 3 }
                }}
              >
                <CardMedia
                  component="img"
                  image={selectedBike.image}
                  alt={selectedBike.name}
                  onClick={() => handleOpenImageViewer(selectedBike)}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'center',
                    cursor: 'zoom-in'
                  }}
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

        <Dialog
          open={openImageViewer}
          onClose={handleCloseImageViewer}
          maxWidth="lg"
          fullWidth
          PaperProps={{
            sx: {
              bgcolor: '#101010',
              borderRadius: '22px',
              color: 'white',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.08)'
            }
          }}
        >
          {selectedBike && (
            <Box sx={{ p: { xs: 2, md: 3 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 2 }}>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>
                    {selectedBike.name}
                  </Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.65)' }}>
                    La lupa sigue el puntero y cada click alterna entre acercar y alejar
                  </Typography>
                </Box>
                <IconButton
                  onClick={handleCloseImageViewer}
                  sx={{
                    color: 'white',
                    bgcolor: 'rgba(255,255,255,0.06)',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.12)' }
                  }}
                >
                  <CloseIcon />
                </IconButton>
              </Box>

              <Box
                onMouseEnter={handleMagnifierEnter}
                onMouseLeave={handleMagnifierLeave}
                onMouseMove={handleMagnifierMove}
                onClick={handleToggleImageZoom}
                sx={{
                  minHeight: { xs: '60vh', md: '78vh' },
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.08)',
                  background: 'radial-gradient(circle at top, rgba(0,255,0,0.1), rgba(255,255,255,0.02) 40%, rgba(255,255,255,0.01) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'auto',
                  p: { xs: 2, md: 4 },
                  cursor: { xs: 'default', md: 'zoom-in' },
                  position: 'relative'
                }}
              >
                <Box
                  ref={mainImageRef}
                  component="img"
                  src={selectedBike.image}
                  alt={selectedBike.name}
                  sx={{
                    maxWidth: '100%',
                    maxHeight: '72vh',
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
                    border: `2px solid ${imageZoomed ? 'rgba(255,255,255,0.9)' : 'rgba(0,255,0,0.7)'}`,
                    bgcolor: 'rgba(255,255,255,0.06)',
                    boxShadow: '0 0 0 9999px rgba(0,0,0,0.12)',
                    pointerEvents: 'none',
                    backdropFilter: 'blur(1px)',
                    opacity: 1,
                    transition: 'opacity 0.15s ease'
                  }}
                />
              </Box>
            </Box>
          )}
        </Dialog>
      </Container>
    </Box>
  );
};

export default BikeCatalog;
