'use client';

import type { IJobProps } from 'src/types/job';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';

import { CONFIG } from 'src/config-global';
import { _mock, _socials } from 'src/_mock';

import { SvgColor } from 'src/components/svg-color';

import { Advertisement } from '../../advertisement';
import { CareerNewsletter } from '../career-newsletter';
import { CareerJobListSimilar } from '../list/career-job-list-similar';
import { CareerJobDetailsInfo } from '../details/career-job-details-info';
import { CareerJobDetailsHero } from '../details/career-job-details-hero';
import { CareerJobDetailsSummary } from '../details/career-job-details-summary';
import { CareerJobDetailsCompanyInfo } from '../details/career-job-details-company-info';
import { CareerJobDetailsCompanySimilar } from '../details/career-job-details-company-similar';
import { useEffect, useState } from 'react';
import { Alert, Snackbar } from '@mui/material';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { SplashScreen } from 'src/components/loading-screen';

// ----------------------------------------------------------------------

type ViewProps = {
  // job?: IJobProps;
  // relatedJobs?: IJobProps[];
  id: any;
  // data: any;
  // jobsFromCompany?: IJobProps[];
};

export function CareerJobView({ id }: ViewProps) {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('Token');
  const userRole = localStorage.getItem('LoginType');
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'info' | 'warning',
  });

  const GetJobByJobId = async (id: any) => {
    setLoading(true);
    try {
      const response = await axios.get(api_route.GetJobByJobId, {
        headers: {
          'Content-Type': 'application/json',
          job_id: id,
        },
      });
      setData(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error logging in:', error);
    }
  };

  const GetJobByLoginJobId = async (id: any) => {
    setLoading(true);
    try {
      const response = await axios.get(api_route.GetJobByJobIdForUser, {
        headers: {
          'Content-Type': 'application/json',
          job_id: id,
          'x-auth-token': `Bearer ${token}`,
        },
      });
      setData(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error logging in:', error);
    }
  };

  useEffect(() => {
    if (userRole === 'JobSeeker') {
      GetJobByLoginJobId(id);
    } else {
      GetJobByJobId(id);
    }
  }, [id]);

  const renderSocials = (
    <Box gap={1.5} display="flex" sx={{ mt: 5 }}>
      <Box component="span" sx={{ lineHeight: '30px', typography: 'subtitle2' }}>
        Share:
      </Box>
      <Box gap={1} display="flex" alignItems="center" flexWrap="wrap">
        {_socials.map((social) => (
          <Button
            key={social.value}
            size="small"
            variant="outlined"
            startIcon={
              (social.value === 'twitter' && (
                <SvgColor
                  width={20}
                  src={`${CONFIG.assetsDir}/assets/icons/socials/ic-${social.value}.svg`}
                />
              )) || (
                <Box
                  component="img"
                  loading="lazy"
                  alt={social.label}
                  src={`${CONFIG.assetsDir}/assets/icons/socials/ic-${social.value}.svg`}
                  sx={{ width: 20, height: 20 }}
                />
              )
            }
          >
            {social.label}
          </Button>
        ))}
      </Box>
    </Box>
  );

  return loading ? (
    <SplashScreen />
  ) : (
    <>
      <CareerJobDetailsHero data={data} />

      <Container
        sx={{
          pb: 10,
          mt: { xs: 5, md: 10 },
        }}
      >
        <Grid container disableEqualOverflow spacing={{ xs: 5, md: 8 }}>
          <Grid xs={12} md={7} lg={8}>

            <CareerJobDetailsCompanyInfo
              data={data}
            // company={job?.company}
            />
            <CareerJobDetailsSummary
              data={data}

            // content={job?.content || ''}
            // skills={job?.skills || []}
            // benefits={job?.benefits || []}
            // locationMap={job?.locationMap || []}
            />

            {/* <Divider sx={{ my: 5 }} /> */}

            {/* {renderSocials} */}
          </Grid>

          <Grid xs={12} md={5} lg={4} sx={{ gap: 5, display: 'flex', flexDirection: 'column' }}>
            <CareerJobDetailsInfo data={data} />

            {/* {!!jobsFromCompany?.length && <CareerJobDetailsCompanySimilar jobs={jobsFromCompany} />} */}

            {/* <Advertisement
              title="Advertisement"
              description="Duis leo. Donec orci lectus, aliquam ut, faucibus non"
              imageUrl={_mock.image.career(2)}
              action={
                !userRole && (
                  <Button variant="contained" color="primary">
                    Go now
                  </Button>
                )
              }
            /> */}
          </Grid>
        </Grid>
      </Container>

      <CareerJobListSimilar />

      <CareerNewsletter />
    </>
  );
}
