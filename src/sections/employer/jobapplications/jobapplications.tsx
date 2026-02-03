'use client';

import React, { useEffect, useState } from 'react';
import { FiDownload, FiMoreHorizontal, FiMoreVertical } from 'react-icons/fi';
import {
  IconButton,
  Box,
  Typography,
  Card,
  CardContent,
  CardHeader,
  Button,
  Menu,
  MenuItem,
  Divider,
  FormControlLabel,
  TableHead,
  Tab,
  Radio,
  RadioGroup,
  FormControl,
  TableRow,
  TableCell,
  TableBody,
  Table,
  TableContainer,
  Paper,
  Snackbar,
  Alert,
  Avatar,
  Link,
} from '@mui/material';
import { GoBookmarkFill, GoBookmark } from 'react-icons/go';
import Pagination, { paginationClasses } from '@mui/material/Pagination';
import { _jobTitles } from 'src/_mock/assets';
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import { LuEye } from 'react-icons/lu';
import { LoadingScreen } from 'src/components/loading-screen';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { paths } from 'src/routes/paths';
import { TabList, TabPanel, TabContext } from '@mui/lab';
import { Image } from 'src/components/image';

type ViewProps = {
  id: any;
};

interface Application {
  totalapplication: string;
  user_role: string;
  user_uuid: string;
  fullName: string;
  gender: string;
  application_status: string;
  cv_url: string;
  total_experience: string;
  mobile_number: string;
  application_id: string;
  profile_pic: string;
}

export default function JobApplications({ id }: ViewProps) {
  const layoutQuery: Breakpoint = 'md';
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [anchorElMenu, setAnchorElMenu] = useState<null | HTMLElement>(null);
  const [savedCandidates, setSavedCandidates] = useState<Set<string>>(new Set());
  const [isViewAllMode, setIsViewAllMode] = useState(false);
  const [page, setPage] = useState(1);
  const [applicationsData, setApplicationsData] = useState<Application[]>([]);
  const [value, setValue] = useState('Progress');

  const [savedCandidateData, setSavedCandidateData] = useState<any[]>([]);
  const rowsPerPage = 4;
  const [loading, setLoading] = useState(false);
  const [jobFound, setJobFound] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'info' | 'warning',
  });
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [pagination, setPagination] = useState();
  const [env, setEnv] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const token = localStorage.getItem('Token');
  useEffect(() => {
    jobApplicationAllData();
  }, [value]);

  const jobApplicationAllData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(api_route.GetJobApplicationByJobId, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
          job_id: id,
          job_status: value,
          page_no: page,
        },
      });
      console.log(response.data.data);
      if (response.data.status === false) {
        setJobFound(true);
      }
      setApplicationsData(response.data.data);
      setPagination(response.data.pagination.totalPages);
      setEnv(response.data.enc);
      setLoading(false);
    } catch (error) {
      console.error('API error:', error.response ? error.response.data : error.message);
    }
  };

  const handleSave = async (id: string) => {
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
        setSnackbar({
          open: true,
          message: response.data.message,
          severity: 'success',
        });
        jobApplicationAllData();
      } else {
        setSnackbar({
          open: true,
          message: response.data.message,
          severity: 'error',
        });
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

  const updateStatus = async (applicationID: any, status: string) => {
    // console.log('Form Data:', data);

    try {
      const profileData = {
        application_id: applicationID,
        application_status: status,
      };

      const response = await axios.put(api_route.UpdateApplicationStatus, profileData, {
        headers: {
          'x-auth-token': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      setSnackbar({
        open: true,
        message: response.data.message,
        severity: 'success',
      });
      jobApplicationAllData();
    } catch (error: any) {
      setSnackbar({
        open: true,
        message: error.data.message,
        severity: 'error',
      });
      console.error(
        'Error saving education:',
        error.response ? error.response.data : error.message
      );
    }
  };
  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLButtonElement>, id: string) => {
    setAnchorElMenu(event.currentTarget);
    setSelectedId(id); // Store the ID of the clicked item
  };

  const handleMenuClose = () => {
    setAnchorElMenu(null);
    setSelectedId(null); // Reset the selected ID
  };

  useEffect(() => {
    savedCandidatesAllData();
  }, []);

  const savedCandidatesAllData = async () => {
    setLoading(true);
    const data = {
      // job_id: id,
    };
    try {
      const response = await axios.get(api_route.Getsavedcandidates, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
          // 'page_no': page,
        },
      });
      console.log(response.data.data);
      setSavedCandidateData(response.data.data);
      // setPagination(response.data.pagination.totalPages);
      setLoading(false);
    } catch (error) {
      console.error('API error:', error.response ? error.response.data : error.message);
    }
  };

  const exportPDF = (cvUrl: any, fileName: any) => {
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const totalPages = Math.ceil(_jobTitles.length / rowsPerPage);
  const displayedJobs = _jobTitles.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  const handlePaginationChange = (event: React.ChangeEvent<unknown>, page: number) => {
    setCurrentPage(page);
  };

  const handleViewAllClick = () => {
    setIsViewAllMode(true);
  };

  const handleMenuSelect = (value: any) => {
    console.log(`Selected value: ${value}`);
    updateStatus(selectedId, value);
    handleMenuClose(); // Close the menu after selection
  };

  const renderCard = (applicant: any, index: number) => (
    <>
      <Card key={index} sx={{ mb: 2, borderRadius: 1 }}>
        <CardContent>
          <Box
            sx={{ display: 'flex', alignItems: 'center', mb: 1, justifyContent: 'space-between' }}
          >
            <Box sx={{ display: 'flex' }}>
              <img
                src={applicant.image}
                alt={`applicant-${index}`}
                width={40}
                height={40}
                style={{ borderRadius: '50%' }}
              />
              <Box sx={{ ml: 2 }}>
                <Typography variant="subtitle1">{applicant.fullName}</Typography>
                <Typography variant="subtitle2" sx={{ fontWeight: 'light', color: '#808080' }}>
                  {applicant.role}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex' }}>
              <IconButton sx={{ padding: '0' }} onClick={() => handleSave(applicant.user_uuid)}>
                {savedCandidates.has(applicant.user_uuid) ? (
                  <GoBookmarkFill size={18} style={{ color: '#F15625', cursor: 'pointer' }} />
                ) : (
                  <GoBookmark size={18} style={{ color: '#A6A6A6', cursor: 'pointer' }} />
                )}
              </IconButton>
              <IconButton
                sx={{ padding: '0' }}
                onClick={(e) => handleMenuClick(e, applicant.user_uuid)}
              >
                <FiMoreVertical size={24} style={{ color: '#A6A6A6', cursor: 'pointer' }} />
              </IconButton>
              <Menu
                anchorEl={anchorElMenu}
                open={Boolean(anchorElMenu)}
                onClose={handleMenuClose}
                sx={{
                  mt: 1,
                  boxShadow: 'none', // Removes the default box shadow
                  '& .MuiPaper-root': {
                    boxShadow: 'none', // Ensures the shadow is removed from the paper element
                  },
                }}
              >
                <MenuItem>Finalize</MenuItem>
                <MenuItem>Reject</MenuItem>
              </Menu>
            </Box>
          </Box>
          <Divider sx={{ mb: 1 }} />
          <ul style={{ listStyleType: 'disc', marginLeft: '20px' }}>
            <li>
              <Typography variant="subtitle2">{applicant.experience} Experience</Typography>
            </li>
            <li>
              <Typography variant="subtitle2">{applicant.education}</Typography>
            </li>
            <li>
              <Typography variant="subtitle2">{applicant.appliedAt}</Typography>
            </li>
          </ul>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-start',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <Button
              href="/resume/sample_resume.pdf"
              target="#"
              startIcon={<LuEye style={{ width: '15px' }} />}
              sx={{ mt: 0, color: '#F15625', borderRadius: 0, width: '118px', fontSize: '0.8rem' }}
            >
              View CV
            </Button>
            <Button
              href="/resume/sample_resume.pdf"
              download="sample_resume.pdf"
              startIcon={<FiDownload style={{ width: '15px' }} />}
              sx={{
                mt: 0,
                color: '#F15625',
                borderRadius: 0,
                width: '148px',
                height: '30px',
                fontSize: '0.8rem',
              }}
            >
              Download CV
            </Button>
          </Box>
        </CardContent>
      </Card>
    </>
  );

  if (isViewAllMode) {
    return (
      <>
        <Typography sx={{ fontWeight: 'medium', variant: 'h6' }}>All Applications (171)</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 3, mt: 3 }}>
          {/* {allData.map(renderCard)} */}
        </Box>
        <Pagination
          count={totalPages}
          page={page}
          onChange={handlePageChange}
          sx={{
            my: 5,
            [`& .${paginationClasses.ul}`]: {
              justifyContent: 'center',
            },
            '& .MuiPaginationItem-root': {
              backgroundColor: '#f7f7f7',
              '&:hover': {
                backgroundColor: '#eaeaea',
              },
            },
            '& .MuiPaginationItem-root.Mui-selected': {
              backgroundColor: '#F15625',
              color: '#fff',
              '&:hover': {
                backgroundColor: '#d04d20',
              },
            },
            '& .MuiPaginationItem-previousNext': {
              backgroundColor: '#f7f7f7',
              color: '#F15625',
              '&:hover': {
                backgroundColor: '#eaeaea',
              },
            },
            '& .MuiPaginationItem-previousNext.Mui-selected': {
              backgroundColor: '#F15625',
              color: '#fff',
              '&:hover': {
                backgroundColor: '#d04d20',
              },
            },
          }}
        />
      </>
    );
  }

  const statuses = [
    { title: 'Pending Applications', status: 'Progress', count: 50 },
    { title: 'Shortlisted Applications', status: 'Shortlist', count: 40 },
    { title: 'Rejected Applications', status: 'Reject', count: 30 },
    { title: 'Finalized Applications', status: 'Finalize', count: 51 },
  ];
  return loading ? (
    <LoadingScreen />
  ) : (
    <>
      {jobFound ? (
        <TableContainer
          component={Paper}
          sx={{
            maxHeight: 'none',
            overflow: 'hidden',
            border: 'none',
          }}
        >
          <Table aria-label="simple table">
            <TableBody>
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      height: '29vh',
                      width: '100%',
                    }}
                  >
                    <Typography variant="h6" color="text.secondary">
                      No Applications Found
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Box sx={{ padding: '30px', backgroundColor: 'white', borderRadius: '5px' }}>
          <Box
            sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}
          >
            <Typography variant="h5" fontWeight="bold" sx={{ flex: 1 }}>
              Job Applications
            </Typography>
          </Box>
          <TabContext value={value}>
            <Box
              sx={{
                borderBottom: 1,
                borderColor: 'divider',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <TabList
                onChange={handleChange}
                aria-label="lab API tabs example"
                sx={{
                  gap: 0,
                  padding: 0,
                  minHeight: 'auto',
                  display: 'flex',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  '& .MuiTabs-flexContainer': {
                    gap: 6,
                  },
                }}
              >
                <Tab label="Pending Applications" value="Progress" />
                {/* <Tab label="Saved Candidates" value="Saved" /> */}
                <Tab label="Shortlisted Applications" value="Shortlist" />
                <Tab label="Rejected Applications" value="Reject" />
                <Tab label="Finalized Applications" value="Finalize" />
              </TabList>
            </Box>

            <TabPanel value="Progress" sx={{ padding: '20px 0px' }}>
              <TableContainer component={Paper}
                sx={{
                  maxHeight: 'none',
                  overflowX: 'auto',
                  border: 'none',
                  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
                  mb: 3,
                  width: '100%'
                }}>
                <Table sx={{ borderCollapse: 'collapse', minWidth: 650 }}>
                  <TableHead>
                    <TableRow sx={{ fontSize: '16px' }}>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Profile
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Role
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Gender
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        CV (View/Download)
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Action
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody
                    sx={{
                      backgroundColor: 'transparent',
                      '& .MuiTableRow-root': { backgroundColor: 'transparent' },
                    }}
                  >
                    {applicationsData?.length > 0 ? (
                      applicationsData.map((Progress: any) => (
                        <TableRow
                          key={Progress.id}
                          sx={{ backgroundColor: 'transparent' }}
                        >
                          <TableCell sx={{ fontWeight: '600' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Image
                                alt="image"
                                src={
                                  Progress?.user_details_profile_pic &&
                                    !Progress.user_details_profile_pic.includes('null')
                                    ? `${env}${Progress.user_details_profile_pic}`
                                    : Progress?.user_details_gender === 'Male'
                                      ? '/assets/images/avatar/avatar-18.webp'
                                      : '/assets/images/avatar/avatar-5.webp'
                                }
                                // src='/assets/images/avatar/avatar-18.webp'
                                sx={{ width: 60, height: 60, borderRadius: 1 }}
                              />

                              <Link
                                href={paths.applicantProfiles(
                                  Progress?.user_details_user_uuid
                                )}
                                underline="none"
                              >
                                <Box sx={{ ml: 2 }}>
                                  <Typography variant="subtitle1" sx={{ color: '#808080' }}>{Progress?.full_name}</Typography>
                                </Box>
                              </Link>
                            </Box>
                          </TableCell>
                          <TableCell
                            sx={{ fontWeight: '600', color: '#808080' }}
                          >
                            {Progress?.user_details_user_role
                              ? Progress?.user_details_user_role
                              : ' '}
                          </TableCell>
                          <TableCell
                            sx={{ fontWeight: '600', color: '#808080' }}
                          >
                            {Progress?.user_details_gender ? Progress?.user_details_gender : ' '}
                          </TableCell>
                          <TableCell
                            sx={{ fontWeight: '600', color: '#808080' }}
                          >
                            <IconButton
                              disabled={!Progress?.user_details_cv_url}
                              href={`${env}${Progress.user_details_cv_url}`}
                              target="_blank"
                            >
                              <LuEye style={{ width: '20px' }} />
                            </IconButton>
                            <IconButton
                              disabled={!Progress?.user_details_cv_url}
                              onClick={() =>
                                exportPDF(
                                  `${env}${Progress.user_details_cv_url}`,
                                  `${Progress?.full_name}_resume.pdf`
                                )
                              }
                            >
                              <FiDownload style={{ width: '20px' }} />
                            </IconButton>
                          </TableCell>
                          <TableCell
                            sx={{

                              fontWeight: '600',
                            }}
                          >
                            <Box>
                              <IconButton
                                sx={{ padding: '0' }}
                                onClick={() => handleSave(Progress.job_applications_application_id)}
                              >
                                <GoBookmark
                                  size={18}
                                  style={{ color: '#A6A6A6', cursor: 'pointer' }}
                                />
                              </IconButton>
                              <IconButton
                                sx={{ padding: '0' }}
                                onClick={(e) =>
                                  handleMenuClick(e, Progress.job_applications_application_id)
                                }
                              >
                                <FiMoreVertical
                                  size={24}
                                  style={{ color: '#A6A6A6', cursor: 'pointer' }}
                                />
                              </IconButton>
                              <Menu
                                anchorEl={anchorElMenu}
                                open={Boolean(anchorElMenu)}
                                onClose={handleMenuClose}
                                sx={{
                                  mt: 1,
                                  boxShadow: 'none',
                                  '& .MuiPaper-root': {
                                    bgcolor: '#F1F1F2',
                                    boxShadow: 'none',
                                  },
                                }}
                              >
                                <MenuItem
                                  value="Shortlist"
                                  onClick={() => handleMenuSelect('Shortlist')}
                                >
                                  Shortlist
                                </MenuItem>
                                <MenuItem
                                  value="Finalize"
                                  onClick={() => handleMenuSelect('Finalize')}
                                >
                                  Finalize
                                </MenuItem>
                                <MenuItem value="Reject" onClick={() => handleMenuSelect('Reject')}>
                                  Reject
                                </MenuItem>
                              </Menu>
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              height: '50vh',
                              width: '100%',
                            }}
                          >
                            <Typography variant="h6" color="text.secondary">
                              No Pending applicant found
                            </Typography>
                          </Box>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
                {applicationsData.length > 0 && (
                  <Box sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid #EDF4FB',
                    py: 2,
                    px: 2,
                    position: 'relative'
                  }}>
                    <Typography variant="body2" sx={{ color: '#666666' }}>
                      Page {currentPage} of {pagination}
                    </Typography>
                    <Box sx={{
                      position: 'absolute',
                      left: '50%',
                      transform: 'translateX(-50%)'
                    }}>
                      <Pagination
                        count={pagination}
                        page={currentPage}
                        onChange={handlePageChange}
                        sx={{
                          '& .MuiPaginationItem-root': {
                            backgroundColor: '#f7f7f7',
                            '&:hover': {
                              backgroundColor: '#eaeaea',
                            },
                          },
                          '& .MuiPaginationItem-root.Mui-selected': {
                            backgroundColor: '#F15625',
                            color: '#fff',
                            '&:hover': {
                              backgroundColor: '#d04d20',
                            },
                          },
                          '& .MuiPaginationItem-previousNext': {
                            backgroundColor: '#f7f7f7',
                            color: '#F15625',
                            '&:hover': {
                              backgroundColor: '#eaeaea',
                            },
                          },
                          '& .MuiPaginationItem-previousNext.Mui-selected': {
                            backgroundColor: '#F15625',
                            color: '#fff',
                            '&:hover': {
                              backgroundColor: '#d04d20',
                            },
                          },
                        }}
                      />
                    </Box>
                  </Box>
                )}
              </TableContainer>
            </TabPanel>
            <TabPanel value="Saved" sx={{ padding: '20px 0px' }}>
              <TableContainer component={Paper} sx={{ backgroundColor: 'transparent' }}>
                <Table sx={{ borderCollapse: 'collapse', width: '100%' }}>
                  <TableHead>
                    <TableRow sx={{ fontSize: '16px' }}>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Profile
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Role
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Gender
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        CV (View/Download)
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Action
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody
                    sx={{
                      backgroundColor: 'transparent',
                      '& .MuiTableRow-root': { backgroundColor: 'transparent' },
                    }}
                  >
                    {savedCandidateData?.length > 0 ? (
                      savedCandidateData.map((candidate: any) => (
                        <TableRow
                          key={candidate.id}
                          sx={{ backgroundColor: 'transparent' }}
                        >
                          <Link
                            href={paths.applicantProfiles(
                              candidate?.job_applications_application_id
                            )}
                          >
                            <TableCell sx={{ fontWeight: '600' }}>
                              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Image
                                  alt="image"
                                  src={
                                    candidate?.user_details_profile_pic &&
                                      !candidate.user_details_profile_pic.includes('null')
                                      ? `${env}${candidate.user_details_profile_pic}`
                                      : candidate?.user_details_gender === 'Male'
                                        ? '/assets/images/avatar/avatar-18.webp'
                                        : '/assets/images/avatar/avatar-5.webp'
                                  }
                                  sx={{ width: 60, height: 60, borderRadius: 1 }}
                                />
                                <Box sx={{ ml: 2 }}>
                                  <Typography variant="subtitle1">
                                    {candidate?.full_name}
                                  </Typography>
                                </Box>
                              </Box>
                            </TableCell>
                          </Link>

                          <TableCell
                            sx={{ fontWeight: '600', color: '#808080' }}
                          >
                            {candidate?.user_details_user_role
                              ? candidate?.user_details_user_role
                              : ' '}
                          </TableCell>
                          <TableCell
                            sx={{ fontWeight: '600', color: '#808080' }}
                          >
                            {candidate?.user_details_gender ? candidate?.user_details_gender : ' '}
                          </TableCell>
                          <TableCell sx={{ fontWeight: '600' }}>
                            <IconButton
                              disabled={!candidate?.user_details_cv_url}
                              href={`${env}${candidate.user_details_cv_url}`}
                              target="_blank"
                            >
                              <LuEye style={{ width: '20px' }} />
                            </IconButton>
                            <IconButton
                              disabled={!candidate?.user_details_cv_url}
                              onClick={() =>
                                exportPDF(
                                  `${env}${candidate.user_details_cv_url}`,
                                  `${candidate?.full_name}_resume.pdf`
                                )
                              }
                            >
                              <FiDownload style={{ width: '20px' }} />
                            </IconButton>
                          </TableCell>
                          <TableCell
                            sx={{

                              fontWeight: '600',
                            }}
                          >
                            <Box>
                              <IconButton sx={{ padding: '0' }}>
                                <GoBookmarkFill
                                  size={20}
                                  style={{ color: '#F15625', cursor: 'pointer' }}
                                />
                              </IconButton>
                              <IconButton
                                sx={{ padding: '0' }}
                                onClick={(e) => handleMenuClick(e, candidate.application_id)}
                              >
                                <FiMoreVertical
                                  size={24}
                                  style={{ color: '#A6A6A6', cursor: 'pointer' }}
                                />
                              </IconButton>
                              <Menu
                                anchorEl={anchorElMenu}
                                open={Boolean(anchorElMenu)}
                                onClose={handleMenuClose}
                                sx={{
                                  mt: 1,
                                  boxShadow: 'none',
                                  '& .MuiPaper-root': {
                                    bgcolor: '#F1F1F2',
                                    boxShadow: 'none',
                                  },
                                }}
                              >
                                <MenuItem
                                  value="Finalize"
                                  onClick={() => handleMenuSelect('Finalize')}
                                >
                                  Finalize
                                </MenuItem>
                                <MenuItem value="Reject" onClick={() => handleMenuSelect('Reject')}>
                                  Reject
                                </MenuItem>
                              </Menu>
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              height: '50vh',
                              width: '100%',
                            }}
                          >
                            <Typography variant="h6" color="text.secondary">
                              No shortlist applicant found
                            </Typography>
                          </Box>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
                {savedCandidateData?.length > 0 && (
                  <Pagination
                    count={pagination}
                    page={currentPage}
                    onChange={handlePaginationChange}
                    sx={{
                      mt: 5,
                      mb: 12,
                      [`& .${paginationClasses.ul}`]: {
                        justifyContent: 'center',
                      },
                      '& .MuiPaginationItem-root': {
                        backgroundColor: '#f7f7f7',
                        '&:hover': {
                          backgroundColor: '#eaeaea',
                        },
                      },
                      '& .MuiPaginationItem-root.Mui-selected': {
                        backgroundColor: '#F15625',
                        color: '#fff',
                        '&:hover': {
                          backgroundColor: '#d04d20',
                        },
                      },
                      '& .MuiPaginationItem-previousNext': {
                        backgroundColor: '#f7f7f7',
                        color: '#F15625',
                        '&:hover': {
                          backgroundColor: '#eaeaea',
                        },
                      },
                      '& .MuiPaginationItem-previousNext.Mui-selected': {
                        backgroundColor: '#F15625',
                        color: '#fff',
                        '&:hover': {
                          backgroundColor: '#d04d20',
                        },
                      },
                    }}
                  />
                )}
              </TableContainer>
            </TabPanel>
            <TabPanel value="Shortlist" sx={{ padding: '20px 0px' }}>
              <TableContainer component={Paper}
                sx={{
                  maxHeight: 'none',
                  overflowX: 'auto',
                  border: 'none',
                  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
                  mb: 3,
                  width: '100%'
                }}>
                <Table sx={{ borderCollapse: 'collapse', minWidth: 650 }}>
                  <TableHead>
                    <TableRow sx={{ fontSize: '16px' }}>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Profile
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Role
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Gender
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        CV (View/Download)
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Action
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody
                    sx={{
                      backgroundColor: 'transparent',
                      '& .MuiTableRow-root': { backgroundColor: 'transparent' },
                    }}
                  >
                    {applicationsData?.length > 0 ? (
                      applicationsData.map((Shortlist: any) => (
                        <TableRow
                          key={Shortlist.id}
                          sx={{ backgroundColor: 'transparent' }}
                        >

                          <TableCell sx={{ fontWeight: '600' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Image
                                alt="image"
                                src={
                                  Shortlist?.user_details_profile_pic &&
                                    !Shortlist.user_details_profile_pic.includes('null')
                                    ? `${env}${Shortlist.user_details_profile_pic}`
                                    : Shortlist?.user_details_gender === 'Male'
                                      ? '/assets/images/avatar/avatar-18.webp'
                                      : '/assets/images/avatar/avatar-5.webp'
                                }
                                // src='/assets/images/avatar/avatar-18.webp'
                                sx={{ width: 60, height: 60, borderRadius: 1 }}
                              />
                              <Link
                                href={paths.applicantProfiles(
                                  Shortlist?.user_details_user_uuid
                                )}
                                underline="none"
                              >
                                <Box sx={{ ml: 2, color: '#808080' }}>
                                  <Typography variant="subtitle1">
                                    {Shortlist?.full_name}
                                  </Typography>
                                </Box>
                              </Link>
                            </Box>
                          </TableCell>
                          <TableCell
                            sx={{ fontWeight: '600', color: '#808080' }}
                          >
                            {Shortlist?.user_details_user_role
                              ? Shortlist?.user_details_user_role
                              : ' '}
                          </TableCell>
                          <TableCell
                            sx={{ fontWeight: '600', color: '#808080' }}
                          >
                            {Shortlist?.user_details_gender ? Shortlist?.user_details_gender : ' '}
                          </TableCell>
                          <TableCell sx={{ fontWeight: '600' }}>
                            <IconButton
                              disabled={!Shortlist?.user_details_cv_url}
                              href={`${env}${Shortlist.user_details_cv_url}`}
                              target="_blank"
                            >
                              <LuEye style={{ width: '20px' }} />
                            </IconButton>
                            <IconButton
                              disabled={!Shortlist?.user_details_cv_url}
                              onClick={() =>
                                exportPDF(
                                  `${env}${Shortlist.user_details_cv_url}`,
                                  `${Shortlist?.full_name}_resume.pdf`
                                )
                              }
                            >
                              <FiDownload style={{ width: '20px' }} />
                            </IconButton>
                          </TableCell>
                          <TableCell
                            sx={{

                              fontWeight: '600',
                            }}
                          >
                            <Box>
                              <IconButton
                                sx={{ padding: '0' }}
                                onClick={(e) =>
                                  handleMenuClick(e, Shortlist.job_applications_application_id)
                                }
                              >
                                <FiMoreVertical
                                  size={24}
                                  style={{ color: '#A6A6A6', cursor: 'pointer' }}
                                />
                              </IconButton>
                              <Menu
                                anchorEl={anchorElMenu}
                                open={Boolean(anchorElMenu)}
                                onClose={handleMenuClose}
                                sx={{
                                  mt: 1,
                                  boxShadow: 'none',
                                  '& .MuiPaper-root': {
                                    bgcolor: '#F1F1F2',
                                    boxShadow: 'none',
                                  },
                                }}
                              >
                                <MenuItem
                                  value="Finalize"
                                  onClick={() => handleMenuSelect('Finalize')}
                                >
                                  Finalize
                                </MenuItem>
                                <MenuItem value="Reject" onClick={() => handleMenuSelect('Reject')}>
                                  Reject
                                </MenuItem>
                              </Menu>
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              height: '50vh',
                              width: '100%',
                            }}
                          >
                            <Typography variant="h6" color="text.secondary">
                              No shortlist applicant found
                            </Typography>
                          </Box>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
                {applicationsData.length > 0 && (
                  <Box sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid #EDF4FB',
                    py: 2,
                    px: 2,
                    position: 'relative'
                  }}>
                    <Typography variant="body2" sx={{ color: '#666666' }}>
                      Page {currentPage} of {pagination}
                    </Typography>
                    <Box sx={{
                      position: 'absolute',
                      left: '50%',
                      transform: 'translateX(-50%)'
                    }}>
                      <Pagination
                        count={pagination}
                        page={currentPage}
                        onChange={handlePageChange}
                        sx={{
                          '& .MuiPaginationItem-root': {
                            backgroundColor: '#f7f7f7',
                            '&:hover': {
                              backgroundColor: '#eaeaea',
                            },
                          },
                          '& .MuiPaginationItem-root.Mui-selected': {
                            backgroundColor: '#F15625',
                            color: '#fff',
                            '&:hover': {
                              backgroundColor: '#d04d20',
                            },
                          },
                          '& .MuiPaginationItem-previousNext': {
                            backgroundColor: '#f7f7f7',
                            color: '#F15625',
                            '&:hover': {
                              backgroundColor: '#eaeaea',
                            },
                          },
                          '& .MuiPaginationItem-previousNext.Mui-selected': {
                            backgroundColor: '#F15625',
                            color: '#fff',
                            '&:hover': {
                              backgroundColor: '#d04d20',
                            },
                          },
                        }}
                      />
                    </Box>
                  </Box>
                )}
              </TableContainer>
            </TabPanel>
            <TabPanel value="Reject" sx={{ padding: '20px 0px' }}>
              <TableContainer component={Paper}
                sx={{
                  maxHeight: 'none',
                  overflowX: 'auto',
                  border: 'none',
                  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
                  mb: 3,
                  width: '100%'
                }}>
                <Table sx={{ borderCollapse: 'collapse', minWidth: 650 }}>
                  <TableHead>
                    <TableRow sx={{ fontSize: '16px' }}>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Profile
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Role
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Gender
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        CV (View/Download)
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Action
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody
                    sx={{
                      backgroundColor: 'transparent',
                      '& .MuiTableRow-root': { backgroundColor: 'transparent' },
                    }}
                  >
                    {applicationsData?.length > 0 ? (
                      applicationsData.map((Reject: any) => (
                        <TableRow
                          key={Reject.id}
                          sx={{ backgroundColor: 'transparent' }}
                        >
                          <TableCell sx={{ fontWeight: '600' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Image
                                alt="image"
                                src={
                                  Reject?.user_details_profile_pic &&
                                    !Reject.user_details_profile_pic.includes('null')
                                    ? `${env}${Reject.user_details_profile_pic}`
                                    : Reject?.user_details_gender === 'Male'
                                      ? '/assets/images/avatar/avatar-18.webp'
                                      : '/assets/images/avatar/avatar-5.webp'
                                }
                                // src='/assets/images/avatar/avatar-18.webp'
                                sx={{ width: 60, height: 60, borderRadius: 1 }}
                              />

                              <Link
                                href={paths.applicantProfiles(Reject?.user_details_user_uuid)}
                                underline="none"
                              >
                                <Box sx={{ ml: 2 }}>
                                  <Typography variant="subtitle1" sx={{ color: '#808080' }}>{Reject?.full_name}</Typography>
                                </Box>
                              </Link>
                            </Box>
                          </TableCell>
                          <TableCell
                            sx={{ fontWeight: '600', color: '#808080' }}
                          >
                            {Reject?.user_details_user_role ? Reject?.user_details_user_role : ' '}
                          </TableCell>
                          <TableCell
                            sx={{ fontWeight: '600', color: '#808080' }}
                          >
                            {Reject?.user_details_gender ? Reject?.user_details_gender : ' '}
                          </TableCell>
                          <TableCell sx={{ fontWeight: '600' }}>
                            <IconButton
                              disabled={!Reject?.user_details_cv_url}
                              href={`${env}${Reject.user_details_cv_url}`}
                              target="_blank"
                            >
                              <LuEye style={{ width: '20px' }} />
                            </IconButton>
                            <IconButton
                              disabled={!Reject?.user_details_cv_url}
                              onClick={() =>
                                exportPDF(
                                  `${env}${Reject.user_details_cv_url}`,
                                  `${Reject?.full_name}_resume.pdf`
                                )
                              }
                            >
                              <FiDownload style={{ width: '20px' }} />
                            </IconButton>
                          </TableCell>
                          <TableCell
                            sx={{

                              fontWeight: '600',
                            }}
                          >
                            <Box>
                              <IconButton
                                sx={{ padding: '0' }}
                                onClick={(e) =>
                                  handleMenuClick(e, Reject.job_applications_application_id)
                                }
                              >
                                <FiMoreVertical
                                  size={24}
                                  style={{ color: '#A6A6A6', cursor: 'pointer' }}
                                />
                              </IconButton>
                              <Menu
                                anchorEl={anchorElMenu}
                                open={Boolean(anchorElMenu)}
                                onClose={handleMenuClose}
                                sx={{
                                  mt: 1,
                                  boxShadow: 'none',
                                  '& .MuiPaper-root': {
                                    bgcolor: '#F1F1F2',
                                    boxShadow: 'none',
                                  },
                                }}
                              >
                                <MenuItem
                                  value="Finalize"
                                  onClick={() => handleMenuSelect('Finalize')}
                                >
                                  Finalize
                                </MenuItem>
                                {/* <MenuItem
                                                                        value="Reject"
                                                                        onClick={() => handleMenuSelect('Reject')}
                                                                    >
                                                                        Reject
                                                                    </MenuItem> */}
                              </Menu>
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              height: '50vh',
                              width: '100%',
                            }}
                          >
                            <Typography variant="h6" color="text.secondary">
                              No rejected applicant found
                            </Typography>
                          </Box>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
                {applicationsData.length > 0 && (
                  <Box sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid #EDF4FB',
                    py: 2,
                    px: 2,
                    position: 'relative'
                  }}>
                    <Typography variant="body2" sx={{ color: '#666666' }}>
                      Page {currentPage} of {pagination}
                    </Typography>
                    <Box sx={{
                      position: 'absolute',
                      left: '50%',
                      transform: 'translateX(-50%)'
                    }}>
                      <Pagination
                        count={pagination}
                        page={currentPage}
                        onChange={handlePageChange}
                        sx={{
                          '& .MuiPaginationItem-root': {
                            backgroundColor: '#f7f7f7',
                            '&:hover': {
                              backgroundColor: '#eaeaea',
                            },
                          },
                          '& .MuiPaginationItem-root.Mui-selected': {
                            backgroundColor: '#F15625',
                            color: '#fff',
                            '&:hover': {
                              backgroundColor: '#d04d20',
                            },
                          },
                          '& .MuiPaginationItem-previousNext': {
                            backgroundColor: '#f7f7f7',
                            color: '#F15625',
                            '&:hover': {
                              backgroundColor: '#eaeaea',
                            },
                          },
                          '& .MuiPaginationItem-previousNext.Mui-selected': {
                            backgroundColor: '#F15625',
                            color: '#fff',
                            '&:hover': {
                              backgroundColor: '#d04d20',
                            },
                          },
                        }}
                      />
                    </Box>
                  </Box>
                )}
              </TableContainer>
            </TabPanel>
            <TabPanel value="Finalize" sx={{ padding: '20px 0px' }}>
              <TableContainer component={Paper} sx={{
                maxHeight: 'none',
                overflowX: 'auto',
                border: 'none',
                boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
                mb: 3,
                width: '100%'
              }}>
                <Table sx={{ minWidth: 650 }}>
                  <TableHead>
                    <TableRow sx={{ fontSize: '16px' }}>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Profile
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Role
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Gender
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        CV (View/Download)
                      </TableCell>
                      <TableCell
                        sx={{ color: '#0C1E5B', backgroundColor: '#EDF4FB' }}
                      >
                        Action
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody
                  >
                    {applicationsData?.length > 0 ? (
                      applicationsData.map((Finalize: any) => (
                        <TableRow
                          key={Finalize.id}
                        >
                          <TableCell sx={{ fontWeight: '600' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Image
                                alt="image"
                                src={
                                  Finalize?.user_details_profile_pic &&
                                    !Finalize.user_details_profile_pic.includes('null')
                                    ? `${env}${Finalize.user_details_profile_pic}`
                                    : Finalize?.user_details_gender === 'Male'
                                      ? '/assets/images/avatar/avatar-18.webp'
                                      : '/assets/images/avatar/avatar-5.webp'
                                }
                                sx={{ width: 60, height: 60, borderRadius: 1 }}
                              />

                              <Link
                                href={paths.applicantProfiles(
                                  Finalize?.user_details_user_uuid
                                )}
                                underline="none"
                              >
                                <Box sx={{ ml: 2 }}>
                                  <Typography variant="subtitle1" sx={{ color: '#808080' }}>{Finalize?.full_name}</Typography>
                                </Box>

                              </Link>
                            </Box>
                          </TableCell>
                          <TableCell
                            sx={{ fontWeight: '600', color: '#808080' }}
                          >
                            {Finalize?.user_details_user_role
                              ? Finalize?.user_details_user_role
                              : ' '}
                          </TableCell>
                          <TableCell
                            sx={{ fontWeight: '600', color: '#808080' }}
                          >
                            {Finalize?.user_details_gender ? Finalize?.user_details_gender : ' '}
                          </TableCell>
                          <TableCell sx={{ fontWeight: '600' }}>
                            <IconButton
                              disabled={!Finalize?.user_details_cv_url}
                              href={`${env}${Finalize.user_details_cv_url}`}
                              target="_blank"
                            >
                              <LuEye style={{ width: '20px' }} />
                            </IconButton>
                            <IconButton
                              disabled={!Finalize?.user_details_cv_url}
                              onClick={() =>
                                exportPDF(
                                  `${env}${Finalize.user_details_cv_url}`,
                                  `${Finalize?.full_name}_resume.pdf`
                                )
                              }
                            >
                              <FiDownload style={{ width: '20px' }} />
                            </IconButton>
                          </TableCell>
                          <TableCell
                            sx={{

                              fontWeight: '600',
                            }}
                          >
                            <Box>
                              <IconButton
                                sx={{ padding: '0' }}
                                onClick={(e) =>
                                  handleMenuClick(e, Finalize.job_applications_application_id)
                                }
                              >
                                <FiMoreVertical
                                  size={24}
                                  style={{ color: '#A6A6A6', cursor: 'pointer' }}
                                />
                              </IconButton>
                              <Menu
                                anchorEl={anchorElMenu}
                                open={Boolean(anchorElMenu)}
                                onClose={handleMenuClose}
                                sx={{
                                  mt: 1,
                                  boxShadow: 'none',
                                  '& .MuiPaper-root': {
                                    bgcolor: '#F1F1F2',
                                    boxShadow: 'none',
                                  },
                                }}
                              >
                                {/* <MenuItem
                                                                        value="Finalize"
                                                                        onClick={() => handleMenuSelect('Finalize')}
                                                                    >
                                                                        Finalize
                                                                    </MenuItem> */}
                                <MenuItem value="Reject" onClick={() => handleMenuSelect('Reject')}>
                                  Reject
                                </MenuItem>
                              </Menu>
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              height: '50vh',
                              width: '100%',
                            }}
                          >
                            <Typography variant="h6" color="text.secondary">
                              No finalize applicant found
                            </Typography>
                          </Box>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
                {applicationsData.length > 0 && (
                  <Box sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid #EDF4FB',
                    py: 2,
                    px: 2,
                    position: 'relative'
                  }}>
                    <Typography variant="body2" sx={{ color: '#666666' }}>
                      Page {currentPage} of {pagination}
                    </Typography>
                    <Box sx={{
                      position: 'absolute',
                      left: '50%',
                      transform: 'translateX(-50%)'
                    }}>
                      <Pagination
                        count={pagination}
                        page={currentPage}
                        onChange={handlePageChange}
                        sx={{
                          '& .MuiPaginationItem-root': {
                            backgroundColor: '#f7f7f7',
                            '&:hover': {
                              backgroundColor: '#eaeaea',
                            },
                          },
                          '& .MuiPaginationItem-root.Mui-selected': {
                            backgroundColor: '#F15625',
                            color: '#fff',
                            '&:hover': {
                              backgroundColor: '#d04d20',
                            },
                          },
                          '& .MuiPaginationItem-previousNext': {
                            backgroundColor: '#f7f7f7',
                            color: '#F15625',
                            '&:hover': {
                              backgroundColor: '#eaeaea',
                            },
                          },
                          '& .MuiPaginationItem-previousNext.Mui-selected': {
                            backgroundColor: '#F15625',
                            color: '#fff',
                            '&:hover': {
                              backgroundColor: '#d04d20',
                            },
                          },
                        }}
                      />
                    </Box>
                  </Box>
                )}
              </TableContainer>
            </TabPanel>
          </TabContext>
        </Box >
      )
      }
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
