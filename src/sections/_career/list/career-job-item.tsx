import type { IJobProps } from 'src/types/job';
import { useState, useCallback, useEffect } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
// import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';
import { fDate } from 'src/utils/format-time';
import { fCurrency } from 'src/utils/format-number';
import { Label } from 'src/components/label';
import { Image } from 'src/components/image';
import { Iconify } from 'src/components/iconify';
import { Checkbox, Snackbar } from '@mui/material';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { Alert } from '@mui/material';

export function CareerJobItem({
  postjob,
  logoURL,
  onRemoveFromFavourite,
  onAddToFavourite,
}: {
  logoURL: any;
  postjob: any;
  onRemoveFromFavourite: any;
  onAddToFavourite: any;
}) {
  const [favorite, setFavorite] = useState(false);
  const type = localStorage.getItem('LoginType');
  const token = localStorage.getItem('Token');
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'info' | 'warning',
  });

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const [isFavourite, setIsFavourite] = useState(postjob?.favourite ?? false);


  return (
    <>
      <Card
        sx={{
          '&:hover': {
            boxShadow: (theme) => theme.customShadows.z24,
          },
        }}
      >
        <Stack sx={{ p: (theme) => theme.spacing(3, 3, 2, 3) }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Link
              component={RouterLink}
              href={paths.job(postjob.id)}
              color="inherit"
              variant="h6"
              noWrap
              style={{ cursor: 'pointer' }}
            >
              <Box gap={2} display="flex" alignItems="center">
                <Image
                  alt="company logo"
                  src={logoURL + postjob.company_logo}
                  sx={{
                    width: { xs: 32, sm: 48, md: 64 },
                    height: 'auto',
                    borderRadius: 1,
                    padding: 0.5
                  }}
                />

                <Typography variant="body2" sx={{ mt: 0.5, mb: 0.75, color: 'info.main' }}>
                  {postjob.company_name}
                </Typography>
              </Box>
            </Link>
            {type === 'JobSeeker' && (
              <Box sx={{ display: 'flex', justifyContent: 'end', cursor: 'pointer' }}>
                {isFavourite ? (
                  <img
                    src="/assets/images/favouriteicon/favIcon.svg"
                    alt="Remove from favorites"
                    onClick={() => {
                      setIsFavourite(false);
                      onRemoveFromFavourite(postjob.id);
                    }}
                    style={{ cursor: 'pointer' }}
                  />
                ) : (
                  <img
                    src="/assets/images/favouriteicon/jobsalerticon.svg"
                    alt="Add to favorites"
                    onClick={() => {
                      setIsFavourite(true);
                      onAddToFavourite(postjob.id);
                    }}
                    style={{ cursor: 'pointer' }}
                  />
                )}
              </Box>
            )}

          </Box>

          <Box sx={{ mt: 3, mb: 2 }}>
            <Link
              component={RouterLink}
              href={paths.job(postjob.id)}
              color="inherit"
              variant="h6"
              noWrap
              style={{ cursor: 'pointer' }}
            >
              {postjob.job_title}
            </Link>

            <Typography variant="body2" sx={{ mt: 0.5, mb: 0.75, color: 'info.main' }}>
              {postjob.job_role}
            </Typography>

            <Box
              gap={0.5}
              display="flex"
              alignItems="center"
              sx={{ typography: 'body2', color: 'text.secondary' }}
            >
              <Iconify width={18} icon="carbon:location" />
              {postjob.city}, {postjob.state}
            </Box>
          </Box>

          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
            Posted at: {fDate(postjob.created_date)}
          </Typography>
        </Stack>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Box
          gap={1.5}
          display="grid"
          gridTemplateColumns="repeat(2, 1fr)"
          sx={{
            typography: 'body2',
            color: 'text.secondary',
            p: (theme) => theme.spacing(2, 3, 3, 3),
          }}
        >
          <Box component="span" gap={1} display="flex" alignItems="center">
            <Iconify icon="carbon:increase-level" />
            {`${postjob?.experience} exp`}
          </Box>
          <Box component="span" gap={1} display="flex" alignItems="center">
            <Iconify icon="solar:clock-circle-outline" />
            {postjob?.job_type}
          </Box>
          {/* <Box component="span" gap={1} display="flex" alignItems="center">
            <Iconify icon="solar:banknote-2-outline" />
            {postjob.min_salary === 0 || postjob.max_salary === 0
              ? ' '
              : (typeof postjob.min_salary === 'number'
                ? fCurrency(postjob.min_salary)
                : postjob.min_salary) +
              '-' +
              (typeof postjob.max_salary === 'number'
                ? fCurrency(postjob.max_salary)
                : postjob.max_salary)}
          </Box> */}
          <Box component="span" gap={1} display="flex" alignItems="center">
            <Iconify icon="mdi:gender-male-female" />
            {postjob?.gender}
          </Box>
          <Box component="span" gap={1} display="flex" alignItems="center">
            <Iconify icon="solar:calendar-outline" />
            {postjob?.age_group} age
          </Box>
          <Box component="span" gap={1} display="flex" alignItems="center">
            <Iconify icon="solar:book-outline" />
            {postjob?.education}
          </Box>
          <Box component="span" gap={1} display="flex" alignItems="center">
            <Iconify icon="solar:user-rounded-outline" />
            {postjob?.job_level}
          </Box>
        </Box>
      </Card>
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
  );
}
