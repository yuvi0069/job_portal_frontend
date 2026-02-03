import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Dialog, IconButton, DialogActions, Snackbar, Alert, DialogContentText } from '@mui/material';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { Image } from 'src/components/image';
import Pagination, { paginationClasses } from '@mui/material/Pagination';
import { useJobsContext } from 'src/context/jobs-provider';
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import { _jobs } from 'src/_mock';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { DialogTitle } from '@mui/material';
import { DialogContent } from '@mui/material';
import { useRouter } from "src/routes/hooks/use-router";
import { LoadingScreen } from 'src/components/loading-screen';
import { fCurrency } from 'src/utils/format-number';
import Link from 'next/link';
import { paths } from 'src/routes/paths';

const daysRemaining = [4, 10, 0, 15];
const statuses = ['Active', 'Active', 'Inactive', 'Active'];
const actions = ['Apply Now', 'Apply Now', 'Deadline Expired', 'Apply Now'];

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

export default function FavouriteJobsView() {
    const token = localStorage.getItem('Token');
    const layoutQuery: Breakpoint = 'md';
    // const { favouriteJobs } = useJobsContext();
    // const [jobsList, setJobsList] = useState([...favouriteJobs]);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [pagination, setPagination] = useState();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [favoriteJobs, setFavoriteJobs] = useState<JobAlertData[]>([]);
    const [jobid, setJobId] = useState();
    const [uuid, setUUID] = useState();
    const router = useRouter();
    const [logoLink, setlogoLink] = useState();

    console.log(favoriteJobs)

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success' as 'success' | 'error' | 'info' | 'warning',
    });

    useEffect(() => {
        getJobsFavouriteList(currentPage);
    }, [currentPage]);

    const getJobsFavouriteList = async (page: number) => {
        setLoading(true);
        try {
            const response = await axios.get(api_route.GetJobToFavourite, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                    'page_no': page,

                },
            });
            console.log(response?.data?.pagination?.totalPages)
            setFavoriteJobs(response?.data?.data);
            setlogoLink(response.data.env);

            console.log(response.data.data);
            setPagination(response?.data?.pagination?.totalPages || 0);
            setLoading(false);
        } catch (error) {
            console.error(
                'API error:',
                error.response ? error.response.data : error.message
            );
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

            if (response.data.status == true) {
                setSnackbar({
                    open: true,
                    message: 'Removed from favourite',
                    severity: 'success',
                });
                getJobsFavouriteList(currentPage);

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

        setIsDialogOpen(false);
    };

    const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
        setCurrentPage(page);
    };


    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const handleApplyNow = (id: any, uuid: any) => {
        setIsDialogOpen(true);
        setJobId(id)
        setUUID(uuid)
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

    return (
        loading ? (
            <LoadingScreen />
        ) : (
            <>
                <Box
                    sx={{
                        borderRadius: '5px',
                        padding: '30px',
                        bgcolor: 'white',
                    }}
                >
                    <Typography variant="h4" sx={{ paddingBottom: '34px', paddingLeft: '15px' }}>
                        Favorite Jobs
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
                                    <TableCell style={{ width: '55%', backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>
                                        Job
                                    </TableCell>
                                    <TableCell style={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>
                                    </TableCell>
                                    <TableCell style={{ width: '10%', backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>
                                    </TableCell>
                                    <TableCell style={{ backgroundColor: '#EDF4FB', color: '#0C1E5B', paddingLeft: '26px' }}>
                                        Action
                                    </TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {favoriteJobs && Array.isArray(favoriteJobs) && favoriteJobs?.length > 0 ? (
                                    favoriteJobs?.map((job: any, index: any) => {
                                        const isExpired = job?.status === 'Expired';
                                        const isInactive = job?.status === 'InActive';
                                        return (
                                            <TableRow
                                                key={job.id}
                                                sx={{ height: 70 }}>
                                                <TableCell>
                                                    <div style={{ display: 'flex', alignItems: 'center' }}>
                                                        <Link href={paths.job(job?.id)} >
                                                            <Image
                                                                alt={job.company_name}
                                                                src={logoLink + job.company_logo}
                                                                sx={{ width: 40, height: 40, borderRadius: 1 }}
                                                            />
                                                        </Link>
                                                        <Stack direction="row">
                                                            <Stack direction="column" sx={{ paddingLeft: '20px' }}>
                                                                <Stack
                                                                    direction="row"
                                                                    alignItems="center"
                                                                    spacing={1}
                                                                >
                                                                    <Box sx={{
                                                                        display: 'flex', justifyContent: 'center', alignItems: 'center'

                                                                    }}>
                                                                        <Link href={paths.job(job?.id)} style={{
                                                                            textDecoration: 'none',
                                                                            color: 'inherit',
                                                                        }}
                                                                        ><Box sx={{
                                                                            paddingRight: "10px",
                                                                            '&:hover': {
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
                                                                </Stack>
                                                                <Stack
                                                                    direction="row"
                                                                    sx={{
                                                                        display: 'flex',
                                                                        justifyContent: 'space-between',
                                                                        width: '250px',
                                                                    }}
                                                                >
                                                                    <Box sx={{ color: '#4D4D4D' }}>{job.city}, {job.state}</Box>

                                                                </Stack>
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
                                                        <Stack>
                                                            <Box
                                                                sx={{
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    alignContent: 'center',
                                                                    paddingLeft: '30px'
                                                                }}
                                                            >
                                                                <Box
                                                                    sx={{
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        alignContent: 'center',
                                                                        paddingRight: '5px',
                                                                    }}
                                                                >
                                                                    <img
                                                                        src={
                                                                            job.job_valid_days === null
                                                                                ? "/assets/images/favouriteicon/jobexpired.svg"
                                                                                : "/assets/images/favouriteicon/daysremainingicon.svg"
                                                                        }
                                                                        style={{
                                                                            width: '12px',
                                                                            height: '12px',
                                                                        }}
                                                                        alt={isInactive ? 'Job Expired' : 'Days Remaining'}
                                                                    />
                                                                </Box>
                                                                <Box>
                                                                    <Typography
                                                                        sx={{
                                                                            fontSize: '14px',
                                                                            color: isInactive ? '#E05151' : '#4D4D4D',
                                                                        }}
                                                                    >
                                                                        {job.job_valid_days === null ? 'Expired' : `${job.job_valid_days} Days Remaining`}
                                                                    </Typography>
                                                                </Box>
                                                            </Box>
                                                        </Stack>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                </TableCell>
                                                <TableCell>
                                                    <Box
                                                        sx={{ display: 'flex', justifyContent: 'end', cursor: 'pointer' }}
                                                    >
                                                        <img
                                                            src="/assets/images/favouriteicon/favIcon.svg"
                                                            alt="Remove from favorites"
                                                            onClick={() => handleRemoveJob(job?.id)}
                                                        />
                                                    </Box>
                                                </TableCell>
                                                <TableCell>
                                                    <Button
                                                        variant="contained"
                                                        sx={{
                                                            background: isInactive ? 'rgba(224, 224, 224, 0.1)' : 'rgba(241, 86, 37, 0.1)',
                                                            color: isInactive ? '#B0B0B0' : '#F15625',
                                                            mx: 1,
                                                            width: '50%',
                                                            '&:hover': {
                                                                background: isInactive ? 'rgba(224, 224, 224, 0.1)' : '#F15625',
                                                                color: isInactive ? '#B0B0B0' : 'white',
                                                            },
                                                        }}
                                                        disabled={isInactive}
                                                        onClick={() => handleApplyNow(job.id, job.user_uuid)}
                                                    >
                                                        Apply Now
                                                    </Button>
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
                                                    No Favourite Jobs Found
                                                </Typography>
                                            </Box>

                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                        { favoriteJobs && Array.isArray(favoriteJobs) && favoriteJobs.length > 0 && (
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
