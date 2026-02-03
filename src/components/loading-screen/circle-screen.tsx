'use client';

import type { BoxProps } from '@mui/material/Box';
import Box from '@mui/material/Box';
import Portal from '@mui/material/Portal';
import CircularProgress from '@mui/material/CircularProgress';

// ----------------------------------------------------------------------

type Props = BoxProps & {
  portal?: boolean;
};

export function CircleLoadingScreen({ portal, sx, ...other }: Props) {
  const content = (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.3)', 
        // backdropFilter: 'blur(5px)', // Blur effect
        zIndex: 1300, 
        ...sx,
      }}
      {...other}
    >
      <CircularProgress
        size={60}
        thickness={4}
        sx={{
          color: '#F15625',
          animation: 'spin 1s linear infinite',
        }}
      />
    </Box>
  );

  if (portal) {
    return <Portal>{content}</Portal>;
  }

  return content;
}
