import { Box, Container, IconButton } from '@mui/material';
import { Facebook, Instagram } from '@mui/icons-material';
import { CONTACT_CONFIG } from '../../config.js';

// Icono personalizado de TikTok
const TikTokIcon = ({ fontSize }) => (
  <svg 
    width={fontSize === 'small' ? '18' : '22'} 
    height={fontSize === 'small' ? '18' : '22'} 
    viewBox="0 0 24 24" 
    fill="currentColor"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/>
  </svg>
);

// Icono oficial de TripAdvisor (Rediseño 2020)
const TripAdvisorIcon = ({ fontSize }) => (
  <svg 
    width={fontSize === 'small' ? '18' : '22'} 
    height={fontSize === 'small' ? '18' : '22'} 
    viewBox="0 0 512 512" 
    fill="currentColor"
  >
    <path d="M128.2 127.9c-35.5 0-64.2 28.7-64.2 64.1 0 35.4 28.7 64.1 64.1 64.1s64.1-28.7 64.1-64.1c.1-35.4-28.6-64.1-64-64.1zm0 110c-25.3 0-45.9-20.5-45.9-45.9s20.5-45.9 45.9-45.9 45.9 20.5 45.9 45.9-20.5 45.9-45.8 45.9zm0-77.9c17.6 0 31.9 14.3 31.9 31.9s-14.3 31.9-31.9 31.9-31.9-14.3-31.9-31.9 14.3-31.9 31.9-31.9zm256-32.1c-35.4 0-64.1 28.7-64.1 64.1 0 35.4 28.7 64.1 64.1 64.1 35.4 0 64.1-28.7 64.1-64.1 0-35.4-28.7-64.1-64.1-64.1zm0 110c-25.3 0-45.9-20.5-45.9-45.9s20.5-45.9 45.9-45.9 45.9 20.5 45.9 45.9-20.5 45.9-45.8 45.9zm0-77.9c17.6 0 31.9 14.3 31.9 31.9s-14.3 31.9-31.9 31.9-31.9-14.3-31.9-31.9 14.3-31.9 31.9-31.9zm90.2-26.7l37.7-37.4h-76.4C392.9 29 321.8 0 255.9 0c-66 0-136.5 29-179.3 63.8H0l37.7 37.4C14.4 124.4 0 156.5 0 192c0 70.8 57.4 128.2 128.2 128.2 32.5 0 62.2-12.1 84.8-32.1l43.4 31.9 42.9-31.2-.5-1.2c22.7 20.2 52.5 32.5 85.3 32.5 70.8 0 128.2-57.4 128.2-128.2-.1-35.4-14.6-67.5-37.9-90.7zM368 64.8c-60.7 7.6-108.3 57.6-111.9 119.5-3.7-62-51.4-112.1-112.3-119.5 30.6-22 69.6-32.8 112.1-32.8s81.5 10.8 112.1 32.8z"/>
  </svg>
);

const TopBar = () => {
  const socialLinks = [
    { name: 'Facebook', icon: Facebook, url: CONTACT_CONFIG.social.facebook },
    { name: 'Instagram', icon: Instagram, url: CONTACT_CONFIG.social.instagram },
    { name: 'TikTok', icon: TikTokIcon, url: CONTACT_CONFIG.social.tiktok },
    { name: 'TripAdvisor', icon: TripAdvisorIcon, url: CONTACT_CONFIG.social.tripadvisor }
  ];

  return (
    <Box 
      sx={{ 
        backgroundColor: '#000000',
        py: 0.5,
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1201, // Por encima del AppBar de MUI
        transition: 'all 0.3s ease'
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
          {socialLinks.map((social, i) => (
            <IconButton
              key={i}
              component="a"
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              color="inherit"
              size="small"
              sx={{
                color: 'white',
                opacity: 0.8,
                '&:hover': {
                  color: '#00FF00',
                  opacity: 1,
                  transform: 'translateY(-1px)'
                },
                transition: 'all 0.2s ease'
              }}
            >
              <social.icon fontSize="small" />
            </IconButton>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default TopBar;
