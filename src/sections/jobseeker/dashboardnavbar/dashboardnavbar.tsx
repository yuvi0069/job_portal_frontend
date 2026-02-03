'use client';
import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import { useTheme } from '@mui/material/styles';
import { usePathname } from 'src/routes/hooks';
import { Logo } from 'src/components/logo';
import { Main } from 'src/layouts/main/main';
import { NavMobile } from 'src/layouts/main/nav/mobile';
import { navData } from 'src/layouts/config-nav-main';
import { MenuButton } from 'src/layouts/components/menu-button';
import { LayoutSection } from 'src/layouts/core/layout-section';
import { HeaderSection } from 'src/layouts/core/header-section';
import { Avatar, IconButton } from '@mui/material';

import { Popover, Divider, Typography } from '@mui/material';
import React, { useState } from 'react';
import { deepOrange } from '@mui/material/colors';
import MenuItem from '@mui/material/MenuItem';
import { useBoolean } from 'src/hooks/use-boolean';
import { RouterLink } from 'src/routes/components';
import { Button } from '@mui/material';
import { paths } from 'src/routes/paths'
import Link from 'next/link';


import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';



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

    const openMobileNav = useBoolean();
    const loginType = localStorage.getItem('LoginType')
    const layoutQuery: Breakpoint = 'md';

    const [anchorEl, setAnchorEl] = useState(null);

    const handleOpen = (e: any) => {
        setAnchorEl(e.currentTarget);
        console.log(e.currentTaregt)
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const open = Boolean(anchorEl);
    const id = open ? 'user-popover' : undefined;

    const [dilogopen, setDilogOpen] = useState(false);

    const handleDilogOpen = () => {
        setDilogOpen(true);
    };

    const handleDilogClose = () => {
        setDilogOpen(false);
    };

    return (
        <LayoutSection
            headerSection={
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
                                <Logo sx={{ mt: 5, ml: -19 }} />
                            </>
                        ),
                        rightArea: (
                            <Box gap={{ [layoutQuery]: 1 }} display="flex" alignItems="center" sx={{
                                justifyContent: "flex-end",
                                width: '100%',
                                px: -20
                            }}>

                                <IconButton onClick={handleOpen} sx={{ mx: -20 }}>
                                    <Avatar sx={{ bgcolor: deepOrange[500] }}>R</Avatar>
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
                                            href={paths.dashboard}
                                            sx={{ fontWeight: 'fontWeightBold', color: 'text.secondary' }}
                                        >
                                            <img src="/assets/images/jobseekersidebarlogos/dashboard.svg" />
                                            <Typography sx={{ paddingLeft: '10px' }}>Dashboard</Typography>
                                        </MenuItem>
                                        <Divider sx={{ borderStyle: 'dashed' }} />
                                        <MenuItem
                                            component={RouterLink}
                                            href={loginType === 'Employer' ? paths.employersProfile : paths.profileSetting}
                                            sx={{ fontWeight: 'fontWeightBold', color: 'text.secondary' }}
                                        >
                                            <img src="/assets/images/jobseekersidebarlogos/profiles.svg" />
                                            <Typography sx={{ paddingLeft: '10px' }}> My Profile</Typography>
                                        </MenuItem>
                                        <Divider sx={{ borderStyle: 'dashed' }} />
                                        <MenuItem sx={{ fontWeight: 'fontWeightBold', color: 'text.secondary', paddingRight: '2px' }}
                                            onClick={handleDilogOpen}>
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
                                    <DialogTitle id="alert-dialog-title" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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
                                        <Link href={paths.signIn('Employer')}><Button style={{ color: '#FA541C' }} autoFocus>
                                            Logout
                                        </Button></Link>
                                    </DialogActions>
                                </Dialog>
                            </Box>


                        ),
                    }}
                />
            }
            sx={sx}
        >
            <Main>{children}</Main>
        </LayoutSection>
    );
}