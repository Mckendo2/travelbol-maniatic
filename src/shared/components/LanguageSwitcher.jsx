import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Button,
  IconButton,
  ListSubheader,
  Menu,
  MenuItem,
  Typography,
} from '@mui/material';
import TranslateIcon from '@mui/icons-material/Translate';

const STORAGE_KEY = 'travelbol-language';
const GOOGLE_SCRIPT_ID = 'google-translate-script';
const GOOGLE_CONTAINER_ID = 'google_translate_element';

const languages = [
  { code: 'es', label: 'Espanol' },
  { code: 'en', label: 'English' },
  { code: 'pt', label: 'Portugues' },
  { code: 'fr', label: 'Francais' },
  { code: 'de', label: 'Deutsch' },
  { code: 'it', label: 'Italiano' },
  { code: 'nl', label: 'Nederlands' },
  { code: 'ru', label: 'Russkiy' },
  { code: 'ja', label: 'Japanese' },
  { code: 'ko', label: 'Korean' },
  { code: 'zh-CN', label: 'Chinese' },
  { code: 'ar', label: 'Arabic' },
];

const setGoogleTranslateCookie = (languageCode) => {
  const cookieValue = `/es/${languageCode}`;
  document.cookie = `googtrans=${cookieValue};path=/`;

  if (window.location.hostname.includes('.')) {
    document.cookie = `googtrans=${cookieValue};path=/;domain=${window.location.hostname}`;
  }
};

const LanguageSwitcher = ({ scrolled }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [translatorReady, setTranslatorReady] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(() => (
    localStorage.getItem(STORAGE_KEY) || 'es'
  ));

  const selectedLabel = useMemo(() => (
    languages.find((language) => language.code === selectedLanguage)?.label || 'Idioma'
  ), [selectedLanguage]);

  useEffect(() => {
    const initializeGoogleTranslate = () => {
      const container = document.getElementById(GOOGLE_CONTAINER_ID);
      if (!container || container.dataset.initialized === 'true') {
        return;
      }

      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'es',
            autoDisplay: false,
            includedLanguages: languages.map((language) => language.code).join(','),
          },
          GOOGLE_CONTAINER_ID
        );
        container.dataset.initialized = 'true';
      }
    };

    window.googleTranslateElementInit = initializeGoogleTranslate;

    if (!document.getElementById(GOOGLE_SCRIPT_ID)) {
      const script = document.createElement('script');
      script.id = GOOGLE_SCRIPT_ID;
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    } else {
      initializeGoogleTranslate();
    }

    const intervalId = window.setInterval(() => {
      const combo = document.querySelector('.goog-te-combo');
      if (combo) {
        setTranslatorReady(true);
        window.clearInterval(intervalId);
      }
    }, 500);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (!translatorReady || selectedLanguage === 'es') {
      return;
    }

    const combo = document.querySelector('.goog-te-combo');
    if (!combo) {
      return;
    }

    combo.value = selectedLanguage;
    combo.dispatchEvent(new Event('change'));
    setGoogleTranslateCookie(selectedLanguage);
  }, [selectedLanguage, translatorReady]);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLanguageChange = (languageCode) => {
    localStorage.setItem(STORAGE_KEY, languageCode);
    setSelectedLanguage(languageCode);

    if (languageCode === 'es') {
      setGoogleTranslateCookie('es');
      handleClose();
      window.location.reload();
      return;
    }

    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
      combo.value = languageCode;
      combo.dispatchEvent(new Event('change'));
    } else {
      setGoogleTranslateCookie(languageCode);
    }

    handleClose();
  };

  const desktopTriggerStyles = {
    display: { xs: 'none', md: 'inline-flex' },
    color: 'inherit',
    borderColor: scrolled ? 'rgba(14, 165, 233, 0.3)' : 'rgba(255,255,255,0.35)',
    backgroundColor: scrolled ? 'rgba(14, 165, 233, 0.08)' : 'rgba(255,255,255,0.08)',
    px: 1.5,
    textTransform: 'none',
    '&:hover': {
      backgroundColor: scrolled ? 'rgba(14, 165, 233, 0.14)' : 'rgba(255,255,255,0.14)',
      borderColor: scrolled ? '#0EA5E9' : 'rgba(255,255,255,0.6)',
    },
  };

  const mobileTriggerStyles = {
    display: { xs: 'inline-flex', md: 'none' },
    color: scrolled ? '#1E293B' : 'white',
  };

  return (
    <>
      <Box
        id={GOOGLE_CONTAINER_ID}
        sx={{
          position: 'fixed',
          left: -9999,
          bottom: 0,
          opacity: 0,
          pointerEvents: 'none',
        }}
      />

      <Button
        variant="outlined"
        startIcon={<TranslateIcon />}
        onClick={handleOpen}
        sx={desktopTriggerStyles}
      >
        {selectedLabel}
      </Button>

      <IconButton
        color="inherit"
        aria-label="Seleccionar idioma"
        onClick={handleOpen}
        sx={mobileTriggerStyles}
      >
        <TranslateIcon />
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        keepMounted
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 220,
            maxHeight: 360,
            borderRadius: 2,
          },
        }}
      >
        <ListSubheader sx={{ lineHeight: 1.3, py: 1.5, bgcolor: 'background.paper' }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            Selecciona idioma
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Traduccion automatica para visitantes extranjeros.
          </Typography>
        </ListSubheader>

        {languages.map((language) => (
          <MenuItem
            key={language.code}
            selected={selectedLanguage === language.code}
            onClick={() => handleLanguageChange(language.code)}
            disabled={!translatorReady && language.code !== 'es'}
          >
            {language.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default LanguageSwitcher;
