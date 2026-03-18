import { Box, Container, Grid, Typography, IconButton } from '@mui/material';
import { Facebook, Instagram, LocationOn, Phone, Email, AccessTime } from '@mui/icons-material';
import { CONTACT_CONFIG } from '../../config.js';

const BRAND_GREEN = '#00FF00';
const BRAND_BLACK = '#0A0A0A';

// Icono personalizado de TikTok
const TikTokIcon = ({ fontSize }) => (
  <svg 
    width={fontSize === 'small' ? '20' : '24'} 
    height={fontSize === 'small' ? '20' : '24'} 
    viewBox="0 0 24 24" 
    fill="currentColor"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/>
  </svg>
);

// Icono oficial de TripAdvisor (Rediseño 2020)
const TripAdvisorIcon = ({ fontSize }) => (
  <svg 
    width={fontSize === 'small' ? '20' : '24'} 
    height={fontSize === 'small' ? '20' : '24'} 
    viewBox="0 0 512 512" 
    fill="currentColor"
  >
    <path d="M128.2 127.9c-35.5 0-64.2 28.7-64.2 64.1 0 35.4 28.7 64.1 64.1 64.1s64.1-28.7 64.1-64.1c.1-35.4-28.6-64.1-64-64.1zm0 110c-25.3 0-45.9-20.5-45.9-45.9s20.5-45.9 45.9-45.9 45.9 20.5 45.9 45.9-20.5 45.9-45.8 45.9zm0-77.9c17.6 0 31.9 14.3 31.9 31.9s-14.3 31.9-31.9 31.9-31.9-14.3-31.9-31.9 14.3-31.9 31.9-31.9zm256-32.1c-35.4 0-64.1 28.7-64.1 64.1 0 35.4 28.7 64.1 64.1 64.1 35.4 0 64.1-28.7 64.1-64.1 0-35.4-28.7-64.1-64.1-64.1zm0 110c-25.3 0-45.9-20.5-45.9-45.9s20.5-45.9 45.9-45.9 45.9 20.5 45.9 45.9-20.5 45.9-45.8 45.9zm0-77.9c17.6 0 31.9 14.3 31.9 31.9s-14.3 31.9-31.9 31.9-31.9-14.3-31.9-31.9 14.3-31.9 31.9-31.9zm90.2-26.7l37.7-37.4h-76.4C392.9 29 321.8 0 255.9 0c-66 0-136.5 29-179.3 63.8H0l37.7 37.4C14.4 124.4 0 156.5 0 192c0 70.8 57.4 128.2 128.2 128.2 32.5 0 62.2-12.1 84.8-32.1l43.4 31.9 42.9-31.2-.5-1.2c22.7 20.2 52.5 32.5 85.3 32.5 70.8 0 128.2-57.4 128.2-128.2-.1-35.4-14.6-67.5-37.9-90.7zM368 64.8c-60.7 7.6-108.3 57.6-111.9 119.5-3.7-62-51.4-112.1-112.3-119.5 30.6-22 69.6-32.8 112.1-32.8s81.5 10.8 112.1 32.8z"/>
  </svg>
);

const Footer = () => {
  const socialLinks = [
    { 
      name: 'Facebook', 
      icon: Facebook, 
      url: CONTACT_CONFIG.social.facebook 
    },
    { 
      name: 'Instagram', 
      icon: Instagram, 
      url: CONTACT_CONFIG.social.instagram 
    },
    { 
      name: 'TikTok', 
      icon: TikTokIcon, 
      url: CONTACT_CONFIG.social.tiktok 
    },
    { 
      name: 'TripAdvisor', 
      icon: TripAdvisorIcon, 
      url: CONTACT_CONFIG.social.tripadvisor 
    }
  ];

  return (
    <Box
      id="contacto"
      component="footer"
      sx={{
        backgroundColor: BRAND_BLACK,
        color: 'white',
        borderTop: `1px solid ${BRAND_GREEN}33`,
        pt: 8,
        pb: 4,
        mt: 'auto',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '2px',
          background: `linear-gradient(90deg, transparent, ${BRAND_GREEN}, transparent)`,
        }
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Columna 1: Información de la empresa */}
          <Grid item xs={12} md={6}>
            <Typography
              variant="h5"
              sx={{
                mb: 3,
                fontWeight: 900,
                color: BRAND_GREEN,
                letterSpacing: '1px'
              }}
            >
              MTB <span style={{ color: 'white', fontWeight: 400, fontSize: '0.9rem' }}>| Maniatic TravelBol</span>
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', mb: 4, lineHeight: 1.8 }}>
              Agencia de viajes con actitud. Especialistas en aventuras extremas
              y experiencias auténticas en el corazón de Bolivia.
            </Typography>

            {/* Redes sociales */}
            <Box>
              <Typography variant="subtitle2" sx={{ color: BRAND_GREEN, mb: 2, fontWeight: 700, textTransform: 'uppercase', fontSize: '0.75rem' }}>
                Conecta con nosotros
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                {socialLinks.map((social, i) => (
                  <IconButton
                    key={i}
                    component="a"
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    color="inherit"
                    sx={{
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        backgroundColor: BRAND_GREEN,
                        color: BRAND_BLACK,
                        transform: 'translateY(-3px)'
                      }
                    }}
                  >
                    <social.icon fontSize="small" />
                  </IconButton>
                ))}
              </Box>
            </Box>
          </Grid>



          {/* Columna 3: Contacto */}
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, fontSize: '1rem', color: BRAND_GREEN, textTransform: 'uppercase' }}>
              Contacto
            </Typography>
            <Box sx={{ color: 'rgba(255,255,255,0.6)', display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <LocationOn sx={{ color: BRAND_GREEN, fontSize: '1.2rem' }} />
                Linares 972, La Paz, Bolivia
              </Typography>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Phone sx={{ color: BRAND_GREEN, fontSize: '1.2rem' }} />
                +591 72095243 / +591 68181644
              </Typography>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Email sx={{ color: BRAND_GREEN, fontSize: '1.2rem' }} />
                maniatic.travelbol@gmail.com
              </Typography>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <AccessTime sx={{ color: BRAND_GREEN, fontSize: '1.2rem' }} />
                Lun-Sáb: 09:00 - 19:30
              </Typography>
            </Box>
          </Grid>


        </Grid>

        {/* Línea divisoria y copyright */}
        <Box sx={{
          borderTop: `1px solid rgba(255,255,255,0.05)`,
          mt: 8,
          pt: 4,
          textAlign: 'center'
        }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.4)', fontWeight: 600, letterSpacing: '1px' }}>
            © {new Date().getFullYear()} MANIATIC TRAVELBOL. Todos los derechos reservados.
          </Typography>
          <Typography variant="caption" sx={{ color: BRAND_GREEN, mt: 1, display: 'block', opacity: 0.6 }}>
            Viajes con ACTITUD 🏔️ Bolivia
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;