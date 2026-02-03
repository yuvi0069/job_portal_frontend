'use client';
import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';
import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';
import { usePathname } from 'src/routes/hooks';
import { useBoolean } from 'src/hooks/use-boolean';
import { Logo } from 'src/components/logo';
import { Main } from 'src/layouts/main/main';
import { NavMobile } from 'src/layouts/main/nav/mobile';
import { navData } from 'src/layouts/config-nav-main';
import { MenuButton } from 'src/layouts/components/menu-button';
import { LayoutSection } from 'src/layouts/core/layout-section';
import { HeaderSection } from 'src/layouts/core/header-section';
import { Avatar, IconButton, Button, Menu, MenuItem, Typography, Divider } from '@mui/material';
import { Icon } from '@iconify/react';
import React, { useState, useEffect } from 'react';
import { MdLogout } from 'react-icons/md';
import { useRouter } from 'src/routes/hooks/use-router';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Link from 'next/link';
import { paths } from 'src/routes/paths';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { Badge } from '@mui/material';

export type MainLayoutProps = {
  sx?: SxProps<Theme>;
  children: React.ReactNode;
  header?: {
    sx?: SxProps<Theme>;
  };
};

export default function Dashboardnavbar({ sx, children, header }: MainLayoutProps) {
  const theme = useTheme();

  const pathname = usePathname();
  const token = localStorage.getItem('Token');
  // const openMobileNav = useBoolean();
  // const homePage = pathname === '/';
  // const layoutQuery: Breakpoint = 'md';

  const router = useRouter();

  const employerRoutes = [
    '/employersDashboard',
    '/employersProfile',
    '/postaJobs',
    '/myJob',
    '/savedCandidate',
    '/settings',
  ];
  const jobseekerRoutes = [
    '/dashboard',
    '/profileSetting',
    '/appliedJobs',
    '/favoriteJobs',
    '/jobsAlerts',
    '/jobseekerSetting',
  ];

  // const isEmployerRoute = employerRoutes.includes(pathname);
  // const isJobseekerRoute = jobseekerRoutes.includes(pathname);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [dilogopen, setDilogOpen] = useState(false);
  const open = Boolean(anchorEl);
  const [notification, setNotification] = useState([]);
  const [unreadNotification, setUnreadNotification] = useState();
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const [initials, setInitials] = useState<string>('');
  const UseType = localStorage.getItem('LoginType') || '';
  console.log(UseType);

  useEffect(() => {
    const fullName = localStorage.getItem('Full Name') || '';
    const firstInitial = fullName.charAt(0).toUpperCase();

    setInitials(firstInitial);
  }, []);

  useEffect(() => {
    if (UseType === 'Admin' || UseType === 'Super Admin') {
      return;
    }
    if (UseType === 'JobSeeker') {
      GetJobSeekerNotification();
    } else {
      GetEmployerNotification();
    }
  }, []);

  const GetEmployerNotification = async () => {
    try {
      const response = await axios.get(api_route.GetCompanyNotification, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        },
      });
      console.log(response.data.data);
      setNotification(response.data.data);
      setUnreadNotification(response.data.unreadnotifications);
    } catch (error) {
      console.error('API error:', error.response ? error.response.data : error.message);
    }
  };

  const GetJobSeekerNotification = async () => {
    try {
      const response = await axios.get(api_route.GetUserNotification, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        },
      });
      console.log(response.data.data);
      setNotification(response.data.data);
      setUnreadNotification(response.data.unreadnotifications);
    } catch (error) {
      console.error('API error:', error.response ? error.response.data : error.message);
    }
  };
  const handleDilogOpen = () => {
    setDilogOpen(true);
  };

  const handleReadUserNotification = async (notification: string) => {
    const notificationId = {
      notification_uuid: notification,
    };
    try {
      const response = await axios.put(api_route.ReadUserNotification, notificationId, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        },
      });
      GetJobSeekerNotification();
    } catch (error) {
      console.error('API error:', error.response ? error.response.data : error.message);
    }
  };

  const handleReadCompanyNotification = async (notification: string) => {
    const notificationId = {
      notification_uuid: notification,
    };
    try {
      const response = await axios.put(api_route.ReadCompanyNotification, notificationId, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        },
      });
      GetEmployerNotification();
    } catch (error) {
      console.error('API error:', error.response ? error.response.data : error.message);
    }
  };

  const handleDilogClose = () => {
    setDilogOpen(false);
  };

  return (
    <LayoutSection>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          px: 2.5,
          py: 2,
          borderBottom: `1px solid ${theme.palette.divider}`,
          position: 'sticky',
          top: 0,
          zIndex: theme.zIndex.appBar,
          backgroundColor: theme.palette.background.paper,
          boxShadow: theme.shadows[1],
        }}
      >
        <Box>
          <Logo
            sx={{
              flexShrink: 0,
            }}
          />
        </Box>
        <Box display="flex" alignItems="center" sx={{}}>
          {UseType !== 'Admin' && UseType !== 'Super Admin' && (
            <IconButton onClick={handleClick}>
              <Badge
                badgeContent={unreadNotification}
                color="error"
                invisible={unreadNotification === 0}
              >
                <Avatar sx={{ bgcolor: 'transparent', color: '#ff5722', width: 30, height: 30 }}>
                  <Icon icon="mdi:bell-outline" style={{ width: 30, height: 30 }} />
                </Avatar>
              </Badge>
            </IconButton>
          )}
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            PaperProps={{
              sx: {
                minWidth: 400,
                height: 350,
                borderRadius: 2,
                boxShadow: 3,
                padding: 1,
              },
            }}
          >
            <MenuItem disableRipple sx={{ justifyContent: 'space-between', cursor: 'default' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                Notifications
              </Typography>
              <IconButton size="small" onClick={handleClose}>
                <Icon icon="mdi:close" />
              </IconButton>
            </MenuItem>

            <Divider />

            {notification?.length > 0 ? (
              <Box sx={{ maxHeight: 300, overflowY: 'auto' }}>
                {notification.map((x: any) => (
                  <MenuItem
                    key={x?.notification_uuid}
                    onClick={handleClose}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                    }}
                  >
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                      <Box
                        sx={{ display: 'flex', flexDirection: 'row', gap: 0.5 }}
                        onClick={() => {
                          if (UseType === 'JobSeeker') {
                            handleReadUserNotification(x?.notification_uuid);
                          } else {
                            handleReadCompanyNotification(x?.notification_uuid);
                          }
                        }}
                      >
                        {!x?.isread &&
                          <Typography
                            variant="subtitle1"
                            sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1 }}
                          >
                            <span style={{ color: 'red', fontSize: '14px' }}>●</span>
                          </Typography>
                        }
                        <Typography variant="body2" sx={{ marginLeft: 1 }}>
                          {x?.notification_message?.match(/.{1,50}/g)?.map((chunk: string) => (
                            <React.Fragment>
                              {chunk}
                              <br />
                            </React.Fragment>
                          ))}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ marginLeft: 1 }}>
                        {new Date(x?.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: '2-digit',
                        })}
                      </Typography>
                    </Box>

                    <Link
                      href={paths.job(x.job_id)}
                      style={{ marginLeft: '50px', fontSize: 14, fontWeight: 400, color: '#f15625', whiteSpace: 'nowrap' }}
                      onClick={() => {
                        if (UseType === 'JobSeeker') {
                          handleReadUserNotification(x?.notification_uuid);
                        } else {
                          handleReadCompanyNotification(x?.notification_uuid);
                        }
                      }}
                    >
                      View
                    </Link>
                  </MenuItem>
                ))}
              </Box>
            ) : (
              <MenuItem
                disabled
                sx={{
                  display: 'flex',
                  textAlign: 'center',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 5,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    display: 'flex',
                    textAlign: 'center',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  No notifications
                </Typography>
              </MenuItem>
            )}
          </Menu>

          <Link
            href={
              UseType === 'Admin' || UseType === 'Super Admin'
                ? paths.adminProfile
                : UseType === 'Employer'
                  ? paths.employersProfile
                  : paths.profileSetting
            }
          >
            <IconButton >
              <Avatar sx={{ bgcolor: '#ff5722', height: '30px', width: '30px', fontSize: '16px' }}>
                {initials}
              </Avatar>
            </IconButton>
          </Link>
          <IconButton >
            <MdLogout size={30} color="#F15625" onClick={handleDilogOpen}></MdLogout>
          </IconButton>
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
              sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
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
              <Button
                style={{ color: '#FA541C' }}
                autoFocus
                onClick={() => {
                  localStorage.clear();
                  if (UseType === 'Admin' || UseType === 'Super Admin') {
                    router.push(paths.adminLogin);
                  } else {
                    router.push(paths.signIn('Employer'));
                  }
                }}
              >
                Logout
              </Button>
            </DialogActions>
          </Dialog>
        </Box>
      </Box>
      <Main>{children}</Main>
    </LayoutSection>
  );
}
