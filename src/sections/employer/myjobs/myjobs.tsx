"use client";
import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Select, MenuItem, Menu, Grid, IconButton } from '@mui/material';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Pagination, { paginationClasses } from '@mui/material/Pagination';
import Link from 'next/link';
import { paths } from 'src/routes/paths';
import { _jobs } from 'src/_mock';
import { _jobTitles } from 'src/_mock/assets';
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import { FiDownload, FiMail, FiMoreVertical } from 'react-icons/fi';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { LoadingScreen } from 'src/components/loading-screen';

interface JobData {
    job_title: string;
    id: number;
    job_type: string;
    days_remaining: number;
    status: string;
    applications_count: number;
    job_valid_days: number;
    job_application: number;
    jobApplications: any;
}


export default function MyJobs() {

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const token = localStorage.getItem('Token');
    const [jobsData, setJobsData] = useState<JobData[]>([]);
    const [pagination, setPagination] = useState();
    const [loading, setLoading] = useState(false);

    const layoutQuery: Breakpoint = 'md';
    const rowsPerPage = 4;
    const [jobStatus, setJobStatus] = useState('All');
    const [page, setPage] = useState(1);
    const [jobid, setJobId] = useState();
    const applications = [768, 185, 78, 75, 154, 22, 43, 65];
    // const remainingDays = [24, 15, 7, 30, 2, 9, 14, 10];
    const statuses = ['Active', 'Active', 'Inactive', 'Active'];

    const totalPages = Math.ceil(_jobTitles.length / rowsPerPage);

    const displayedJobs = _jobTitles.slice((page - 1) * rowsPerPage, page * rowsPerPage);

    // const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    //     setPage(value);
    // };

    const handleMenuClick = (event: React.MouseEvent<HTMLButtonElement>, job_id: any) => {
        setAnchorEl(event.currentTarget);
        setJobId(job_id);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
        setCurrentPage(page);
    };


    useEffect(() => {

        getJobsdata(currentPage, jobStatus);
    }, [currentPage, jobStatus]);

    const getJobsdata = async (page: number, status: string) => {
        setLoading(true);
        try {
            const response = await axios.get(api_route.GetJobsByCompanyID, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                    'page_no': page,
                    'status': status
                },
            });
            console.log(response.data.pagination.totalPages)
            setJobsData(response.data.data);
            setPagination(response.data.pagination.totalPages);
            setLoading(false);
        } catch (error) {
            console.error(
                'API error:',
                error.response ? error.response.data : error.message
            );
        }
    };

    const handleUpdateStatus = async (status: string) => {
        const data = {
            'status': status,
            'id': jobid
        }
        try {
            const response = await axios.post(api_route.UpdateJobStatus, data, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                },
            });
            getJobsdata(currentPage, jobStatus);
        } catch (error) {
            console.error(
                'API error:',
                error.response ? error.response.data : error.message
            );
        }
    }

    return (
        <>
            {loading ? (
                <LoadingScreen />
            ) : (
                <>
                    <Box
                        sx={{
                            minHeight: '69vh',
                            overflowX: 'auto',
                            borderRadius: '5px',
                            padding: { xs: '15px', md: '30px' },
                            bgcolor: 'white'
                        }}>
                        <Box
                            sx={{
                                flex: 1,
                            }}
                        ></Box>
                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: { xs: 'column', md: 'row' },
                                justifyContent: "space-between",
                                alignItems: { xs: 'flex-start', md: "center" },
                                mb: 3,
                                gap: { xs: 2, md: 0 }
                            }}
                        >
                            <Typography variant="h4" sx={{ ml: { xs: 0, md: 2 } }}>
                                My Jobs
                            </Typography>
                            <Box sx={{ display: "flex", alignItems: "center", width: { xs: '100%', md: 'auto' } }}>
                                <Typography variant="subtitle1" sx={{ mr: 2.5, color: "#000000" }}>
                                    Job Status
                                </Typography>
                                <Select
                                    value={jobStatus}
                                    onChange={(e) => {
                                        setJobStatus(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                    sx={{
                                        minWidth: 100,
                                        height: 35,
                                        backgroundColor: "white",
                                        borderRadius: 0,
                                        color: '#4D4D4D',
                                        mr: { xs: 0, md: 8 },
                                        width: { xs: '100%', md: 'auto' }
                                    }}
                                >
                                    <MenuItem value="All">All Jobs</MenuItem>
                                    <MenuItem value="Active">Active</MenuItem>
                                    <MenuItem value="InActive">InActive</MenuItem>
                                    <MenuItem value="Expired">Expired</MenuItem>
                                </Select>
                            </Box>
                        </Box>

                        <TableContainer
                            component={Paper}
                            sx={{
                                maxHeight: 'none',
                                overflowX: 'auto',
                                border: 'none',
                                boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
                                mb: 3,
                                width: '100%'
                            }}
                        >
                            <Table aria-label="simple table" sx={{ minWidth: 650 }}>
                                <TableHead>
                                    <TableRow sx={{ backgroundColor: '#EDF4FB' }}>
                                        <TableCell style={{ width: '35%', background: '#EDF4FB', color: "#0C1E5B" }}>Job</TableCell>
                                        <TableCell style={{ width: '20%', background: '#EDF4FB' }} sx={{ pl: { xs: 1, md: 3 }, color: "#0C1E5B" }}>Applications</TableCell>
                                        <TableCell style={{ width: '20%', background: '#EDF4FB' }} sx={{ pl: { xs: 1, md: 12 }, color: "#0C1E5B" }}>Status</TableCell>
                                        <TableCell style={{ width: '25%', background: '#EDF4FB' }} sx={{ pl: { xs: 1, md: 2 }, color: "#0C1E5B" }}>Action</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {jobsData.length > 0 ? (
                                        jobsData.map((jobTitle, index) => {
                                            const isExpired = jobTitle?.status === 'Expired';
                                            const isInactive = jobTitle?.status === 'InActive';
                                            return (
                                                <TableRow key={index} sx={{ height: 70 }}>
                                                    <TableCell>
                                                        <Stack direction="column">
                                                            <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap">
                                                                <Typography variant="body1" sx={{ wordBreak: 'break-word' }}>{jobTitle?.job_title}</Typography>
                                                                <Box
                                                                    sx={{
                                                                        fontWeight: '600',
                                                                        fontSize: '12px',
                                                                        color: jobTitle?.job_type === 'Full-Time' ? '#26AA43' : (jobTitle?.job_type === 'Part-Time' ? '#2676D2' : '#9314C6'),
                                                                        backgroundColor: jobTitle?.job_type == 'Full-Time' ? '#26AA431A' : (jobTitle?.job_type === 'Part-Time' ? '#E7F0FA' : '#F4E8F9'),
                                                                        display: 'flex',
                                                                        justifyContent: 'center',
                                                                        borderRadius: '20px',
                                                                        width: '70px',
                                                                        flexShrink: 0
                                                                    }}
                                                                >
                                                                    {jobTitle?.job_type}
                                                                </Box>
                                                            </Stack>
                                                            <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
                                                                {jobTitle?.job_type} · {jobTitle?.job_valid_days} days remaining
                                                            </Typography>
                                                        </Stack>
                                                    </TableCell>
                                                    <TableCell sx={{ pl: { xs: 1, md: 3 } }}>{jobTitle?.jobApplications.length || 0} Applications</TableCell>
                                                    <TableCell sx={{ pl: { xs: 1, md: 12 } }}>
                                                        <Box
                                                            sx={{
                                                                fontWeight: '700',
                                                                color: isExpired ? '#E05151' : isInactive ? '#FD9047' : '#26AA43',
                                                                backgroundColor: isExpired ? '#E051511A' : isInactive ? ' #FFF4ED' : '#26AA431A',
                                                                display: 'flex',
                                                                justifyContent: 'center',
                                                                borderRadius: '20px',
                                                                width: '75px',
                                                                padding: '1px'
                                                            }}
                                                        >
                                                            {jobTitle?.status}
                                                        </Box>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Box sx={{ 
                                                            display: 'flex', 
                                                            alignItems: 'center', 
                                                            gap: 1,
                                                            justifyContent: 'start'
                                                        }}>
                                                            <Link href={paths.jobApplication(jobTitle?.id)}>
                                                                <Button
                                                                    variant="contained"
                                                                    sx={{
                                                                        background: '#F1562533',
                                                                        color: '#FA541C',
                                                                        '&:hover': {
                                                                            backgroundColor: '#FA541C',
                                                                            color: '#FFFFFF',
                                                                        },
                                                                        whiteSpace: 'nowrap',
                                                                        minWidth: 'auto',
                                                                        px: 2
                                                                    }}
                                                                >
                                                                    View Applications
                                                                </Button>
                                                            </Link>
                                                            {!isExpired &&
                                                                <IconButton onClick={(e) => handleMenuClick(e, jobTitle.id)}>
                                                                    <FiMoreVertical size={24} style={{ color: "#A6A6A6", cursor: "pointer" }} />
                                                                </IconButton>
                                                            }
                                                        </Box>
                                                    </TableCell>
                                                </TableRow>
                                            )
                                        })
                                    ) : (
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
                                                        No Records Found
                                                    </Typography>
                                                </Box>

                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                            <Menu
                                anchorEl={anchorEl}
                                open={Boolean(anchorEl)}
                                onClose={handleMenuClose}
                                sx={{ mt: 1 }}
                            >
                                <Link href={paths.job(jobid)} style={{ textDecoration: 'none', color: 'inherit' }}>
                                    <MenuItem>
                                        <img src="assets/images/myjobsicon/view.svg" style={{ marginRight: "10px" }} alt="view" />
                                        View Details
                                    </MenuItem>
                                </Link>
                                <MenuItem onClick={() => handleUpdateStatus('InActive')}>

                                    <img src="assets/images/myjobsicon/expire.svg" style={{ marginRight: "10px", marginLeft: "1px" }} alt="expire" />
                                    Mark it Inactive
                                </MenuItem>
                            </Menu>
                            {jobsData && Array.isArray(jobsData) && jobsData.length > 0 && (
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
                    </Box>

                    <Dashboardfooter layoutQuery={layoutQuery} />
                </>
            )}
        </>
    );
}
