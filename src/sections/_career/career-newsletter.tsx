import type { BoxProps } from '@mui/material/Box';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { paths } from 'src/routes/paths'
import Link from 'next/link';
import { CONFIG } from 'src/config-global';
import { varAlpha } from 'src/theme/styles';
import { useEffect, useState } from 'react';

export function CareerNewsletter({ sx, ...other }: BoxProps) {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const LoginType = localStorage.getItem('LoginType');
    if (LoginType === 'Employer' || LoginType === 'JobSeeker') {
      setIsLoggedIn(true);
    }
  }, []);

  return (
    <Box
      component="section"
      sx={{
        py: 15,
        background: (theme) =>
          `radial-gradient(50% 160% at 50% 50%, ${varAlpha(theme.vars.palette.common.blackChannel, 0.4)} 0%, ${theme.vars.palette.common.black} 100%), url(${CONFIG.assetsDir}/assets/images/career/newsletter.webp)`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center center',
        mt: -5,
        ...sx,
      }}
      {...other}
    >
      <Container>
        <Stack spacing={3} alignItems="center" sx={{ color: 'common.white', textAlign: 'center' }}>
          <Typography variant="h2">Get the right job for you</Typography>

          <Typography>
            Register to get updated on latest and relevant career opportunities
          </Typography>

          {!isLoggedIn && (
            <Link href={paths.signUp}>
              <Button
                variant="contained"
                sx={{
                  background: '#FA541C',
                  mx: 1,
                  height: 45,
                }}
              >  Register
              </Button>
            </Link>
          )}
        </Stack>
      </Container>
    </Box>
  );
}
