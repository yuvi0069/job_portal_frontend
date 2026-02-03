import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Table, TableBody, TableCell, TableContainer, TableRow, Paper, TableHead, Dialog, DialogTitle, IconButton, DialogContent, DialogContentText, DialogActions, Snackbar, Alert } from '@mui/material';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { Image } from 'src/components/image';
import { _jobs } from 'src/_mock';
import Pagination, { paginationClasses } from '@mui/material/Pagination';
import { useJobsContext } from 'src/context/jobs-provider';
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { LoadingScreen } from 'src/components/loading-screen';
import { useRouter } from "src/routes/hooks/use-router";
import { fCurrency } from 'src/utils/format-number';
import { paths } from 'src/routes/paths';
import Link from 'next/link';

const daysRemaining = [4, 10];
const statuses = ['Active', 'Active', 'Inactive', 'Active'];

interface JobAlertData {
    job_title: string;
    company_name: string;
    company_logo: string;
    id: number;
    job_type: string;
    city: string;
    state: string;
    job_description: string;
    days_remaining: number;
    status: string;
    applications_count: number;
    job_valid_days: number;
    max_salary: number;
    min_salary: number;
    job_application: number;
    job_role: string;
    user_uuid: string;
}

export default function JobsAlertView() {
    const layoutQuery: Breakpoint = 'md';
    const [alertsJobs, setAlertsJobs] = useState<JobAlertData[]>([]);
    const [pagination, setPagination] = useState();
    const [uuid, setUUID] = useState();
    const router = useRouter();
    const { addJobToFavourite } = useJobsContext();
    const [jobid, setJobId] = useState();
    // const handleAddToFavourite = (job: any) => {
    //     addJobToFavourite(job);
    //     // setAlertsJobs((prevJobs) => prevJobs.filter((j) => j.company.logo !== job.company.logo));
    // };
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success' as 'success' | 'error' | 'info' | 'warning',
    });
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem('Token');
    const [logoLink, setlogoLink] = useState();
    const [currentPage, setCurrentPage] = useState(1);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const type = localStorage.getItem('LoginType');
    // const [isFavourite, setIsFavourite] = useState(job?.favourite ?? false);
    const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
        setCurrentPage(page);
    };

    const handleApplyNow = (id: any, uuid: any) => {
        setIsDialogOpen(true);
        setJobId(id)
        setUUID(uuid)
    };

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    useEffect(() => {
        getJobsAlertList(currentPage);
    }, [currentPage]);

    const getJobsAlertList = async (page: number) => {
        setLoading(true);
        try {
            const response = await axios.get(api_route.GetJobAlertByJobSeekerRole, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                    'page_no': page,

                },
            });
            console.log(response.data.pagination.totalPages)
            setAlertsJobs(response.data.data)
            setlogoLink(response.data.env);
            setPagination(response.data.pagination.totalPages || 0);
            setLoading(false);
        } catch (error) {
            console.error(
                'API error:',
                error.response ? error.response.data : error.message
            );
        }
    };



    const handleAddToFavourite = async (id: number) => {
        // addJobToFavourite(job);
        try {
            const formdata = {
                'job_id': id,
            }
            const response = await axios.post(api_route.PostJobToFavourite, formdata, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                },
            });
            console.log(response.data.status);

            if (response.data.status == true) {
                getJobsAlertList(currentPage);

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
                message: error.data.message,
                severity: 'error',
            });
        }

        setIsDialogOpen(false);
    };


    const handleConfirmApply = async () => {
        try {
            const formdata = {
                'job_id': jobid,
                'client_user_uuid': uuid
            }
            const response = await axios.post(api_route.ApplyJob, formdata, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                },
            });
            console.log(response.data.status);

            if (response.data.status == true) {
                setSnackbar({
                    open: true,
                    message: response.data.message,
                    severity: 'success',
                });
                setTimeout(() => {
                    router.push('/appliedJobs')
                }, 3000);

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
                message: error.data.message,
                severity: 'error',
            });
        }

        setIsDialogOpen(false);
    };

    const onRemoveFromFavourite = async (id: number) => {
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
                getJobsAlertList(currentPage);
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
        loading ? (
            <LoadingScreen />
        ) : (
            <>
                <Box sx={{
                    borderRadius: '5px',
                    padding: '30px',
                    bgcolor: 'white',
                    height: alertsJobs && Array.isArray(alertsJobs) && alertsJobs.length === 0 ? '69vh' : 'auto',
                }}>
                    <Typography variant="h4" sx={{ paddingBottom: '34px', paddingLeft: '15px' }}>
                        Job Alerts <span style={{ fontSize: '14px', color: '#AEAEAE' }}>({Array.isArray(alertsJobs) && alertsJobs.length > 0 ? alertsJobs.length : 0})</span>
                    </Typography>
                    <TableContainer component={Paper}
                        sx={{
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
                                    <TableCell style={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>
                                        Job
                                    </TableCell>
                                    <TableCell style={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>
                                        Job Role
                                    </TableCell>
                                    <TableCell style={{ backgroundColor: '#EDF4FB', color: '#0C1E5B', paddingLeft: '25px' }}>
                                        Days Remaining
                                    </TableCell>
                                    <TableCell style={{ width: "20%", backgroundColor: '#EDF4FB', color: '#0C1E5B', paddingLeft: '25px' }}>
                                        Action
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {alertsJobs && Array.isArray(alertsJobs) && alertsJobs.length > 0 ? (
                                    alertsJobs.map((job, index) => {
                                        const isExpired = statuses[index % statuses.length] === 'Expired';
                                        return (
                                            <TableRow key={job.id} sx={{ height: 70 }}>
                                                <TableCell>
                                                    <div style={{ display: 'flex', alignItems: 'center' }}>
                                                        <Link href={paths.job(job?.id)} >
                                                            <Image
                                                                alt={job.company_name}
                                                                src={logoLink + job.company_logo}
                                                                sx={{ width: 40, height: 40, borderRadius: 1 }}
                                                            /></Link>

                                                        <Stack direction="row" sx={{ width: "250px" }}>
                                                            <Stack direction="column" sx={{ paddingLeft: '20px' }}>
                                                                <Stack direction="row" alignItems="center" spacing={1}>
                                                                    <Box sx={{
                                                                        display: 'flex', justifyContent: 'center', alignItems: 'center'

                                                                    }}>
                                                                        <Link href={paths.job(job?.id)} style={{
                                                                            textDecoration: 'none',
                                                                            color: 'inherit',
                                                                        }}
                                                                        ><Box sx={{
                                                                            paddingRight: "10px", '&:hover': {
                                                                                textDecoration: 'underline',
                                                                            },
                                                                        }}>{job.company_name}</Box></Link>
                                                                        <Box
                                                                            sx={{
                                                                                fontWeight: '600',
                                                                                fontSize: '12px',
                                                                                color: job?.job_type === 'Full-Time' ? '#26AA43' : (job?.job_type === 'Part-Time' ? '#2676D2' : '#9314C6'),
                                                                                backgroundColor: job?.job_type == 'Full-Time' ? '#26AA431A' : (job?.job_type === 'Part-Time' ? '#E7F0FA' : '#F4E8F9'),
                                                                                display: 'flex',
                                                                                justifyContent: 'center',
                                                                                borderRadius: '20px',
                                                                                width: '70px',
                                                                            }}
                                                                        >
                                                                            {job.job_type}
                                                                        </Box>
                                                                    </Box>
                                                                    {/* <img
                                                src="/assets/images/employer/jobtype/fulltime.svg"
                                                alt="Full-Time"
                                                style={{ height: '24px' }}
                                            /> */}
                                                                </Stack>
                                                                <Box sx={{ color: '#4D4D4D' }}>{job.city} , {job.state}</Box>
                                                                <Box sx={{ color: '#4D4D4D' }}>
                                                                    {
                                                                        (job?.min_salary === 0 || job?.max_salary === 0)
                                                                            ? <span style={{ paddingRight: '5px' }}>₹  </span>
                                                                            : <>
                                                                                <span style={{ paddingRight: '5px' }}>₹</span>{fCurrency(job?.max_salary)} -
                                                                                {fCurrency(job?.min_salary)}/month
                                                                            </>
                                                                    }
                                                                </Box>
                                                            </Stack>
                                                        </Stack>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Box >
                                                        <Box>{job.job_role}</Box>
                                                    </Box>
                                                </TableCell>
                                                <TableCell>
                                                    <Stack sx={{ paddingLeft: '10px' }}>
                                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                            <Box
                                                                sx={{
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    paddingRight: '5px',
                                                                }}
                                                            >
                                                                <img
                                                                    src="/assets/images/favouriteicon/daysremainingicon.svg"
                                                                    style={{ width: '12px', height: '12px' }}
                                                                    alt="Days Remaining"
                                                                />
                                                            </Box>
                                                            <Box>
                                                                <Typography sx={{ fontSize: '14px', color: '#4D4D4D' }}>
                                                                    {`${job.job_valid_days} Days Remaining`}
                                                                </Typography>
                                                            </Box>
                                                        </Box>
                                                    </Stack>

                                                </TableCell>
                                                <TableCell>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                        {/* <Box>
                                                            <img
                                                                src="/assets/images/favouriteicon/jobsalerticon.svg"
                                                                onClick={() => handleAddToFavourite(job?.id)}
                                                                style={{ cursor: 'pointer' }}
                                                            />
                                                        </Box> */}
                                                        {/* {type === 'JobSeeker' && (
                                                            <Box sx={{ display: 'flex', justifyContent: 'end', cursor: 'pointer' }}>
                                                                {isFavourite ? (
                                                                    <img
                                                                        src="/assets/images/favouriteicon/favIcon.svg"
                                                                        alt="Remove from favorites"
                                                                        onClick={() => {
                                                                            setIsFavourite(false);
                                                                            onRemoveFromFavourite(job.id);
                                                                        }}
                                                                        style={{ cursor: 'pointer' }}
                                                                    />
                                                                ) : (
                                                                    <img
                                                                        src="/assets/images/favouriteicon/jobsalerticon.svg"
                                                                        alt="Add to favorites"
                                                                        onClick={() => {
                                                                            setIsFavourite(true);
                                                                            handleAddToFavourite(job.id);
                                                                        }}
                                                                        style={{ cursor: 'pointer' }}
                                                                    />
                                                                )}
                                                            </Box>
                                                        )} */}
                                                        <Button
                                                            variant="contained"
                                                            sx={{
                                                                background: 'rgba(241, 86, 37, 0.1)',
                                                                color: '#F15625',
                                                                mx: 1,
                                                                width: '60%',
                                                                '&:hover': {
                                                                    background: '#F15625',
                                                                    color: 'white',
                                                                },
                                                            }}
                                                            onClick={() => handleApplyNow(job.id, job.user_uuid)}
                                                        >
                                                            Apply Now
                                                        </Button>
                                                    </Box>
                                                </TableCell>
                                            </TableRow>
                                        );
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
                                                    No Jobs Alert Found
                                                </Typography>
                                            </Box>

                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                        {alertsJobs && Array.isArray(alertsJobs) && alertsJobs.length > 0 && (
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
                <Dialog open={isDialogOpen} PaperProps={{
                    style: { width: '500px' },
                }} onClose={() => setIsDialogOpen(false)}>
                    <DialogTitle>Confirm Application
                        <IconButton
                            aria-label="close"
                            onClick={() => setIsDialogOpen(false)}
                            sx={{
                                position: 'absolute',
                                right: 25,
                                top: 18,
                                backgroundColor: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '16px',
                                fontWeight: 'bold',
                            }}
                        >
                            X
                        </IconButton>
                    </DialogTitle>
                    <DialogContent>
                        <DialogContentText>
                            Are you sure you want to apply for this job?
                        </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setIsDialogOpen(false)} color="inherit">Cancel</Button>
                        <Button onClick={handleConfirmApply} color="primary">Yes</Button>
                    </DialogActions>
                </Dialog>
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
            </>)
    );
}
