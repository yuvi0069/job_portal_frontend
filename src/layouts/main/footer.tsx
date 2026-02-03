import type { BoxProps } from '@mui/material/Box';
import type { ButtonProps } from '@mui/material/Button';
import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import { styled, useTheme } from '@mui/material/styles';
import InputAdornment from '@mui/material/InputAdornment';
import Button, { buttonClasses } from '@mui/material/Button';
// import { usePathname } from 'src/routes/hooks';
import { _socials } from 'src/_mock';
import { CONFIG } from 'src/config-global';
import { varAlpha } from 'src/theme/styles';
import { Logo } from 'src/components/logo';
import { Iconify } from 'src/components/iconify';
import { SvgColor } from 'src/components/svg-color';
import { paths } from 'src/routes/paths';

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
  padding: '5px 12px',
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
          alignItems: 'flex-start',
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

export function Footer({ layoutQuery, sx, ...other }: FooterProps) {
  const theme = useTheme();

  // const pathname = usePathname();

  const renderInfo = (
    <>
      <Logo sx={{ mb: 3 }} />
      <Typography variant="body2" sx={{ maxWidth: 360, color: 'text.secondary', mt: -8 }}>
        At Tresstalent, we understand the unique needs of the beauty and wellness sectors. Our
        platform is designed to connect job seekers with reputable salons, spas, and beauty
        businesses looking to hire skilled professionals.
      </Typography>
    </>
  );

  const renderCommunity = (
    <>
      <Typography variant="h6" sx={{ mt: 8 }}>
        Community
      </Typography>
      <Link variant="body2" color="inherit">
        Documentation
      </Link>
      <Link variant="body2" color="inherit">
        Changelog
      </Link>
      <Link variant="body2" color="inherit">
        Contributing
      </Link>
    </>
  );

  const renderSubscribe = (
    <>
      <div>
        <Typography variant="h6" sx={{ mb: 1, mt: 6 }}>
          Let’s stay in touch
        </Typography>
        <Typography
          variant="caption"
          sx={{ maxWidth: 360, display: 'block', color: 'text.secondary' }}
        >
          Ubscribe to our newsletter to receive latest articles to your inbox weekly.
        </Typography>
      </div>

      <TextField
        fullWidth
        hiddenLabel
        placeholder="Email address"
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Button variant="contained" color="inherit" size="large" sx={{ mr: -1.25 }}>
                Subscribe
              </Button>
            </InputAdornment>
          ),
        }}
        sx={{ maxWidth: 420 }}
      />
    </>
  );

  const ContactUs = (
    <>
      <Typography variant="h6" sx={{ mt: 6 }}>
        Company
      </Typography>

      <Box>
        <Link href={paths.about} variant="caption" color="inherit">
          <Typography sx={{ mb: 1, color: 'text.secondary' }}>About</Typography>
        </Link>
        <Link href={paths.PrivacyPolicy} variant="caption" color="inherit">
          <Typography sx={{ mb: 1, color: 'text.secondary' }}>Privacy Policy</Typography>
        </Link>
        <Link href={paths.TermsofServices} variant="caption" color="inherit">
          <Typography sx={{ mb: 1, color: 'text.secondary' }}>Terms of Services</Typography>
        </Link>
      </Box>
    </>
  );

  const renderApps = (
    <>
      <Typography variant="h6">Apps</Typography>

      <Box gap={2} display="flex" flexWrap="wrap" justifyContent="center">
        <Link href='https://apps.apple.com/in/app/tresstalent/id6741457351'>
          <AppStoreButton
            startIcon={<Iconify width={28} icon="ri:apple-fill" />}
            caption="Download on the"
            title="Apple Store"
          />
        </Link>
        <Link href='https://play.google.com/store/apps/details?id=com.tresstalent.app'>
          <AppStoreButton
            startIcon={<Iconify width={28} icon="logos:google-play-icon" />}
            caption="Download from"
            title="Google Play"
          />
        </Link>
      </Box>
    </>
  );

  return (
    <Box
      component="footer"
      sx={{
        borderTop: `solid 1px ${theme.vars.palette.divider}`,
        ...sx,
      }}
      {...other}
    >
      <Container sx={{ py: 8 }}>
        <Grid container spacing={3} justifyContent={{ md: 'space-between' }}>
          <Grid xs={12} md={5} lg={4}>
            <Stack spacing={{ xs: 3, md: 5 }}>
              <SectionBlock layoutQuery={layoutQuery} sx={{ gap: 3 }}>
                {renderInfo}
              </SectionBlock>
            </Stack>
          </Grid>
          {/* <SectionBlock layoutQuery={layoutQuery} sx={{ gap: 1 }}>
                {renderCommunity}
              </SectionBlock> */}
          <Grid sx={{ mt: 3 }}>
            <SectionBlock layoutQuery={layoutQuery}>{renderApps}</SectionBlock>
          </Grid>

          {/* <Grid >
            <SectionBlock layoutQuery={layoutQuery}>{renderSubscribe}</SectionBlock>
          </Grid> */}
          {/* <Grid sx={{ mt: -3 }} >
            <SectionBlock layoutQuery={layoutQuery}>{renderSocials}</SectionBlock>
          </Grid>  */}

          <Grid sx={{ mt: -3 }}>
            <SectionBlock layoutQuery={layoutQuery}>{ContactUs}</SectionBlock>
          </Grid>
        </Grid>
      </Container>

      <Divider />

      <Container
        sx={{
          py: 3,
          gap: 2.5,
          display: 'flex',
          textAlign: 'center',
          color: 'text.secondary',
          justifyContent: 'space-between',
          flexDirection: { xs: 'column', md: 'row' },
        }}
      >
        <Typography variant="caption"> ©  {new Date().getFullYear()} All rights reserved.</Typography>
        <Box component="span" gap={1.5} display="flex" alignItems="center" justifyContent="center">
          <Link href={paths.support} variant="caption" color="inherit">
            Help center
          </Link>

        </Box>
      </Container>
    </Box>
  );
}
