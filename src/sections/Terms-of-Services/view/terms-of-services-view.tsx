'use client';

import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import { useBoolean } from 'src/hooks/use-boolean';

import { _faqsSupport } from 'src/_mock';
import { CONFIG } from 'src/config-global';

import { Iconify } from 'src/components/iconify';

import { SupportHero } from '../terms-of-services-header';
import { Terms } from '../terms';

// ----------------------------------------------------------------------

const iconPath = (name: string) => `${CONFIG.assetsDir}/assets/icons/support/${name}`;

// ----------------------------------------------------------------------

export function TermsofServicesView() {
  const [topic, setTopic] = useState('Payment');

  const openNavMobile = useBoolean();

  const handleChangeTopic = useCallback((event: React.SyntheticEvent, newValue: string) => {
    setTopic(newValue);
  }, []);

  useEffect(() => {
    if (openNavMobile.value) {
      openNavMobile.onFalse();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic]);

  return (
    <>
      <SupportHero />

      <Container component="section" sx={{ pb: { xs: 10, md: 15 } }}>
        <Typography variant="h3" sx={{ mt: 6, fontWeight: 'bold' }}>
          TERMS OF USE
        </Typography>
        <Typography variant="h4" sx={{ mt: 2, fontWeight: 'bold' }}>
          APPLICATION OF TERMS
        </Typography>
        <Terms />
      </Container>
    </>
  );
}
