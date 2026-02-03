import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import React, { useEffect, useState } from 'react';
import type { IJobProps } from 'src/types/job';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Select, MenuItem, Tooltip } from '@mui/material';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { Image } from 'src/components/image';
import { _jobs } from 'src/_mock';
import Pagination, { paginationClasses } from '@mui/material/Pagination';
import Link from 'next/link';
import { paths } from 'src/routes/paths';
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { LoadingScreen } from 'src/components/loading-screen';
import { fCurrency } from 'src/utils/format-number';
import { Iconify } from 'src/components/iconify';


type Props = {
    job: IJobProps;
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
    jobApplications: any;
    job_application: number;
}
export default function AppliedJobsView() {

    const [jobStatus, setJobStatus] = useState("All");
    const [pagination, setPagination] = useState();
    const [jobsListData, setJobListData] = useState<JobData[]>([]);
    const [appliedDate, setAppliedDate] = useState([]);
    const layoutQuery: Breakpoint = 'md';
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem('Token');
    const [currentPage, setCurrentPage] = useState(1);
    const [jobStaus, setJobStaus] = useState([]);
    const [logoLink, setlogoLink] = useState();

    const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
        setCurrentPage(page);
    };

    useEffect(() => {
        getJobsdata(currentPage, jobStatus);
    }, [currentPage, jobStatus]);

    const getJobsdata = async (page: number, status: string) => {
        setLoading(true);
        try {
            const response = await axios.get(api_route.GetJobyApplicationByJobSeeker, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                    'page_no': page,
                    'application_status': status
                },
            });
            console.log(response.data.pagination.totalPages)
            setJobListData(response.data.data);
            setAppliedDate(response.data.jobDates);
            setlogoLink(response.data.env);
            setJobStaus(response.data.job_status);
            setPagination(response.data.pagination.totalPages || 0);
            setLoading(false);
        } catch (error) {
            console.error(
                'API error:',
                error.response ? error.response.data : error.message
            );
        }
    };

    return (

        loading ? (
            <LoadingScreen />
        ) : (
            <>
                <Box
                    sx={{
                        borderRadius: '5px',
                        padding: '30px',
                        bgcolor: 'white'
                    }}>
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            mb: 3,
                        }}
                    >
                        <Typography variant="h4" sx={{ paddingBottom: '10px', paddingLeft: '15px' }}>Applied Jobs</Typography>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Typography variant="subtitle1" sx={{ mr: 2.5, color: "#000000" }}>
                                Applied Status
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
                                    mr: 8,
                                }}
                            >
                                <MenuItem value="All">All Jobs</MenuItem>
                                <MenuItem value="Progress">Progress</MenuItem>
                                <MenuItem value="Shortlist">Shortlist</MenuItem>
                                <MenuItem value="Finalize">Finalize</MenuItem>
                                <MenuItem value="Reject">Reject</MenuItem>
                            </Select>
                        </Box>
                    </Box>
                    <TableContainer component={Paper} sx={{
                        maxHeight: 'none',
                        overflowX: 'auto',
                        border: 'none',
                        boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
                        mb: 3,
                        width: '100%'
                    }}>
                        <Table aria-label="simple table" sx={{ minWidth: 650 }}>
                            <TableHead>
                                <TableRow>
                                    <TableCell sx={{ width: '35%', backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Job</TableCell>
                                    <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B', paddingLeft: '90px' }}>Date Applied</TableCell>
                                    <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Status</TableCell>
                                    <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B', display: 'flex' ,paddingLeft: '110px'}}>Action</TableCell>
                                    <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}></TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {jobsListData && Array.isArray(jobsListData) && jobsListData.length > 0 ? (
                                    jobsListData.map((jobs, index) => {
                                        console.log(`Index: ${index}`);
                                        const appliedDate = jobs?.jobApplications[0]?.appiled_at
                                            ? new Date(jobs?.jobApplications[0]?.appiled_at)
                                            : null;
                                        const isOlderThan5Days = appliedDate
                                            ? (new Date().getTime() - appliedDate.getTime()) / (1000 * 60 * 60 * 24) >= 10
                                            : false;

                                        return (
                                            <>
                                                <TableRow key={jobs.id} sx={{
                                                    height: 70
                                                }}>
                                                    <TableCell>
                                                        <div style={{ display: 'flex' }}>
                                                            <Link href={paths.job(jobs?.id)} >
                                                                <Image
                                                                    alt={jobs?.company_name}
                                                                    src={logoLink + jobs?.company_logo}
                                                                    sx={{ width: 40, height: 40, borderRadius: 1 }}
                                                                />
                                                            </Link>
                                                            <Stack direction="column" sx={{ paddingLeft: '20px' }}>
                                                                <Stack direction="row" sx={{ display: 'flex', justifyContent: 'space-between', width: '250px' }}>
                                                                    <Box sx={{
                                                                        display: 'flex', justifyContent: 'center', alignItems: 'center'

                                                                    }}>
                                                                        <Link href={paths.job(jobs?.id)} style={{
                                                                            textDecoration: 'none',
                                                                            color: 'inherit',
                                                                        }}
                                                                        > <Box sx={{
                                                                            paddingRight: "10px",
                                                                            '&:hover': {
                                                                                textDecoration: 'underline',
                                                                            },
                                                                        }}>{jobs?.company_name}</Box></Link>
                                                                        <Box
                                                                            sx={{
                                                                                fontWeight: '600',
                                                                                fontSize: '12px',
                                                                                color: jobs?.job_type === 'Full-Time' ? '#26AA43' : (jobs?.job_type === 'Part-Time' ? '#2676D2' : '#9314C6'),
                                                                                backgroundColor: jobs?.job_type == 'Full-Time' ? '#26AA431A' : (jobs?.job_type === 'Part-Time' ? '#E7F0FA' : '#F4E8F9'),
                                                                                display: 'flex',
                                                                                justifyContent: 'center',
                                                                                borderRadius: '20px',
                                                                                width: '70px',
                                                                            }}
                                                                        >
                                                                            {jobs?.job_type}
                                                                        </Box>
                                                                    </Box>
                                                                </Stack>
                                                                {/* <Box sx={{ color: '#4D4D4D', marginRight: '0px' }}>
                                                                    {jobs?.job_description.slice(0, 20)}...
                                                                </Box> */}
                                                                <Box sx={{ marginLeft: '0px', color: '#4D4D4D' }}>
                                                                    {
                                                                        (jobs?.min_salary === 0 || jobs?.max_salary === 0)
                                                                            ? <span style={{ paddingRight: '5px' }}>₹  </span>
                                                                            : <>
                                                                                <span style={{ paddingRight: '5px' }}>₹</span>{fCurrency(jobs?.max_salary)} -
                                                                                {fCurrency(jobs?.min_salary)}/month
                                                                            </>
                                                                    }
                                                                </Box>
                                                            </Stack>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell sx={{ color: '#666666', paddingLeft: '90px' }}>
                                                        {jobs?.jobApplications[0]?.appiled_at ? new Date(jobs?.jobApplications[0]?.appiled_at).toLocaleDateString("en-GB", {
                                                            day: "2-digit",
                                                            month: "short",
                                                            year: "numeric",
                                                        }) : ''}
                                                    </TableCell>
                                                    <TableCell>
                                                        <Box
                                                            sx={{
                                                                backgroundColor:
                                                                    jobs?.jobApplications[0].application_status === 'Progress'
                                                                        ? '#fff4ed'
                                                                        : jobs?.jobApplications[0].application_status === 'Reject'
                                                                            ? '#E051511A'
                                                                            : jobs?.jobApplications[0].application_status === 'Shortlist'
                                                                                ? '#e7f0fa'
                                                                                : jobs?.jobApplications[0].application_status === 'Finalize'
                                                                                    ? '#26AA431A'
                                                                                    : 'transparent',
                                                                color:
                                                                    jobs?.jobApplications[0].application_status === 'Progress'
                                                                        ? '#FD9047'
                                                                        : jobs?.jobApplications[0].application_status === 'Reject'
                                                                            ? '#E05151'
                                                                            : jobs?.jobApplications[0].application_status === 'Shortlist'
                                                                                ? '#2676d2'
                                                                                : jobs?.jobApplications[0].application_status === 'Finalize'
                                                                                    ? '#26AA43'
                                                                                    : '#000',
                                                                fontWeight: '700',
                                                                display: 'flex',
                                                                justifyContent: 'center',
                                                                borderRadius: '20px',
                                                                width: '75px',
                                                                padding: '1px'
                                                            }}
                                                        >
                                                            {/* {jobStaus[index]} */}
                                                            {jobs?.jobApplications[0].application_status}
                                                        </Box>
                                                    </TableCell>
                                                    <TableCell sx={{paddingLeft: '100px'}}>
                                                        <Box sx={{ display: 'flex', alignItems: 'center'}}>
                                                            <Link href={paths.job(jobs?.id)}>
                                                                <Button
                                                                    variant="contained"
                                                                    sx={{
                                                                        background: 'rgba(241, 86, 37, 0.1)',
                                                                        color: '#F15625',
                                                                        mx: 1,
                                                                        width: '90%',
                                                                        '&:hover': {
                                                                            background: '#F15625',
                                                                            color: 'white',
                                                                        },
                                                                    }}
                                                                >
                                                                    View Details
                                                                </Button>
                                                            </Link>

                                                        </Box>
                                                    </TableCell>
                                                    <TableCell>
                                                        {isOlderThan5Days ? (
                                                            <Tooltip
                                                                title="It has been over 10 days since you applied for this job. Consider exploring other opportunities." arrow>
                                                                <Iconify icon="mdi:alert-circle" color="red" style={{ cursor: 'pointer', marginLeft: '8px' }} />
                                                            </Tooltip>
                                                        ) : null
                                                        }
                                                    </TableCell>
                                                </TableRow>
                                            </>
                                        );
                                    }
                                    )


                                )
                                    :
                                    (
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
                                    )
                                }
                            </TableBody>
                        </Table>
                        {jobsListData && Array.isArray(jobsListData) && jobsListData.length > 0 && (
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
                </Box >

                <Dashboardfooter layoutQuery={layoutQuery} />
            </>
        )

    );
}
