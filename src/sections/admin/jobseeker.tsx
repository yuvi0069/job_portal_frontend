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
import { FiEdit3, FiPhone } from "react-icons/fi";
import Pagination, { paginationClasses } from '@mui/material/Pagination';
import { api_route } from 'src/api/api';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { LoadingScreen } from 'src/components/loading-screen';

import { AiOutlineDelete } from 'react-icons/ai';
import { FaUndoAlt } from "react-icons/fa";

import { CgEye } from "react-icons/cg";
import SearchIcon from "@mui/icons-material/Search";

export default function JobseekerView() {
    const layoutQuery: Breakpoint = 'md';

    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem('Admin Token')
    const [currentPage, setCurrentPage] = useState(1);
    const [fetchedUser, setFetchedUser] = useState([])
    const [logoLink, setlogoLink] = useState();
    const [pagination, setPagination] = useState();
    const [filter, setFilter] = useState('');
    const [searchQuery, setSearchQuery] = useState("");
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


    useEffect(() => {
        getUserProfile(currentPage);
    }, [currentPage, filter]);

    const getUserProfile = async (page: any) => {
        setLoading(true);
        try {

            const response = await axios.get(api_route.GetAllUserProfile, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                    page_no: page,
                    filter: filter,
                },
            });
            console.log(response.data)
            setFetchedUser(response.data.data)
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
        try {
            const userID = {
                'user_uuid': data.user_uuid,
                'filter': dialogAction
            }
            const response = await axios.post(api_route.deleteUserByAdmin, userID, {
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
            getUserProfile(currentPage);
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


    return (
        loading ? (
            <LoadingScreen />
        ) : (
            <>
                <Box
                    sx={{ paddingBottom: '20px' }}
                >
                    <TextField
                        placeholder="Search by name, mobile number"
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
                                <TableCell sx={{ width: '30%', backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Job Seeker</TableCell>
                                <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Job Role</TableCell>
                                <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B', paddingLeft: '90px' }}>Status</TableCell>
                                <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B', justifyContent: 'center', display: 'flex' }}>No. of Job Applied</TableCell>
                                <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Action</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {fetchedUser && Array.isArray(fetchedUser) && fetchedUser.length > 0 ? (
                                fetchedUser.map((jobs: any, index: number) => {
                                    return (
                                        <TableRow key={jobs.id} sx={{ height: 70 }}>
                                            <TableCell>
                                                <div style={{ display: 'flex' }}>
                                                    <Image
                                                        alt={jobs?.profile_photo}
                                                        // src={jobs?.profile_photo}
                                                        src={jobs?.userDetails_profile_pic && !jobs.userDetails_profile_pic.includes("null")
                                                            ? `${logoLink}${jobs.userDetails_profile_pic}`
                                                            : jobs?.userDetails_gender === "Male"
                                                                ? '/assets/images/avatar/avatar-18.webp'
                                                                : '/assets/images/avatar/avatar-5.webp'
                                                        }
                                                        sx={{ width: 60, height: 60, borderRadius: 1 }}
                                                    />
                                                    <Stack direction="column" sx={{ paddingLeft: '20px' }}>
                                                        <Stack direction="row" sx={{ display: 'flex', justifyContent: 'space-between', width: '250px' }}>
                                                            <Box sx={{
                                                                display: 'flex', justifyContent: 'center', alignItems: 'center',
                                                                fontSize: '16px'

                                                            }}><Box sx={{
                                                                paddingRight: "10px"
                                                            }}>
                                                                    {jobs?.full_name
                                                                        ? jobs?.full_name
                                                                        : ' '}</Box>
                                                            </Box>
                                                        </Stack>
                                                        <Box sx={{ color: '#4D4D4D', marginRight: '0px', display: 'flex', alignItems: 'center' }}>
                                                            {jobs?.user_email ? jobs?.user_email : ' '}</Box>
                                                        <Box sx={{ marginLeft: '0px', color: '#4D4D4D', display: 'flex', alignItems: 'center' }}>{jobs?.user_mobile_number}
                                                        </Box>
                                                    </Stack>
                                                </div>
                                            </TableCell>
                                            <TableCell sx={{ color: '#666666' }}>
                                                {jobs?.userDetails_user_role ? jobs.userDetails_user_role : ' '}
                                            </TableCell>
                                            <TableCell sx={{
                                                paddingLeft: '90px'
                                            }}>
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        justifyContent: 'center',
                                                        borderRadius: '20px',
                                                        width: '80px',
                                                        fontWeight: '700',
                                                        fontSize: '14px',
                                                        color: jobs?.user_deactivated === 0 ? '#26AA43' : '#E05151',
                                                        backgroundColor: jobs?.user_deactivated === 0 ? '#26AA431A' : '#E051511A',
                                                    }}
                                                >
                                                    {jobs?.user_deactivated === 0 ? 'Active' : 'Inactive'}
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        justifyContent: 'center'
                                                    }}>
                                                    {jobs?.jobscount}
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        alignItems: 'center'
                                                    }}>
                                                    <Link href={paths.jobSeekerProfiles(jobs?.user_uuid)}>
                                                        <IconButton >
                                                            <CgEye color="#F15625" />
                                                        </IconButton>
                                                    </Link>
                                                    <Link href={paths.editJobseeker(jobs?.user_uuid)}>
                                                        <IconButton  >
                                                            <FiEdit3 color="#F15625" />
                                                        </IconButton>
                                                    </Link>
                                                    <IconButton >
                                                        {jobs?.user_deactivated === 0 ?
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
                                    <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                                        <Typography variant="h6" color="text.secondary" sx={{ textAlign: 'center' }}>
                                            No Records Found
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                    {fetchedUser.length > 0 && (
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
                        {dialogAction === 'Delete' ? 'Delete Job Seeker' : 'Restore Job Seeker'}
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
                                ? 'Are you sure you want to delete this Job Seeker?'
                                : 'Are you sure you want to Restore this Job Seeker?'}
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
