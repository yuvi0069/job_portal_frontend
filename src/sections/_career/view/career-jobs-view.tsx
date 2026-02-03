'use client';

import type { IJobProps, IJobFiltersProps } from 'src/types/job';
import Container from '@mui/material/Container';
import { useSetState } from 'src/hooks/use-set-state';
import { _tags, _jobTitles, JOB_BENEFIT_OPTIONS } from 'src/_mock';
import { CareerFilters } from '../career-filters';
import { CareerJobList } from '../list/career-job-list';
import { CareerNewsletter } from '../career-newsletter';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { CircleLoadingScreen } from 'src/components/loading-screen';
import { Alert, Snackbar } from '@mui/material';

// ----------------------------------------------------------------------

type ViewProps = {
  jobs?: IJobProps[];
  filters?: IJobFiltersProps[];
};

export function CareerJobsView({ jobs }: ViewProps) {
  const filters = useSetState<IJobFiltersProps>({
    keyword: null,
    categories: null,
    location: null,
    type: null,
    level: null,
    benefits: [],
    salary: [0, 200000],
  });

  const [jobsData, setJobsData] = useState([]);
  const [pagination, setPagination] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [landing, setLanding] = useState(true);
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
  useEffect(() => {
    // Extract query params and set filters
    const urlParams = new URLSearchParams(window.location.search);
    const keyword = urlParams.get('keyword') || '';
    const location = urlParams.get('location') || '';
    const categories = urlParams.get('categories') || '';

    console.log('Query Params:', keyword, location, categories);

    filters.setState({
      keyword,
      location,
      categories,
    });

    setLanding(false);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters.state]);

  useEffect(() => {
    if (!landing) {
      if (userRole === 'JobSeeker') {
        GetAllJobsForLoginUser(filters, currentPage);
      } else {
        fetchJobs(filters, currentPage);
      }
    }
  }, [currentPage, landing]);

  const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
    setCurrentPage(page);
  };

  const fetchJobs = async (filters: any, page: number) => {
    setLoading(true);
    console.log(filters);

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

  const GetAllJobsForLoginUser = async (filters: any, page: number) => {
    // setLoading(true);
    console.log(filters);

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
      setLoading(false);
    } catch (error) {
      console.error('API error:', error.response ? error.response.data : error.message);
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setCurrentPage(1);
    if (userRole === 'JobSeeker') {
      GetAllJobsForLoginUser(filters, 1);
    } else {
      fetchJobs(filters, 1);
    }
  };
  return (
    <>
      <Container>
        <CareerFilters
          filters={filters}
          options={{
            keywords: [..._jobTitles].sort((a, b) => a.localeCompare(b)),
            categories: _tags,
            types: ['Full-Time', 'Part-Time', 'Freelance'],
            levels: ['Beginners', 'Junior', 'Senior'],
            benefits: JOB_BENEFIT_OPTIONS,
          }}
          onSearch={handleSearch}
          sx={{ my: { xs: 3, md: 5 } }}
        />
        {loading || landing ? (
          <CircleLoadingScreen />
        ) : (
          <CareerJobList
            jobsData={jobsData}
            pagination={pagination}
            logo={logoLink}
            onAddToFavourite={handleAddToFavourite}
            onRemoveFromFavourite={handleRemoveJob}
            onPageChange={handlePageChange}
            currentPage={currentPage}
          />
        )}
      </Container>

      <CareerNewsletter sx={{ mt: 4 }} />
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
