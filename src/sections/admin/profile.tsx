import Box from '@mui/material/Box';
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import { _jobTitles, _tags, JOB_BENEFIT_OPTIONS } from 'src/_mock';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, TextField, InputAdornment, IconButton, MenuItem, Menu, Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Snackbar, Alert, Card, CardContent } from '@mui/material';
import { _jobs } from 'src/_mock';
import Pagination, { paginationClasses } from '@mui/material/Pagination';
import { api_route } from 'src/api/api';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { LoadingScreen } from 'src/components/loading-screen';
import { AiOutlineDelete } from 'react-icons/ai';
import { FaUndoAlt } from 'react-icons/fa';

export default function ProfileView() {
    const layoutQuery: Breakpoint = 'md';
    const [currentPage, setCurrentPage] = useState(1);
    const [fetchedCompany, setFetchedCompany] = useState([])
    const [pagination, setPagination] = useState();
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem('Admin Token')
    const name = localStorage.getItem('Name')
    const email = localStorage.getItem('Email')
    const adminRole = localStorage.getItem('LoginType')
    const mobile_number = localStorage.getItem('Mobile Number')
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
        setDialogAction(value);
        console.log(data);
        setAlertDialogOpen(true);
    }

    const handleDelete = () => {
        handleFormSubmit(deleteEmployer)
    }

    const handleFormSubmit = async (data: any) => {
        console.log('Form Data', data?.uuid)
        try {

            const ClientAccountID = {
                'user_uuid': data?.uuid,
                'filter': dialogAction
            }
            const response = await axios.post(api_route.Deleteadmin, ClientAccountID, {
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
            console.log(dialogAction);

            setAlertDialogOpen(false);
            getAdminDataList(currentPage);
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
        if (adminRole === 'Super Admin') {
            getAdminDataList(currentPage);
        }
    }, [currentPage]);

    const getAdminDataList = async (page: any) => {
        setLoading(true);
        try {
            const response = await axios.get(api_route.GetAllAdmin,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'x-auth-token': `Bearer ${token}`,
                        'page_no': page
                    },
                });
            setFetchedCompany(response.data.data)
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
                <Typography variant="h5" sx={{ padding: 2, }}>
                    Profile
                </Typography>
                <Card sx={{ maxWidth: 400, boxShadow: 3, margin: 2 }}>
                    <CardContent>
                        <Box sx={{ paddingBottom: '10px', paddingLeft: "10px" }}>
                            <Typography variant="h6">Name: <span style={{ color: "#f15625" }}>{name || " "}</span></Typography>
                            <Typography variant="h6">Email: <span style={{ color: "#f15625" }}>{email || " "}</span></Typography>
                            {mobile_number !== 'null' && (
                                <Typography variant="h6">Mobile Number: <span style={{ color: "#f15625" }}>{mobile_number || " "}</span></Typography>
                            )}
                        </Box>
                    </CardContent>
                </Card>


                {adminRole === 'Super Admin' &&
                    <>
                        <Typography variant="h5" sx={{ padding: 2, }}>
                            Admin List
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
                                    <TableRow sx={{ backgroundColor: '#EDF4FB' }}>
                                        <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Name</TableCell>
                                        <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Email</TableCell>
                                        <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Mobile Number</TableCell>
                                        <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Role</TableCell>
                                        <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Status</TableCell>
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
                                                        <Box >
                                                            <Typography>{jobs.name}</Typography>
                                                        </Box>
                                                    </TableCell>
                                                    <TableCell >
                                                        <Box >
                                                            <Typography>{jobs.email}</Typography>
                                                        </Box>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Box >
                                                            <Typography>{jobs.mobile_number}</Typography>
                                                        </Box>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Box >
                                                            <Typography>{jobs.type}</Typography>
                                                        </Box>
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
                                                                color: jobs?.deactivated === 0 ? '#26AA43' : '#E05151',
                                                                backgroundColor: jobs?.deactivated === 0 ? '#26AA431A' : '#E051511A',
                                                            }}
                                                        >
                                                            {jobs?.deactivated === 0 ? 'Active' : 'Inactive'}
                                                        </Box>
                                                    </TableCell>
                                                    {jobs.type !== 'Super Admin' &&
                                                        <TableCell>
                                                            <Box
                                                                sx={{
                                                                    display: 'flex',
                                                                    alignItems: 'center'
                                                                }}>
                                                                <IconButton >
                                                                    {jobs?.deactivated === 0 ?
                                                                        <AiOutlineDelete color="#F15625" onClick={() => hadleOpenDelete(jobs, 'Delete')} /> :
                                                                        <FaUndoAlt size={17} style={{ width: "17px" }} color="#F15625" onClick={() => hadleOpenDelete(jobs, 'Restore')} />
                                                                    }

                                                                </IconButton>
                                                            </Box>
                                                        </TableCell>
                                                    }
                                                </TableRow>
                                            );
                                        })
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                                                <Typography variant="h6" color="text.secondary" sx={{ textAlign: 'center' }}>
                                                    No Records Found
                                                </Typography>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                            {fetchedCompany && Array.isArray(fetchedCompany) && fetchedCompany.length > 0 && (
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
                    </>
                }
                <Dialog open={alertDialogOpen} PaperProps={{ style: { width: '500px' } }} onClose={() => setAlertDialogOpen(false)}>
                    <DialogTitle>
                        {dialogAction === 'Delete' ? 'Delete Admin' : 'Restore Admin'}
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
                                ? 'Are you sure you want to delete this Admin?'
                                : 'Are you sure you want to Restore this Admin?'}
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
