import type { IJobProps } from 'src/types/job';
import type { BoxProps } from '@mui/material/Box';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { paths } from 'src/routes/paths';
import { CONFIG } from 'src/config-global';
import { varAlpha, bgGradient } from 'src/theme/styles';
import { Iconify } from 'src/components/iconify';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { useRouter } from "src/routes/hooks/use-router";
import { Alert, IconButton, Snackbar } from '@mui/material';
import axios from 'axios';
import { api_route } from 'src/api/api';

type Props = BoxProps & {
  data: any;
};

export function CareerJobDetailsHero({
  sx,
  data,
  ...other
}: Props) {
  const theme = useTheme();
  const profileCompletion = Number(localStorage.getItem('Profile Completion')) || 0;
  const router = useRouter();
  const token = localStorage.getItem('Token');
  const [isDialogOpen, setIsDialogOpen] = useState(false);


  const handleApplyNow = () => {
    setIsDialogOpen(true);
  };


  const handleConfirmApply = async () => {

    try {
      const formdata = {
        'job_id': data?.id,
        'client_user_uuid': data?.user_uuid

      }
      const response = await axios.post(api_route.ApplyJob, formdata, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        },
      });
      console.log(response.data.status);

      if (response.data.status == true) {
        setSnackbar({
          open: true,
          message: response.data.message,
          severity: 'success',
        });
        setTimeout(() => {
          router.push('/appliedJobs')
        }, 3000);

      } else {
        setSnackbar({
          open: true,
          message: response.data.message,
          severity: 'error',
        });
      }

    } catch (error) {
      console.error('Error logging in:', error);
      setSnackbar({
        open: true,
        message: error.message,
        severity: 'error',
      });
    }

    setIsDialogOpen(false);
  };

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'info' | 'warning',
  });

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  function formatDate(expirationDate: any) {
    const date = new Date(expirationDate);

    const day = String(date.getDate()).padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    const year = date.getFullYear();

    return `${day} ${month} ${year}`;
  }
  const formattedDate = formatDate(data?.expirationDate);

  return (
    <Box
      component="section"
      sx={{
        ...bgGradient({
          color: `to bottom, ${varAlpha(theme.vars.palette.common.blackChannel, 0.8)}, ${varAlpha(theme.vars.palette.common.blackChannel, 0.8)}`,
          imgUrl: `${CONFIG.assetsDir}/assets/background/overlay-2.webp`,
        }),
        pt: 5,
        pb: 10,
        ...sx,
      }}
      {...other}
    >
      <Container>
        <CustomBreadcrumbs
          links={[
            { name: 'Home', href: '/' },
            { name: 'Jobs', href: paths.jobs },
          ]}
          sx={{
            mb: { xs: 5, md: 10 },
            '& a': { color: 'common.white' },
          }}
        />

        <Stack
          spacing={5}
          direction={{ xs: 'column', md: 'row' }}
          justifyContent={{ md: 'space-between' }}
        >
          <Stack spacing={{ xs: 3, md: 2 }} sx={{ color: 'common.white' }}>
            <Typography variant="h3" component="h1">
              {data?.job_title}
            </Typography>
            <Typography variant="h6">
              {data?.job_role}
            </Typography>

            <Box gap={3} display="flex" flexWrap="wrap" sx={{ opacity: 0.48, typography: 'body2' }}>
              {/* <Box gap={1} display="flex" alignItems="center">
                <Iconify icon="carbon:baggage-claim" />
                {data?.categories?.join(', ')}
              </Box> */}
              <Box gap={1} display="flex" alignItems="center">
                <Iconify icon="solar:eye-outline" />{data?.job_length} Applicant
                {/* <Iconify icon="solar:eye-outline" /> {`${totalViews} views`} */}
              </Box>
              <Box gap={1} display="flex" alignItems="center">
                <Iconify icon="carbon:location" /> {data?.city}, {data?.state}
                {/* <Iconify icon="carbon:location" /> {location} */}
              </Box>
            </Box>
          </Stack>

          <Box gap={2} display="flex" alignItems="flex-start" sx={{ width: 1, maxWidth: 340 }}>
            <Stack spacing={2} alignItems="center" sx={{ width: 1 }}>
              {localStorage.getItem('LoginType') === 'JobSeeker' && data?.status === 'Active' ? (
                data?.applied ? (
                  <Typography variant="body1" color="primary">
                    
                    Applied job
                  </Typography>
                ) : (
                  <Button
                    variant="contained"
                    size="large"
                    color="primary"
                    onClick={handleApplyNow}
                    sx={{ width: '120px' }}
                  >
                    Apply now
                  </Button>
                )
              ) : (
                <Link href={paths.signIn('JobSeeker')}>
                  <Button variant="contained" size="large" color="primary"
                    sx={{ width: '120px' }}>
                    Apply now
                  </Button>
                </Link>
              )}
              <Typography variant="body2" sx={{ color: 'common.white' }}>
                {`Expiration date: `}
                <Box component="span" sx={{ color: 'primary.main' }}>
                  {/* 20 Dec 2024 */}
                  {formattedDate}
                </Box>
              </Typography>
            </Stack>
          </Box>
        </Stack>
      </Container>
      <Dialog open={isDialogOpen} PaperProps={{
        style: { width: '500px' },
      }} onClose={() => setIsDialogOpen(false)}>
        <DialogTitle>Confirm Application
          <IconButton
            aria-label="close"
            onClick={() => setIsDialogOpen(false)}
            sx={{
              position: 'absolute',
              right: 25,
              top: 18,
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold',
            }}
          >
            X
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to apply for this job?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsDialogOpen(false)} color="inherit">Cancel</Button>
          <Button onClick={handleConfirmApply} color="primary">Yes</Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>

    </Box>
  );
}
