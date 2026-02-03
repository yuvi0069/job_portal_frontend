'use client';
import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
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
import { Avatar, IconButton } from '@mui/material';



export type MainLayoutProps = {
    sx?: SxProps<Theme>;
    children: React.ReactNode;
    header?: {
        sx?: SxProps<Theme>;
    };
};

export default function AccountNavbar({ sx, children, header }: MainLayoutProps) {
    const theme = useTheme();

    const pathname = usePathname();

    const openMobileNav = useBoolean();

    const homePage = pathname === '/';

    const layoutQuery: Breakpoint = 'md';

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
                                <Logo />

                            </>
                        )
                    }}
                />
            }
            sx={sx}
        >
            <Main>{children}</Main>
        </LayoutSection>
    );
}
