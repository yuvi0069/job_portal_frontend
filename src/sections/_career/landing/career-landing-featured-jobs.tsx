import type { IJobProps } from 'src/types/job';
import type { BoxProps } from '@mui/material/Box';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';
import { Iconify } from 'src/components/iconify';
import { CareerJobItem } from '../list/career-job-item';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { SplashScreen } from 'src/components/loading-screen';
import { Alert, Snackbar } from '@mui/material';

type Props = BoxProps & {};

export function CareerLandingFeaturedJobs({ sx, ...other }: Props) {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [logoLink, setlogoLink] = useState();
  const token = localStorage.getItem('Token');
  const userRole = localStorage.getItem('LoginType');

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'info' | 'warning',
  });

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleAddToFavourite = async (id: number) => {
    try {
      const formdata = {
        'job_id': id,
      };

      const response = await axios.post(api_route.PostJobToFavourite, formdata, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        },
      });

      console.log(response.data.status);

      if (response.data.status === true) {
        setSnackbar({
          open: true,
          message: response.data.message,
          severity: 'success',
        });
        GetAllJobsForLoginUser();
      } else {
        setSnackbar({
          open: true,
          message: response.data.message,
          severity: 'error',
        });
      }
    } catch (error) {
      console.error('Error adding to favorites:', error);
      setSnackbar({
        open: true,
        message: error.response?.data.message || 'An error occurred',
        severity: 'error',
      });
    }
  };

  const handleRemoveJob = async (id: number) => {
    try {
      const formdata = {
        'job_id': id,
      }
      const response = await axios.post(api_route.DeleteFavouriteJob, formdata, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        },
      });
      console.log(response.data.status);

      if (response.data.status == true) {
        setSnackbar({
          open: true,
          message: 'Removed from favourite',
          severity: 'success',
        });
        GetAllJobsForLoginUser();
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
        message: 'Error removing from favourite',
        severity: 'error',
      });
    }
  };
  useEffect(() => {
    const fetchJobs = async () => {

      setLoading(true);
      try {
        const response = await axios.get(api_route.GetJobs);
        setJobs((prevJobs) => {
          const newJobs = Array.isArray(response.data.data) ? response.data.data : [];
          return [...newJobs, ...prevJobs];
        });
        setlogoLink(response.data.env);

        setLoading(false);

      } catch (error) {
        console.error('API error:', error.response ? error.response.data : error.message);
      }
    };
    if (userRole === 'JobSeeker') {
      GetAllJobsForLoginUser();
    } else {
      fetchJobs();
    }

  }, []);

  const GetAllJobsForLoginUser = async () => {
    setLoading(true);
    try {
      const response = await axios.get(api_route.GetAllPostJobsForUser, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        }
      });
      setJobs((prevJobs) => {
        const newJobs = Array.isArray(response.data.data) ? response.data.data : [];
        return [...newJobs, ...prevJobs];
      });
      setlogoLink(response.data.env);

      setLoading(false);

    } catch (error) {
      console.error('API error:', error.response ? error.response.data : error.message);
    }
  };

  return (

    <>
      {loading ? (
        <SplashScreen />
      ) : (
        <>
          <Box
            component="section"
            sx={{
              pt: { xs: 5, md: 10 },
              pb: { xs: 10, md: 15 },
              ...sx,
            }}
            {...other}
          >
            <Container>
              <Grid
                container
                spacing={{ xs: 2, md: 4 }}
                sx={{ textAlign: { xs: 'center', md: 'unset' } }}
              >
                <Grid xs={12} md={4}>
                  <Typography variant="overline" sx={{ color: 'text.disabled' }}>
                    Featured Jobs
                  </Typography>
                </Grid>

                <Grid xs={12} md={8}>
                  <Typography variant="h3">
                    Jobs available apply to Hair Stylist, Assistant Salon Manager, Junior Beautician,
                    Salon Assistant and more!
                  </Typography>
                </Grid>
              </Grid>
              {Array.isArray(jobs) && jobs.length > 0 ? (
                <Box
                  columnGap={4}
                  display="grid"
                  rowGap={{ xs: 4, md: 5 }}
                  gridTemplateColumns={{
                    xs: 'repeat(1, 1fr)',
                    sm: 'repeat(2, 1fr)',
                    md: 'repeat(3, 1fr)',
                  }}
                  sx={{ py: { xs: 5, md: 10 } }}
                >
                  {jobs.slice(0, 6).map((job: any) => {
                    return <CareerJobItem logoURL={logoLink} key={job.id} postjob={job} onAddToFavourite={handleAddToFavourite}
                      onRemoveFromFavourite={handleRemoveJob} />;
                  })}
                </Box>
              ) : (
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%',
                    textAlign: 'center',
                  }}
                >
                  <Typography variant="h5" color="textSecondary">
                    No Jobs Found
                  </Typography>
                </Box>
              )}

              <Stack alignItems="center">
                <Button
                  component={RouterLink}
                  href={paths.jobs}
                  color="inherit"
                  size="large"
                  variant="outlined"
                  endIcon={<Iconify icon="solar:alt-arrow-right-outline" />}
                >
                  View all
                </Button>
              </Stack>
            </Container>
          </Box>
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
        </>
      )
      }
    </>
  );
}
