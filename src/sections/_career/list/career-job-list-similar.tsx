import type { IJobProps } from 'src/types/job';
import type { BoxProps } from '@mui/material/Box';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

import { CareerJobItem } from './career-job-item';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { api_route } from 'src/api/api';
import { Alert, Snackbar } from '@mui/material';

// ----------------------------------------------------------------------

type Props = BoxProps & {
  job?: IJobProps;
};

export function CareerJobListSimilar({ sx, ...other }: Props) {

  const [jobs, setJobs] = useState([]);
  const [logoLink, setlogoLink] = useState();
  const token = localStorage.getItem('Token');

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'info' | 'warning',
  });
  const userRole = localStorage.getItem('LoginType');

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await axios.get(api_route.GetJobs);
        setJobs(response.data.data);
        setlogoLink(response.data.env);

      } catch (error) {
        console.error('jobs error:', error.response ? error.response.data : error.message);
      }
    };
    if (userRole === 'JobSeeker') {
      GetAllJobsForLoginUser();
    } else {
      fetchJobs();
    }


  }, []);

  const GetAllJobsForLoginUser = async () => {
    // setLoading(true);
    try {
      const response = await axios.get(api_route.GetAllPostJobsForUser,
        {
          headers: {
            'Content-Type': 'application/json',
            'x-auth-token': `Bearer ${token}`,
          }
        }
      );
      setJobs(response.data.data);
      setlogoLink(response.data.env);

    } catch (error) {
      console.error('jobs error:', error.response ? error.response.data : error.message);
    }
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
      GetAllJobsForLoginUser()
      if (response.data.status === true) {
        setSnackbar({
          open: true,
          message: response.data.message,
          severity: 'success',
        });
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
      GetAllJobsForLoginUser()
      if (response.data.status == true) {
        setSnackbar({
          open: true,
          message: 'Removed from favourite',
          severity: 'success',
        });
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

  return (
    <Box
      component="section"
      sx={{
        bgcolor: 'background.neutral',
        py: { xs: 10, md: 15 },
        ...sx,
      }}
      {...other}
    >
      <Container>
        <Box display="flex" alignItems="center" sx={{ mb: { xs: 5, md: 10 } }}>
          <Typography component="h6" variant="h3" sx={{ flexGrow: 1 }}>
            Similar jobs
          </Typography>

          <Button
            component={RouterLink}
            href={paths.jobs}
            color="inherit"
            endIcon={<Iconify icon="solar:alt-arrow-right-outline" />}
          >
            View all
          </Button>
        </Box>
        {Array.isArray(jobs) && jobs.length > 0 ? (
          <Box
            columnGap={4}
            display="grid"
            gridTemplateColumns={{
              xs: 'repeat(1, 1fr)',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
            }}
            sx={sx}
            {...other}
          >
            {jobs.slice(0, 3).map((job: any) => {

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
      </Container>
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
