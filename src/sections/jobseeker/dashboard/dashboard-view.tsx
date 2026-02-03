import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import Card from '@mui/material/Card';
import DashboardTable from './dashboard-table';
import Stack from '@mui/material/Stack';
import Link from 'next/link';
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import { styled } from '@mui/material/styles';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { CircleLoadingScreen, LoadingScreen } from 'src/components/loading-screen';
import { CareerFilters } from 'src/sections/_career/career-filters';
import { Alert, Container, Snackbar } from '@mui/material';
import { _jobTitles, _tags, JOB_BENEFIT_OPTIONS } from 'src/_mock';
import { IJobFiltersProps } from 'src/types/job';
import { CareerJobList } from 'src/sections/_career/list/career-job-list';
import { useSetState } from 'src/hooks/use-set-state';

type ViewProps = {
  filters?: IJobFiltersProps[];
};

interface JobData {
  job_title: string;
  company_name: string;
  company_logo: string;
  id: number;
  job_type: string;
  job_description: string;
  days_remaining: number;
  status: string;
  applications_count: number;
  job_valid_days: number;
  max_salary: number;
  min_salary: number;
  job_application: number;
}
export default function DashboardView() {
  const profileCompletion = Number(localStorage.getItem('Profile Completion')) || 0;
  const layoutQuery: Breakpoint = 'md';
  // const [profileCompletion, setProfileCompletion] = useState(50);
  const token = localStorage.getItem('Token');
  const [loading, setLoading] = useState(false);
  const [jobApplied, setJobApplied] = useState([]);
  const [favJobNo, setFavJobNo] = useState();
  const [logoLink, setlogoLink] = useState();
  const [jobsData, setJobsData] = useState([]);
  const [pagination, setPagination] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const userRole = localStorage.getItem('LoginType');
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'info' | 'warning',
  });

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };
  const cardData = [
    {
      title: 'Applied Jobs',
      count: jobApplied,
      color: '#E7F0FA',
      icon: (
        <svg
          width="40"
          height="40"
          viewBox="0 0 26 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2.44446 19.7778H22.6667V25.0001C22.6667 26.1046 21.7712 27.0001 20.6667 27.0001H4.44446C3.33989 27.0001 2.44446 26.1046 2.44446 25.0001V19.7778Z"
            fill="#E7F0FA"
            stroke="#72ADEE"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <path
            d="M1 6.77783H24.1111V17.7778C24.1111 18.8824 23.2157 19.7778 22.1111 19.7778H3C1.89543 19.7778 1 18.8824 1 17.7778V6.77783Z"
            fill="#E7F0FA"
            stroke="#72ADEE"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <path
            d="M8.22223 3C8.22223 1.89543 9.11766 1 10.2222 1H14.8889C15.9935 1 16.8889 1.89543 16.8889 3V6.77778H8.22223V3Z"
            fill="#E7F0FA"
            stroke="#72ADEE"
            stroke-width="2"
            stroke-linejoin="round"
          />
        </svg>
      ),
      link: '/appliedJobs',
    },
    {
      title: 'Favorite Jobs',
      count: favJobNo,
      color: '#FFF6E6',
      icon: '/assets/images/dashboardicon/favouritejobicon.svg',
      link: '/favoriteJobs',
    },
    // { title: 'Job Alerts', count: 348, color: '#E7F6EA', icon: '/assets/images/dashboardicon/jobsalerticon.svg', link: '/jobsAlerts' },
  ];

  const filters = useSetState<IJobFiltersProps>({
    keyword: null,
    categories: null,
    location: null,
    type: null,
    level: null,
    benefits: [],
    salary: [0, 200000],
  });

  const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
    height: 10,
    borderRadius: 5,
    [`&.${linearProgressClasses.colorPrimary}`]: {
      backgroundColor: theme.palette.grey[200],
      ...theme.applyStyles('dark', {
        backgroundColor: theme.palette.grey[800],
      }),
    },
    [`& .${linearProgressClasses.bar}`]: {
      borderRadius: 5,
      backgroundColor: '#F15625',
      ...theme.applyStyles('dark', {
        backgroundColor: '#308fe8',
      }),
    },
  }));

  useEffect(() => {
    getJobsdata();
  }, []);

  const getJobsdata = async () => {
    // setLoading(true);
    try {
      const response = await axios.get(api_route.FavJobCount, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        },
      });
      setJobApplied(response.data.total_job_applied);
      setFavJobNo(response.data.favourite_job_count || 0);
      // setLoading(false);
    } catch (error) {
      console.error('API error:', error.response ? error.response.data : error.message);
    }
  };

  useEffect(() => {
    if (!loading) {
      if (userRole === 'JobSeeker') {
        GetAllJobsForLoginUser(filters, currentPage);
      } else {
        fetchJobs(filters, currentPage);
      }
    }
  }, [loading, currentPage]);

  const fetchJobs = async (filters: any, page: number) => {
    setLoading(true);

    try {
      const response = await axios.get(api_route.GetJobs, {
        headers: {
          'Content-Type': 'application/json',
          page_no: page,
          job_keywords: filters.state.keyword,
          state: filters.state.location,
          categories: filters.state.categories,
          job_type: filters.state.type,
          level: filters.state.level,
          // salary_range: JSON.stringify(filters.state.salary),
        },
      });
      setJobsData(response.data.data);
      setPagination(response.data.pagination);
      setlogoLink(response.data.env);
      setLoading(false);
    } catch (error) {
      console.error('API error:', error.response ? error.response.data : error.message);
      setLoading(false);
    }
  };

  const GetAllJobsForLoginUser = async (filters: any, page: number) => {
    // setLoading(true);

    try {
      const response = await axios.get(api_route.GetAllPostJobsForUser, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
          page_no: page,
          job_keywords: filters.state.keyword,
          state: filters.state.location,
          categories: filters.state.categories,
          job_type: filters.state.type,
          level: filters.state.level,
          // salary_range: JSON.stringify(filters.state.salary),
        },
      });
      setJobsData(response.data.data);
      setPagination(response.data.pagination);
      setlogoLink(response.data.env);
      // setLoading(false);
    } catch (error) {
      console.error('API error:', error.response ? error.response.data : error.message);
      // setLoading(false);
    }
  };

  const handleAddToFavourite = async (id: number) => {
    try {
      const formdata = {
        job_id: id,
      };

      const response = await axios.post(api_route.PostJobToFavourite, formdata, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        },
      });

      console.log(response.data.status);

      if (response.data.status === true) {
        GetAllJobsForLoginUser(filters, currentPage);
        getJobsdata()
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
        job_id: id,
      };
      const response = await axios.post(api_route.DeleteFavouriteJob, formdata, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        },
      });
      console.log(response.data.status);

      if (response.data.status == true) {
        GetAllJobsForLoginUser(filters, currentPage);
        getJobsdata()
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
  const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
    setCurrentPage(page);
  };

  const handleSearch = () => {
    setCurrentPage(1);
    if (userRole === 'JobSeeker') {
      GetAllJobsForLoginUser(filters, 1);
    } else {
      fetchJobs(filters, 1);
    }
  };

  return loading ? (
    <LoadingScreen />
  ) : (
    <>
      <Box>
        <Box
          component="section"
          sx={{
            paddingInline: '50px',
            paddingBlock: '40px',
            height: '200px',
            mb: '20px',
            textAlign: { xs: 'center', md: 'left' },
            backgroundColor: '#2D2D2D',
            borderRadius: '10px',
          }}
        >
          <Typography variant="h2" sx={{ color: 'white', fontWeight: '400' }}>
            Welcome To <span style={{ color: '#FA541C' }}>Tresstalent</span>
          </Typography>
          <Typography variant="h3" sx={{ color: 'white', fontWeight: '400' }}>
            {localStorage.getItem('Full Name')}
            {/* Tiya Sharma */}
          </Typography>
        </Box>
        {profileCompletion < 100 && (
          <Box
            component="section"
            sx={{
              paddingInline: '40px',
              paddingBlock: '20px',
              mb: '20px',
              textAlign: { xs: 'center', md: 'left' },
              backgroundColor: 'white',
              borderRadius: '10px',
            }}
          >
            <Stack direction="column" spacing={2}>
              <Stack
                direction="row"
                spacing={2}
                sx={{
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Card
                    sx={{
                      padding: '10px',
                      width: '60px',
                      height: '60px',
                    }}
                  >
                    <img
                      src="/assets/images/dashboardicon/completeprofileicon.svg"
                      style={{ width: '40px', height: '40px' }}
                    />
                  </Card>
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h4">Complete your profile</Typography>
                  <Typography variant="body2">
                    By completing all the details you have a higher chance of being seen by
                    recruiters.
                  </Typography>
                </Box>
                <Link href={'/profileSetting'} style={{ textDecoration: 'none' }}>
                  <Box>
                    <img
                      src="/assets/images/dashboardicon/arrow.svg"
                      style={{ width: '40px', height: '40px' }}
                    />
                  </Box>
                </Link>
              </Stack>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Typography variant="body1" sx={{ fontWeight: '700', paddingLeft: '15px' }}>
                  {' '}
                  {`${profileCompletion}%`}
                </Typography>
                <BorderLinearProgress
                  sx={{
                    flexGrow: 1,
                    '& .MuiLinearProgress-bar': {
                      backgroundColor: '#F15625',
                    },
                  }}
                  variant="determinate"
                  value={profileCompletion}
                />
              </Box>
            </Stack>
          </Box>
        )}

        <Box
          sx={{
            mb: '20px',
          }}
        >
          <Grid container spacing={{ xs: 5, md: 3 }}>
            {cardData.map((card, index) => (
              <Grid key={index} xs={12} md={4}>
                <Link href={card.link} passHref style={{ textDecoration: 'none' }}>
                  <Card
                    sx={{
                      backgroundColor: card.color,
                      height: '100px',
                      paddingBlock: '10px',
                      paddingInline: '15px',
                    }}
                  >
                    <Stack
                      direction="row"
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Box>
                        <Typography variant="h3" sx={{ color: '#393939' }}>
                          {card.count}
                        </Typography>
                        <Typography variant="h6" sx={{ color: '#393939', fontWeight: '100' }}>
                          {card.title}
                        </Typography>
                      </Box>
                      <Box>
                        <Card
                          sx={{
                            padding: '10px',
                            width: '60px',
                            height: '60px',
                          }}
                        >
                          {typeof card.icon === 'string' ? (
                            <img
                              src={card.icon}
                              alt={card.title}
                              style={{ width: '40px', height: '40px' }}
                            />
                          ) : (
                            card.icon
                          )}
                        </Card>
                      </Box>
                    </Stack>
                  </Card>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Box>
        <Box
          sx={{
            padding: '30px 10px',
            borderRadius: '5px',
            backgroundColor: 'white',
          }}
        >
          <Typography variant="h4" sx={{ paddingLeft: '25px' }}>
            Search Jobs
          </Typography>
          <Box
            sx={{
              padding: '10px 20px',
            }}
          >
            <CareerFilters
              filters={filters}
              options={{
                keywords: [..._jobTitles].sort((a, b) => a.localeCompare(b)),
                categories: _tags,
                types: ['Full-Time', 'Part-Time', 'Freelance'],
                levels: ['Beginners', 'Junior', 'Senior'],
                benefits: JOB_BENEFIT_OPTIONS,
              }}
              sx={{ my: { xs: 3, md: 2 } }}
              onSearch={handleSearch}
            />
            {loading ? (
              <CircleLoadingScreen />
            ) : (
              <CareerJobList
                jobsData={jobsData}
                pagination={pagination}
                onAddToFavourite={handleAddToFavourite}
                onRemoveFromFavourite={handleRemoveJob}
                logo={logoLink}
                onPageChange={handlePageChange}
                currentPage={currentPage}
              />
            )}
          </Box>
        </Box>
      </Box>
      <Dashboardfooter layoutQuery={layoutQuery} />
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
