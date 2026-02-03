import type { BoxProps } from '@mui/material/Box';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import { CONFIG } from 'src/config-global';
import { Image } from 'src/components/image';

export function CareerAboutOurVision({ sx, ...other }: BoxProps) {
  return (
    <Box
      component="section"
      sx={{
        overflow: 'hidden',
        py: { xs: 5, md: 10 },
        textAlign: { xs: 'center', md: 'unset' },
        mt: -4,
        ...sx,
      }}
      {...other}
    >
      <Container>
        <Grid container spacing={{ xs: 5, md: 3 }} justifyContent="space-between">
          <Grid xs={12} md={3} sx={{ mt: -5 }}>
            <Typography variant="h3" sx={{ mt: { md: 5 } }}>
              Find your next career step in the salon industry
            </Typography>

            <Typography sx={{ color: 'text.secondary', mt: 3 }}>
              Whether you’re starting your career or looking to advance it, we offers diverse opportunities across top salons, spas, and beauty centers. Explore jobs suited to your expertise, from entry-level to expert roles, and apply with ease.Discover job matches tailored to your skill set, receive notifications about the latest openings, and keep track of your applications all in one place."Find roles that match your passion and expertise."
            </Typography>
          </Grid>

          <Grid xs={12} md={4} sx={{ display: { xs: 'none', md: 'block' } }}>
            <Image
              alt="about introduce"
              src={`${CONFIG.assetsDir}/assets/images/career/career-3.webp`}
              ratio="3/4"
              sx={{ borderRadius: 2 }}
            />
          </Grid>

          <Grid xs={12} md={3} sx={{ mt: -5 }}>
            <Typography variant="h3" sx={{ mt: { md: 5 } }}>
              Connecting you with top talent in beauty and wellness
            </Typography>

            <Typography sx={{ color: 'text.secondary', mt: 3 }}>
              Finding the right team is essential for the success of any salon. Our platform allows employers to post jobs, review applications, and find skilled professionals who align with their brand values and client service standards.With Tresstalent, salon owners and managers can streamline the hiring process by accessing a curated talent pool dedicated to the beauty industry.
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
