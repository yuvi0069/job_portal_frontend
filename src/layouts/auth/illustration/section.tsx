import type { BoxProps } from '@mui/material/Box';
import type { Breakpoint } from '@mui/material/styles';

import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';

import { CONFIG } from 'src/config-global';

type SectionProps = BoxProps & {
  layoutQuery: Breakpoint;
};

export function Section({ sx, layoutQuery }: SectionProps) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: 'none',
        flex: '1 1 auto',
        [theme.breakpoints.up(layoutQuery)]: {
          display: 'block',
        },
        ...sx,
      }}
    >
      <Box
        component="img"
        alt="Log In"
        src={`${CONFIG.assetsDir}/assets/illustrations/illustration-sign-in.svg`}
        sx={{ width: 1 }}
      />
    </Box>
  );
}
