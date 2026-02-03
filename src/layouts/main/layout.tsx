'use client';

import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import { useTheme } from '@mui/material/styles';
import { usePathname } from 'src/routes/hooks';
import { Avatar, Popover, Typography, Divider, IconButton, useMediaQuery } from '@mui/material';
import React, { useState, useEffect } from 'react';
import { deepOrange } from '@mui/material/colors';
import MenuItem from '@mui/material/MenuItem';
import { useBoolean } from 'src/hooks/use-boolean';
import { RouterLink } from 'src/routes/components';

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

import { Logo } from 'src/components/logo';
import { Main } from './main';
import { Footer } from './footer';
import { NavMobile } from './nav/mobile';
import { NavDesktop } from './nav/desktop';
import { navData as originalNavData } from '../config-nav-main'; // Assuming navData is imported here
import { MenuButton } from '../components/menu-button';
import { LayoutSection } from '../core/layout-section';
import { HeaderSection } from '../core/header-section';
import { Button } from '@mui/material';
import { paths } from 'src/routes/paths';
import Link from 'next/link';
import { LanguagePopover } from '../components/language-popover';
import { langs } from '../config-langs';
import { LanguageSwitcher } from '../components/lang-switcher';
import { Tooltip } from '@mui/material';
export type MainLayoutProps = {
  sx?: SxProps<Theme>;
  children: React.ReactNode;
  header?: {
    sx?: SxProps<Theme>;
  };
};

export function MainLayout({ sx, children, header }: MainLayoutProps) {
  const theme = useTheme();
  const pathname = usePathname();
  const openMobileNav = useBoolean();
  const homePage = pathname === '/';
  const [anchorEl, setAnchorEl] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [dilogopen, setDilogOpen] = useState(false);
  const [initials, setInitials] = useState<string>('');
  const loginType = localStorage.getItem('LoginType');
  const token = localStorage.getItem('Token');
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  useEffect(() => {
    setIsLoggedIn(!!token);

    const firstName = localStorage.getItem('Full Name') || '';
    const firstInitial = firstName.charAt(0).toUpperCase();

    setInitials(firstInitial);
  }, []);

  const handleOpen = (e: any) => {
    setAnchorEl(e.currentTarget);
    console.log(e.currentTaregt);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'user-popover' : undefined;

  const layoutQuery: Breakpoint = 'md';

  const handleDilogOpen = () => {
    setDilogOpen(true);
  };

  const handleDilogClose = () => {
    setDilogOpen(false);
  };

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
  };

  const navData = originalNavData.map((item) => {
    if (item.title === 'Post Job') {
      return {
        ...item,
        path: isLoggedIn ? paths.postaJobs : paths.signIn('Employer'),
      };
    }
    return item;
  });

  return (
    <LayoutSection
      headerSection={
        <Box
          sx={{
            width: '100%',
            // overflowX: 'auto',
            whiteSpace: 'nowrap',
            [theme.breakpoints.down('sm')]: {
              whiteSpace: 'normal',
              overflowX: 'visible',
            },
          }}
        >
          <HeaderSection
            layoutQuery={layoutQuery}
            sx={header?.sx}
            slots={{
              topArea: (
                <Alert severity="info" sx={{ display: 'none', borderRadius: 0 }}>
                  This is an info Alert.
                </Alert>
              ),
              leftArea: (
                <>
                  <MenuButton
                    onClick={openMobileNav.onTrue}
                    sx={{
                      mr: 1,
                      ml: -1,
                      [theme.breakpoints.up(layoutQuery)]: { display: 'none' },
                    }}
                  />
                  <NavMobile
                    data={navData}
                    open={openMobileNav.value}
                    onClose={openMobileNav.onFalse}
                  />
                  <Logo sx={{ width: '30%' }} />
                </>
              ),
              centerArea: (
                <NavDesktop
                  data={navData}
                  sx={{
                    display: 'none',
                    [theme.breakpoints.up(layoutQuery)]: {
                      display: 'flex',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    },
                  }}
                />
              ),
              rightArea: (
                <Box
                  display="flex"
                  alignItems="center"
                  flexWrap="wrap"
                  justifyContent={isMobile ? 'center' : 'flex-end'}
                  sx={{
                    marginLeft:'100px',
                    minWidth: 0, // allow ellipsis
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {!token && !isMobile && (
                    <>
                      <Link href={paths.signIn('JobSeeker')}>
                        <Tooltip title={'Log In'} arrow>
                          <Button
                            variant="contained"
                            fullWidth={isMobile}
                            sx={{
                              background: '#FA541C',
                              mx: isMobile ? 0 : 1,
                              mb: isMobile ? 1 : 0,
                              maxWidth: '80px',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}

                          // sx={{ background: '#FA541C', mx: 1 }}
                          >
                            {' '}
                            Log In
                          </Button>
                        </Tooltip>
                      </Link>

                      <Link href="/signUp">
                        <Tooltip title={'Register'} arrow>
                          <Button
                            variant="contained"
                            fullWidth={isMobile}
                            sx={{
                              background: '#FA541C',
                              mx: isMobile ? 0 : 1,
                              mb: isMobile ? 1 : 0,
                              maxWidth: '80px',
                              overflow: 'hidden',
                              textAlign: 'start',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          // sx={{ background: '#FA541C', mx: 1 }}
                          >
                            {' '}
                            Register
                          </Button>
                        </Tooltip>
                      </Link>
                    </>
                  )}
                  {isLoggedIn && (
                    <Box>
                      <IconButton onClick={handleOpen}>
                        <Avatar
                          sx={{
                            bgcolor: deepOrange[500],
                            height: '35px',
                            width: '35px',
                            fontSize: '16px',
                          }}
                        >
                          {initials}
                        </Avatar>
                      </IconButton>
                      <Popover
                        id={id}
                        open={open}
                        anchorEl={anchorEl}
                        onClose={handleClose}
                        anchorOrigin={{
                          vertical: 'bottom',
                          horizontal: 'center',
                        }}
                        transformOrigin={{
                          vertical: 'top',
                          horizontal: 'center',
                        }}
                      >
                        <Box sx={{ p: 2, pb: 1.5 }}>
                          <MenuItem
                            component={RouterLink}
                            href={
                              localStorage.getItem('LoginType') === 'Employer'
                                ? paths.employersDashboard
                                : paths.dashboard
                            }
                            sx={{ fontWeight: 'fontWeightBold', color: 'text.secondary' }}
                          >
                            <img src="/assets/images/jobseekersidebarlogos/dashboard.svg" />
                            <Typography sx={{ paddingLeft: '10px' }}>Dashboard</Typography>
                          </MenuItem>
                          <Divider sx={{ borderStyle: 'dashed' }} />
                          <MenuItem
                            component={RouterLink}
                            href={
                              loginType === 'Employer'
                                ? paths.employersProfile
                                : paths.profileSetting
                            }
                            sx={{ fontWeight: 'fontWeightBold', color: 'text.secondary' }}
                          >
                            <img src="/assets/images/jobseekersidebarlogos/profiles.svg" />
                            <Typography sx={{ paddingLeft: '10px' }}> My Profile</Typography>
                          </MenuItem>
                          <Divider sx={{ borderStyle: 'dashed' }} />
                          <MenuItem
                            sx={{
                              fontWeight: 'fontWeightBold',
                              color: 'text.secondary',
                              paddingRight: '2px',
                            }}
                            onClick={handleDilogOpen}
                          >
                            <img src="/assets/images/dashboardicon/logouticon.svg" />
                            <Typography sx={{ paddingLeft: '10px' }}>Logout</Typography>
                          </MenuItem>
                        </Box>
                      </Popover>

                      <Dialog
                        open={dilogopen}
                        onClose={handleDilogClose}
                        aria-labelledby="alert-dialog-title"
                        aria-describedby="alert-dialog-description"
                        PaperProps={{
                          style: { width: '500px' },
                        }}
                      >
                        <DialogTitle
                          id="alert-dialog-title"
                          sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}
                        >
                          Confirm Logout
                          <IconButton
                            aria-label="close"
                            onClick={handleDilogClose}
                            sx={{
                              position: 'absolute',
                              right: 25,
                              top: 18,
                              backgroundColor: 'transparent',
                              border: 'none',
                              cursor: 'pointer',
                              fontSize: '16px',
                              fontWeight: 'bold',
                            }}
                          >
                            X
                          </IconButton>
                        </DialogTitle>
                        <DialogContent>
                          <DialogContentText id="alert-dialog-description">
                            Are you sure you want to <strong>logout</strong>?
                          </DialogContentText>
                        </DialogContent>
                        <DialogActions>
                          <Button onClick={handleDilogClose}>Cancel</Button>
                          <Link href={paths.signIn('JobSeeker')}>
                            <Button
                              style={{ color: '#FA541C' }}
                              autoFocus
                              onClick={() => {
                                localStorage.clear();
                              }}
                            >
                              Logout
                            </Button>
                          </Link>
                        </DialogActions>
                      </Dialog>
                    </Box>
                  )}
                  {!isMobile && <LanguageSwitcher />}
                </Box>
              ),
            }}
          />
        </Box>
      }
      footerSection={<Footer layoutQuery={layoutQuery} />}
      sx={sx}
    >
      <Main>{children}</Main>
    </LayoutSection>
  );
}
