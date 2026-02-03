import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Link from 'next/link';
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import { _jobTitles, _tags, JOB_BENEFIT_OPTIONS } from 'src/_mock';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, TextField, InputAdornment, IconButton, MenuItem, Menu, Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Snackbar, Alert } from '@mui/material';
import { Image } from 'src/components/image';
import { _jobs } from 'src/_mock';
import { paths } from 'src/routes/paths';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import { FiEdit3, FiMoreVertical, FiPhone } from "react-icons/fi";
import Pagination, { paginationClasses } from '@mui/material/Pagination';
import SearchIcon from "@mui/icons-material/Search";
import { api_route } from 'src/api/api';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { LoadingScreen } from 'src/components/loading-screen';
import { AiOutlineDelete } from 'react-icons/ai';
import { FaUndoAlt } from "react-icons/fa";

import { CgEye } from "react-icons/cg";


export default function EmployerView() {
    const layoutQuery: Breakpoint = 'md';

    const [currentPage, setCurrentPage] = useState(1);
    const [fetchedCompany, setFetchedCompany] = useState([])
    const [logoLink, setlogoLink] = useState();
    const [pagination, setPagination] = useState();
    const [filter, setFilter] = useState('');
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem('Admin Token')
    const [alertDialogOpen, setAlertDialogOpen] = useState(false);
    const [deleteEmployer, setDeleteEmployer] = useState(null);
    const [dialogAction, setDialogAction] = useState('Delete');
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success' as 'success' | 'error' | 'info' | 'warning',
    });
    const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
        setCurrentPage(page);
    };

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const hadleOpenDelete = (data: any, value: string) => {
        setDeleteEmployer(data)
        console.log(data);
        setDialogAction(value);
        setAlertDialogOpen(true);
        // handleFormSubmit(data)
    }

    const handleDelete = () => {
        // console.log(data);
        handleFormSubmit(deleteEmployer)
    }

    const handleFormSubmit = async (data: any) => {
        console.log('Form Data', data?.clientUser_user_uuid)
        try {

            const ClientAccountID = {
                'user_uuid': data?.clientUser_user_uuid,
                'filter': dialogAction
            }
            const response = await axios.post(api_route.AdminClientDelete, ClientAccountID, {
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
            setAlertDialogOpen(false);
            getJobsdata(currentPage);
        }

        // handleAddEducationClose();
        catch (error: any) {
            setSnackbar({
                open: true,
                message: error.response.data.message,
                severity: 'error',
            });
            console.error('Error saving education:', error.response ? error.response.data : error.message);
        }
    }

    useEffect(() => {
        getJobsdata(currentPage);
    }, [currentPage, filter]);

    const getJobsdata = async (page: any) => {
        setLoading(true);
        try {

            const response = await axios.get(api_route.GetAllCompanyProfile, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                    page_no: page,
                    filter: filter,
                },
            });
            console.log(response.data.pagination.totalPages)
            setFetchedCompany(response.data.data)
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


    return (
        loading ? (
            <LoadingScreen />
        ) : (
            <>
                <Box
                    sx={{ paddingBottom: '20px' }}
                >
                    <TextField
                        placeholder="Search by company name, email"
                        variant="outlined"
                        fullWidth
                        size='small'
                        sx={{
                            width: "300px",
                            borderRadius: "10px",
                            backgroundColor: '#EDF4FB'
                        }}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={() => setFilter(searchQuery)}>
                                        <SearchIcon />
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />
                </Box>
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
                            <TableRow sx={{ backgroundColor: '#EDF4FB' }}>
                                <TableCell sx={{ width: '10%', backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Company</TableCell>
                                <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Location</TableCell>
                                <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Status</TableCell>
                                <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B', justifyContent: 'center', display: 'flex' }}>No. of Job Posted</TableCell>
                                <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Post Job</TableCell>
                                <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Action</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {fetchedCompany && Array.isArray(fetchedCompany) && fetchedCompany.length > 0 ? (
                                fetchedCompany.map((jobs: any, index: number) => {
                                    console.log(`Index: ${index}`);
                                    return (
                                        <TableRow key={jobs.id} sx={{ height: 70 }}>
                                            <TableCell>
                                                <div style={{ display: 'flex' }}>
                                                    <Image
                                                        alt='Company Logo'
                                                        src={jobs?.companyProfile_company_logo
                                                            ? `${logoLink}${jobs.companyProfile_company_logo}`
                                                            : "/assets/images/avatar/avatar-1.webp"}
                                                        sx={{ width: 60, height: 60, borderRadius: 1 }}
                                                    />
                                                    <Stack direction="column" sx={{ paddingLeft: '20px' }}>
                                                        <Stack direction="row" sx={{ display: 'flex', justifyContent: 'space-between', width: '250px' }}>
                                                            <Box sx={{
                                                                display: 'flex', justifyContent: 'center', alignItems: 'center'

                                                            }}><Box sx={{
                                                                paddingRight: "10px"
                                                            }}>{jobs?.companyProfile_company_name ? jobs?.companyProfile_company_name : ' '}</Box>
                                                            </Box>
                                                        </Stack>
                                                        <Box sx={{ color: '#4D4D4D', marginRight: '0px', display: 'flex', alignItems: 'center' }}>
                                                            {/* <EmailOutlinedIcon
                                                                style={{ width: 20, height: 20, color: '#6c757d', marginRight: '5px', }}
                                                            /> */}
                                                            {jobs?.clientUser_email ? jobs?.clientUser_email : ' '}</Box>
                                                        <Box sx={{ marginLeft: '0px', color: '#4D4D4D', display: 'flex', alignItems: 'center' }}>
                                                            {/* <FiPhone style={{ width: 20, height: 20, color: '#6c757d', marginRight: '5px', }} />  */}
                                                            {jobs?.clientUser_mobile_number}
                                                        </Box>
                                                    </Stack>
                                                </div>
                                            </TableCell>
                                            <TableCell sx={{ color: '#666666' }}>
                                                {jobs?.companyProfile_company_location ? jobs.companyProfile_company_location : ' '}
                                            </TableCell>
                                            <TableCell>
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        justifyContent: 'center',
                                                        borderRadius: '20px',
                                                        width: '80px',
                                                        fontWeight: '700',
                                                        fontSize: '14px',
                                                        color: jobs?.clientUser_deactivated === 0 ? '#26AA43' : '#E05151',
                                                        backgroundColor: jobs?.clientUser_deactivated === 0 ? '#26AA431A' : '#E051511A',
                                                    }}
                                                >
                                                    {jobs?.clientUser_deactivated === 0 ? 'Active' : 'Inactive'}
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        justifyContent: 'center'
                                                    }}>
                                                    {jobs?.postjobscount}
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                {jobs?.clientUser_deactivated === 0 &&
                                                    <Box >
                                                        <Link href={paths.adminPostJob(jobs?.clientUser_user_uuid)}>
                                                            <Button
                                                                variant="contained"
                                                                sx={{
                                                                    background: 'rgba(241, 86, 37, 0.1)',
                                                                    color: '#F15625',
                                                                    width: '90%',
                                                                    '&:hover': {
                                                                        background: '#F15625',
                                                                        color: 'white',
                                                                    },
                                                                }}
                                                            >
                                                                Post Job
                                                            </Button>
                                                        </Link>
                                                    </Box>
                                                }
                                            </TableCell>
                                            <TableCell>
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        alignItems: 'center'
                                                    }}>
                                                    <Link href={paths.companyProfile(jobs?.clientUser_user_uuid)}>
                                                        <IconButton >
                                                            <CgEye color="#F15625" />
                                                        </IconButton>
                                                    </Link>
                                                    <Link href={paths.editEmployer(jobs?.clientUser_user_uuid)}>
                                                        <IconButton  >
                                                            <FiEdit3 color="#F15625" />
                                                        </IconButton>
                                                    </Link>
                                                    <IconButton >
                                                        {jobs?.clientUser_deactivated === 0 ?
                                                            <AiOutlineDelete color="#F15625" onClick={() => hadleOpenDelete(jobs, 'Delete')} /> :
                                                            <FaUndoAlt size={17} style={{ width: "17px" }} color="#F15625" onClick={() => hadleOpenDelete(jobs, 'Restore')} />

                                                        }

                                                    </IconButton>
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                                        <Typography variant="h6" color="text.secondary" sx={{ textAlign: 'center' }}>
                                            No Records Found
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                    {fetchedCompany.length > 0 && (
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

                <Dialog open={alertDialogOpen} PaperProps={{ style: { width: '500px' } }} onClose={() => setAlertDialogOpen(false)}>
                    <DialogTitle>
                        {dialogAction === 'Delete' ? 'Delete Employer' : 'Restore Employer'}
                        <IconButton
                            aria-label="close"
                            onClick={() => setAlertDialogOpen(false)}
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
                            {dialogAction === 'Delete'
                                ? 'Are you sure you want to Delete this Employer?'
                                : 'Are you sure you want to Restore this Employer?'}
                        </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setAlertDialogOpen(false)} color="inherit">Cancel</Button>
                        <Button onClick={handleDelete} color="primary">
                            {dialogAction === 'Delete' ? 'Yes, Delete' : 'Yes, Restore'}
                        </Button>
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
                <Dashboardfooter layoutQuery={layoutQuery} />
            </>
        )
    );
}
