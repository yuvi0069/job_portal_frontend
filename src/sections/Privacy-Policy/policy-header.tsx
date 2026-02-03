import type { BoxProps } from '@mui/material/Box';

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';

import { CONFIG } from 'src/config-global';
import { varAlpha, bgGradient } from 'src/theme/styles';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function PolicyHeader({ sx, ...other }: BoxProps) {
  const theme = useTheme();

  return (
    <Box
      component="section"
      sx={{
        ...bgGradient({
          color: `to bottom, ${varAlpha(theme.vars.palette.common.blackChannel, 0.8)}, ${varAlpha(theme.vars.palette.common.blackChannel, 0.8)}`,
          imgUrl: `${CONFIG.assetsDir}/assets/background/overlay-2.webp`,
        }),
        px: 2.5,
        display: 'flex',
        alignItems: 'center',
        py: { xs: 5, md: 10 },
        flexDirection: 'column',
        ...sx,
      }}
      {...other}
    >
      <Typography variant="h2" sx={{ textAlign: 'center', color: 'common.white', mb: 2 }}>
        <Box component="span" sx={{ color: 'primary.main' }}>
          {`Privacy `}
        </Box>
        Policy
      </Typography>
      <Typography variant="subtitle1" sx={{ textAlign: 'center', color: 'grey.400', mb: 5 }}>
        Last Updated: February 27, 2025
      </Typography>
    </Box>
  );
}
