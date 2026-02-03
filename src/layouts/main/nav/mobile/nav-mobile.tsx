import { useEffect } from 'react';

import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths';
import { usePathname } from 'src/routes/hooks';

import { Logo } from 'src/components/logo';
import { NavUl } from 'src/components/nav-section';
import { Scrollbar } from 'src/components/scrollbar';

import { NavList } from './nav-mobile-list';

import type { NavMainProps } from '../types';
import { LanguageSwitcher } from 'src/layouts/components/lang-switcher';
import Link from 'next/link';

// ----------------------------------------------------------------------

export type NavMobileProps = NavMainProps & {
  open: boolean;
  onClose: () => void;
  slots?: {
    topArea?: React.ReactNode;
    bottomArea?: React.ReactNode;
  };
};

export function NavMobile({ data, open, onClose, slots, sx }: NavMobileProps) {
  const pathname = usePathname();
  const token = typeof window !== 'undefined' ? localStorage.getItem('Token') : null;

  useEffect(() => {
    if (open) {
      onClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          display: 'flex',
          flexDirection: 'column',
          width: 'var(--layout-nav-mobile-width)',
          ...sx,
        },
      }}
    >
      {slots?.topArea ?? (
        <Box display="flex" sx={{ pt: 3, pb: 2, pl: 2.5 }}>
          <Logo />
        </Box>
      )}

      <Scrollbar fillContent>
        <Box component="nav" display="flex" flexDirection="column" flex="1 1 auto" sx={{ pb: 3 }}>
          <NavUl>
            {data.map((list) => (
              <NavList key={list.title} data={list} />
            ))}
          </NavUl>
        </Box>
      </Scrollbar>

      {/* Login, Register, and Language Switcher */}
      <Box display="flex" flexDirection="column" alignItems="center" sx={{ py: 2 }}>
        {/* Language Switcher */}
        <Box sx={{ mb: 2 }}>
          <LanguageSwitcher />
        </Box>

        {/* Login and Register Buttons */}
        {!token && (
          <Box display="flex" flexDirection="column" gap={1} width="100%" px={2}>
            <Link href={paths.signIn('JobSeeker')}>
              <Button variant="contained" fullWidth> Log In</Button>
            </Link>

            <Link href="/signUp">
              <Button variant="contained" fullWidth sx={{ background: '#FA541C' }}>
                Register
              </Button>
            </Link>
          </Box>
        )}
      </Box>
    </Drawer>
  );
}
