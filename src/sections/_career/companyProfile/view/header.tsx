import React from 'react'
import { useTheme } from '@mui/material/styles';
import { Box, Container, Stack, Typography, Card, Button } from '@mui/material';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { Iconify } from 'src/components/iconify';
import { CONFIG } from 'src/config-global';
import { bgGradient, varAlpha } from 'src/theme/styles';
import type { BoxProps } from '@mui/material/Box';
import Link from 'next/link';

type Props = BoxProps & {
    profile: any;
}
const Header = ({ sx, profile, ...other }: Props) => {

    const theme = useTheme();
    return (
        <>
            <Box
                component="section"
                sx={{
                    position: 'relative',
                    pt: 5,
                    pb: 5,
                    ...sx,
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundImage: `url(${profile?.company_banner})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        zIndex: -1,
                        filter: 'contrast(50%)',
                    },
                    '&::after': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        zIndex: -1,
                    },
                }}
                {...other}
            >
                <Container>
                    <Stack
                        spacing={5}
                        direction={{ xs: 'column', md: 'row' }}
                        alignItems="center"
                    >
                        <Box display="flex" alignItems="center" sx={{ color: 'white', gap: 3 }}>
                            {profile?.company_logo &&
                            <img
                                src={profile?.company_logo}
                                alt="company logo"
                                style={{ width: '150px', height: '150px', borderRadius: "20px" }}
                            />}

                            <Box
                                sx={{
                                    typography: 'body2',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    color: "white",
                                    fontWeight: "600",
                                    gap: 1,
                                }}
                            >
                                <Box display="flex" alignItems="center" sx={{ fontSize: '22px', color: '#F15625' }} gap={1}>
                                    {profile?.company_name}
                                </Box>
                                <Box display="flex" alignItems="center" sx={{ fontSize: '16px' }} gap={1}>
                                    {profile?.company_industry}
                                </Box>
                                <Box display="flex" alignItems="center" gap={1}>
                                    {profile?.company_website &&
                                        <a
                                            href={profile?.company_website}
                                            target="_blank"
                                            style={{ textDecoration: 'underline', color: 'inherit' }}
                                        >
                                            {profile?.company_website}
                                        </a>
                                    }
                                </Box>
                            </Box>
                        </Box>
                    </Stack>
                </Container>
            </Box >
        </>
    )
}

export default Header
