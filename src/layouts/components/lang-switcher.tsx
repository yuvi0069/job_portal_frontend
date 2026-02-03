'use client';
import { useEffect, useState } from 'react';
import Popover from '@mui/material/Popover';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import { TbWorld } from 'react-icons/tb';
import { Tooltip } from '@mui/material';
import { Box } from '@mui/system';

const STORAGE_KEY = 'selectedLanguage';

// Define interface for language details
interface LanguageDescriptor {
  name: string;
  title: string;
}

declare global {
  interface Window {
    googleTranslateElementInit: () => void;
    google: any;
  }
  namespace globalThis {
    var __GOOGLE_TRANSLATION_CONFIG__: {
      languages: LanguageDescriptor[];
      defaultLanguage: string;
    };
  }
}

const LanguageSwitcher = () => {
  const [scrolled, setScrolled] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<string>('en');
  const [languageConfig, setLanguageConfig] = useState<any>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  // Detect scroll for UI styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Load stored language and Google Translate on page load
  useEffect(() => {
    let storedLanguage = localStorage.getItem(STORAGE_KEY) || 'en';

    if (global.__GOOGLE_TRANSLATION_CONFIG__) {
      setLanguageConfig(global.__GOOGLE_TRANSLATION_CONFIG__);
    }

    setCurrentLanguage(storedLanguage);

    // Google Translate Initialization
    const loadGoogleTranslate = () => {
      const existingScript = document.getElementById('google-translate-script');
      if (!existingScript) {
        const script = document.createElement('script');
        script.id = 'google-translate-script';
        script.src = `//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit`;
        script.async = true;
        document.body.appendChild(script);
      }

      window.googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
          { pageLanguage: 'en', autoDisplay: false },
          'google_translate_element'
        );
      };
    };

    loadGoogleTranslate();
  }, []);

  // Handle language switch
  const switchLanguage = (lang: string) => {
    localStorage.setItem(STORAGE_KEY, lang);
    setCurrentLanguage(lang);

    // Update Google Translate
    const select = document.querySelector('.goog-te-combo') as HTMLSelectElement;
    if (select) {
      select.value = lang;
      select.dispatchEvent(new Event('change'));
    }
  };

  if (!languageConfig) return null;

  return (
    <>
      <div id="google_translate_element" style={{ display: 'none' }}></div>
      <Tooltip title="Select Language" arrow>
        <IconButton
          onClick={(event) => setAnchorEl(event.currentTarget)}
          sx={{
            width: 150,
            height: 30,
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            color: scrolled ? 'black' : 'white',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
          }}
        >
          <TbWorld style={{ color: '#ff5722', marginRight: 6 }} size={20} />
          <Box
            component="span"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              // maxWidth: '100px', // adjust based on container
              display: 'inline-block',
            }}
          >
            Select Language
          </Box>
        </IconButton>
      </Tooltip>

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        transformOrigin={{ vertical: 'top', horizontal: 'center' }}
        className="notranslate"
        translate="no"
      >
        <MenuList sx={{ width: 160, minHeight: 72 }}>
          <MenuItem disabled sx={{ fontWeight: 'bold', opacity: 0.7 }}>
            Select Language
          </MenuItem>
          {languageConfig.languages.map((ld: LanguageDescriptor) => (
            <MenuItem
              key={`l_s_${ld.name}`}
              selected={ld.name === currentLanguage}
              onClick={() => {
                switchLanguage(ld.name);
                setAnchorEl(null);
              }}
              sx={{ gap: 2 }}
            >
              {ld.title}
            </MenuItem>
          ))}
        </MenuList>
      </Popover>
    </>
  );
};

export { LanguageSwitcher };
