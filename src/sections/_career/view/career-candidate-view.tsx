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
import { CadidateFilter } from '../candidate-filter';
import { CandidateJobList } from '../list/candidate-list';

// ----------------------------------------------------------------------
type IJobFiltersWithGender = IJobFiltersProps & { gender?: string | null };

type ViewProps = {
  jobs?: IJobProps[];
  filters?: IJobFiltersProps[];
};

export function CareerCandidateView() {
  const filters = useSetState<IJobFiltersWithGender>({
    gender: null,
    keyword: null,
    categories: null,
    location: null,
    type: null,
    level: null,
    benefits: [],
    salary: [0, 200000],
  });

  const [candidateData, setCandidateData] = useState([]);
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

    console.log('Query Params:', keyword, location);

    filters.setState({
      keyword,
      location,
    });

    setLanding(false);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters.state]);

  useEffect(() => {
    if (!landing) {
      if (userRole === 'Employer') {
        GetAllCandidates(filters, currentPage);
      }
    }
  }, [currentPage, landing]);

  const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
    setCurrentPage(page);
  };

  // const fetchJobs = async (filters: any, page: number) => {
  //   setLoading(true);
  //   console.log(filters);

  //   try {
  //     const response = await axios.get(api_route.GetCandidate, {
  //       headers: {
  //         'Content-Type': 'application/json',
  //         page_no: page,
  //         state: filters.state.location,
  //         categories: filters.state.categories,
  //         gender: filters.state.gender,
  //       },
  //     });
  //     setJobsData(response.data.data);
  //     setPagination(response.data.pagination);
  //     setlogoLink(response.data.env);
  //     setLoading(false);
  //   } catch (error) {
  //     console.error('API error:', error.response ? error.response.data : error.message);
  //     setLoading(false);
  //   }
  // };

  const handleSavedCandidate = async (id: number) => {
    try {
      const formdata = {
        job_seeker_uuid: id,
      };

      const response = await axios.post(api_route.addSavedCandidates, formdata, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        },
      });

      console.log(response.data.status);

      if (response.data.status === true) {
        GetAllCandidates(filters, currentPage);
      }
    } catch (error) {
      console.error('Error saving candidates:', error);
      setSnackbar({
        open: true,
        message: error.response?.data.message || 'An error occurred',
        severity: 'error',
      });
    }
  };

  const handleRemoveSavedCandidates = async (id: number) => {
    try {
      const formdata = {
        job_seeker_uuid: id,
      };
      
      const response = await axios.delete(api_route.deleteSavedCandidates, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        },
        data: formdata,
      });
      console.log(response.data.status);

      if (response.data.status == true) {
        GetAllCandidates(filters, currentPage);
      }
    } catch (error) {
      console.error('Error removing saved candidate:', error);
      setSnackbar({
        open: true,
        message: 'Error removing from saved candidate',
        severity: 'error',
      });
    }
  };

  const GetAllCandidates = async (filters: any, page: number) => {
    // setLoading(true);
    console.log(filters);

    try {
      const response = await axios.get(api_route.GetCandidate, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
          page_no: page,
          state: filters.state.location,
          job_role: filters.state.keyword,
          gender: filters.state.gender,
        },
      });
      setCandidateData(response.data.data);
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
    if (userRole === 'Employer') {
      GetAllCandidates(filters, 1);
    }
  };

  return (
    <>
      <Container>
        <CadidateFilter
          filters={filters}
          options={{
            keywords: [..._jobTitles].sort((a, b) => a.localeCompare(b)),
          }}
          onSearch={handleSearch}
          sx={{ my: { xs: 3, md: 5 } }}
        />
        {loading || landing ? (
          <CircleLoadingScreen />
        ) : (
          <CandidateJobList
            candidateData={candidateData}
            pagination={pagination}
            logo={logoLink}
            onSaveCandidate={handleSavedCandidate}
            onRemoveSaveCandidate={handleRemoveSavedCandidates}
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
