import type { BoxProps } from '@mui/material/Box';
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { Logo } from 'src/components/logo';

export function HomeFooter({ sx, ...other }: BoxProps) {
  return (
    <Box component="footer" sx={{  ...sx }} {...other}>
      <Container
        sx={{
          display: 'flex',
          py: 10,
          alignItems: 'center',
          flexDirection: 'column',
          maxWidth: '100% !important',
          px: 2
        }}
      > 
        <Logo isSingle sx={{ mb: 1 ,ml:5 , mt:5}} />
        <Box component="span" sx={{ color: 'text.secondary', typography: 'caption' , mt:-15 }}>
          © {new Date().getFullYear()} All rights reserved.
        </Box>
       </Container>
     </Box>

    
  );
}
