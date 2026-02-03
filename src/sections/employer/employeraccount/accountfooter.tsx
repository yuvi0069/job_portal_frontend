'use client';
import type { BoxProps } from '@mui/material/Box';
import type { ButtonProps } from '@mui/material/Button';
import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { styled, useTheme } from '@mui/material/styles';
import Button, { buttonClasses } from '@mui/material/Button';
import { _socials } from 'src/_mock';
import { varAlpha } from 'src/theme/styles';
import { Logo } from 'src/components/logo';

type AppStoreButtonProps = ButtonProps & {
    title: string;
    caption: string;
};

const AppStoreButton = styled((props: AppStoreButtonProps) => (
    <Button {...props}>
        <div>
            <Box component="span" sx={{ opacity: 0.72, display: 'block', typography: 'caption' }}>
                {props.caption}
            </Box>
            <Box component="span" sx={{ mt: -0.5, typography: 'h6' }}>
                {props.title}
            </Box>
        </div>
    </Button>
))(({ theme }) => ({
    flexShrink: 0,
    color: theme.vars.palette.common.white,
    border: `solid 1px ${varAlpha(theme.vars.palette.common.blackChannel, 0.24)}`,
    background: `linear-gradient(180deg, ${theme.vars.palette.grey[900]}, ${theme.vars.palette.common.black})`,
    [`& .${buttonClasses.startIcon}`]: {
        marginLeft: 0,
    },
}));

type BlockProps = {
    sx?: SxProps<Theme>;
    layoutQuery: Breakpoint;
    children: React.ReactNode;
};

function SectionBlock({ children, layoutQuery, sx }: BlockProps) {
    const theme = useTheme();

    return (
        <Box
            sx={{
                gap: 2,
                display: 'flex',
                textAlign: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                [theme.breakpoints.up(layoutQuery)]: {
                    textAlign: 'left',
                    alignItems: 'flex-end',
                },
                ...sx,
            }}
        >
            {children}
        </Box>
    );
}
export type FooterProps = BoxProps & {
    layoutQuery: Breakpoint;
};

export function AccountFooter({ layoutQuery, sx, ...other }: FooterProps) {
    const theme = useTheme();

    // const pathname = usePathname();



    return (
        <Box
            component="footer"
            sx={{
                borderTop: `solid 1px ${theme.vars.palette.divider}`,
                ...sx,
            }}
            {...other}
        >

            <Container
                sx={{
                    display: 'flex',
                    textAlign: 'center',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'row',
                    paddingBlock: '20px',
                    maxWidth: '100% !important',
                    px: 0
                }}
            >
                <Box>
                    <Typography variant="caption">© {new Date().getFullYear()} All rights reserved to Tresstalent.</Typography>
                </Box>
            </Container>
        </Box>
    );
}
