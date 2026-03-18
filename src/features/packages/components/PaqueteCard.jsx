import { Box, Typography, Button, Chip } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import StarIcon from '@mui/icons-material/Star';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const BRAND_GREEN = '#00FF00';
const BRAND_GREEN_DARK = '#00CC00';
const BRAND_BLACK = '#0A0A0A';

import { CONTACT_CONFIG } from '../../../config.js';

/* Colores por categoría */
const categoryColor = {
  Naturaleza: '#22C55E',
  Aventura: '#0EA5E9',
  Cultural: '#F59E0B',
  Extremo: '#EF4444',
};

const PaqueteCard = ({ paquete, index }) => {
  const navigate = useNavigate();

  const handleVerDetalles = () => navigate(`/paquete/${paquete.id}`);

  const handleWhatsApp = () => {
    const msg = CONTACT_CONFIG.whatsapp.messageTemplates.packageInquiry(paquete.nombre);
    window.open(`https://wa.me/${CONTACT_CONFIG.whatsapp.fullNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const catColor = categoryColor[paquete.categoria] || BRAND_GREEN;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true, margin: '-40px' }}
      style={{ height: '100%', width: '100%' }}
    >
      <Box
        sx={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '18px',
          overflow: 'hidden',
          background: '#111111',
          border: '1px solid rgba(255,255,255,0.08)',
          transition: 'all 0.35s ease',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
          '&:hover': {
            border: `1px solid ${BRAND_GREEN}66`,
            boxShadow: `0 0 40px ${BRAND_GREEN}22, 0 20px 50px rgba(0,0,0,0.6)`,
            transform: 'translateY(-8px)',
          },
          '&:hover .card-img': {
            transform: 'scale(1.07)',
          },
        }}
      >
        {/* Imagen con altura fija */}
        <Box sx={{
          position: 'relative',
          overflow: 'hidden',
          height: '180px',  // Altura fija
          flexShrink: 0
        }}>
          <Box
            className="card-img"
            component="img"
            src={paquete.imagen}
            alt={paquete.nombre}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              transition: 'transform 0.5s ease',
              display: 'block',
            }}
          />
          {/* Overlay */}
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.65) 100%)',
            }}
          />

          {/* Badge de categoría */}
          <Chip
            label={paquete.categoria}
            size="small"
            sx={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              backgroundColor: catColor,
              color: '#fff',
              fontWeight: 700,
              fontSize: '0.68rem',
              letterSpacing: '0.5px',
              height: '22px',
            }}
          />

          {/* Badge especial */}
          {paquete.badge && (
            <Chip
              label={paquete.badge}
              size="small"
              sx={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                backgroundColor: BRAND_BLACK,
                color: BRAND_GREEN,
                border: `1px solid ${BRAND_GREEN}`,
                fontWeight: 700,
                fontSize: '0.62rem',
                letterSpacing: '0.5px',
                height: '22px',
              }}
            />
          )}
        </Box>

        {/* Contenido con altura fija y flexbox para distribución uniforme */}
        <Box sx={{
          display: 'flex',
          flexDirection: 'column',
          p: '16px',
          flex: 1,  // Toma el espacio restante
          minHeight: '220px',  // Altura mínima fija
        }}>
          {/* Título - altura fija para 2 líneas */}
          <Typography
            sx={{
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '1rem',
              lineHeight: 1.3,
              mb: 1,
              height: '2.6rem',  // Altura fija para 2 líneas
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {paquete.nombre}
          </Typography>

          {/* Ubicación y duración */}
          <Box sx={{ mb: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px', mb: 0.5 }}>
              <LocationOnIcon sx={{ fontSize: '0.9rem', color: catColor }} />
              <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.8rem' }}>
                {paquete.destino}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <AccessTimeIcon sx={{ fontSize: '0.9rem', color: BRAND_GREEN_DARK }} />
              <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.8rem' }}>
                {paquete.duracion}
              </Typography>
            </Box>
          </Box>

          {/* Descripción - altura fija para 2 líneas */}
          <Typography
            sx={{
              color: 'rgba(255,255,255,0.45)',
              fontSize: '0.8rem',
              lineHeight: 1.5,
              mb: 1.5,
              height: '2.4rem',  // Altura fija para 2 líneas
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {paquete.descripcion}
          </Typography>

          {/* Rating */}
          <Box sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            mb: 2,
            height: '24px'  // Altura fija
          }}>
            <StarIcon sx={{ fontSize: '0.9rem', color: '#FBBF24' }} />
            <Typography sx={{ color: '#FBBF24', fontWeight: 700, fontSize: '0.85rem' }}>
              {paquete.calificacion || '4.5'}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem' }}>
              ({paquete.resenas || '128'})
            </Typography>
          </Box>

          {/* Botones - siempre al fondo */}
          <Box sx={{
            display: 'flex',
            gap: '8px',
            marginTop: 'auto',  // Empuja los botones hacia abajo
            height: '40px'  // Altura fija
          }}>
            <Button
              onClick={handleVerDetalles}
              sx={{
                flex: 1,
                color: '#FFFFFF',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
                fontSize: '0.75rem',
                py: '6px',
                textTransform: 'none',
                fontWeight: 600,
                '&:hover': {
                  border: `1px solid ${BRAND_GREEN}`,
                  color: BRAND_GREEN,
                  background: 'transparent',
                },
              }}
            >
              Detalles
            </Button>
            <Button
              onClick={handleWhatsApp}
              startIcon={<WhatsAppIcon sx={{ fontSize: '0.9rem !important' }} />}
              sx={{
                flex: 1.2,
                background: `linear-gradient(135deg, ${BRAND_GREEN}, ${BRAND_GREEN_DARK})`,
                color: BRAND_BLACK,
                borderRadius: '8px',
                fontSize: '0.75rem',
                py: '6px',
                textTransform: 'none',
                fontWeight: 700,
                '&:hover': {
                  background: BRAND_GREEN,
                  boxShadow: `0 0 20px ${BRAND_GREEN}55`,
                },
              }}
            >
              Consultar
            </Button>
          </Box>
        </Box>
      </Box>
    </motion.div>
  );
};

export default PaqueteCard;