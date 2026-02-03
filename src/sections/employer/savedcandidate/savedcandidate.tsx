"use client";
import React, { useEffect, useState } from "react";
import { FiMail, FiDownload, FiMoreVertical } from "react-icons/fi";
import { Box, Typography, Button, Menu, MenuItem, Divider, IconButton, Pagination, paginationClasses, TableRow, TableCell, TableBody, Table, TableContainer, Paper, TableHead } from "@mui/material";
import { BsBookmarkFill } from "react-icons/bs";
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import { paths } from "src/routes/paths";
import Link from "next/link";
import { api_route } from "src/api/api";
import axios from "axios";
import { LoadingScreen } from "src/components/loading-screen";

interface SavedCandidate {
    totalapplication: string;
    user_role: string;
    user_uuid: string;
    name: string;
    application_status: string;
    cv_url: string;
    total_experience: string;
    mobile_number: string;
    application_id: string;
    profile_pic: string;
}

export default function Savedcandidate() {
    const layoutQuery: Breakpoint = 'md';
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [currentCandidate, setCurrentCandidate] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem('Token');
    const [env, setEnv] = useState();
    const [pagination, setPagination] = useState();
    const [currentPage, setCurrentPage] = useState(1);
    const [cvurl, setCvurl] = useState();
    const [savedCandidateData, setSavedCandidateData] = useState<SavedCandidate[]>([]);
    useEffect(() => {
        savedCandidatesAllData(currentPage);
    }, [currentPage]);

    const savedCandidatesAllData = async (page: number,) => {
        setLoading(true);
        const data = {
            // job_id: id,

        }
        try {
            const response = await axios.get(api_route.Getsavedcandidates, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                    'page_no': page,

                },
            });
            console.log(response.data.data)
            setSavedCandidateData(response.data.data);
            setEnv(response.data.env)
            setPagination(response.data.pagination.totalPages);
            setLoading(false);
        } catch (error) {
            console.error(
                'API error:',
                error.response ? error.response.data : error.message
            );
        }
    };

    const savedCandidatesData = [
        {
            name: "Arjun Mehta",
            role: "Makeup Artist",
            image: "/assets/images/employer/savedcandidate/arjunmehta.svg",
        },
        {
            name: "Kavya Nair",
            role: "Nail Technician",
            image: "/assets/images/employer/savedcandidate/kavya.svg",
        },
        {
            name: "Palash Gupta",
            role: "Salon Manager",
            image: "/assets/images/employer/savedcandidate/palash.svg",
        },
        {
            name: "Ananya Iyer",
            role: "Hair Colorist",
            image: "/assets/images/employer/savedcandidate/ananya.svg",
        },
        {
            name: "Shri Gupta",
            role: "Makeup Artist",
            image: "/assets/images/employer/savedcandidate/shri.svg",
        },
        {
            name: "Ananya Iyer",
            role: "Salon Manager",
            image: "/assets/images/employer/savedcandidate/ananya2.svg",
        },

    ];

    const handleMenuClick = (event: React.MouseEvent<HTMLButtonElement>, candidateIndex: number, url: any) => {
        setAnchorEl(event.currentTarget);
        setCurrentCandidate(candidateIndex);
        setCvurl(url)
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setCurrentCandidate(null);
    };


    const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
        setCurrentPage(page);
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
                savedCandidatesAllData(currentPage);
            }
        } catch (error) {
            console.error('Error removing saved candidate:', error);
        }
    };


    return (
        loading ? (
            <LoadingScreen />
        ) : (
            <>
                <Box sx={{
                    minHeight: '69vh',
                    overflowX: 'auto',
                    borderRadius: '5px',
                    padding: { xs: '15px', md: '30px' },
                    bgcolor: 'white',
                }}>
                    <Box sx={{ 
                        display: "flex", 
                        flexDirection: { xs: 'column', md: 'row' },
                        justifyContent: "space-between", 
                        alignItems: { xs: 'flex-start', md: "center" }, 
                        mb: 3,
                        gap: { xs: 2, md: 0 }
                    }}>
                        <Typography variant="h4" sx={{ ml: { xs: 0, md: 1 } }}>
                            Saved Candidates
                        </Typography>
                    </Box>

                    <Box>
                        {savedCandidateData?.length > 0 ? (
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
                                            <TableCell 
                                                style={{ 
                                                    minWidth: '250px', 
                                                    background: '#EDF4FB', 
                                                    color: "#0C1E5B",
                                                    width: '40%'
                                                }}
                                            >
                                                Candidate
                                            </TableCell>
                                            <TableCell 
                                                style={{ 
                                                    background: '#EDF4FB',
                                                    color: "#0C1E5B",
                                                    width: '30%'
                                                }} 
                                                align="left"
                                            >
                                                Role
                                            </TableCell>
                                            <TableCell 
                                                style={{ 
                                                    background: '#EDF4FB',
                                                    color: "#0C1E5B",
                                                    width: '30%'
                                                }} 
                                                align="center"
                                            >
                                                Actions
                                            </TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {savedCandidateData.map((candidate: any, index: number) => (
                                            <TableRow key={index} sx={{ height: 70 }}>
                                                <TableCell>
                                                    <Box sx={{ display: "flex", alignItems: "center" }}>
                                                        <img
                                                            src={candidate.user_details_profile_pic === null ? 'assets/images/avatar/default.jpeg' : `${env}${candidate.user_details_profile_pic}`}
                                                            alt={candidate.full_name}
                                                            width={40}
                                                            height={40}
                                                            style={{ borderRadius: '50%' }}
                                                        />
                                                        <Box sx={{ ml: 2 }}>
                                                            <Typography variant="subtitle1" sx={{ wordBreak: 'break-word' }}>
                                                                {candidate.full_name}
                                                            </Typography>
                                                        </Box>
                                                    </Box>
                                                </TableCell>
                                                <TableCell align="left">
                                                    <Typography variant="body2" color="text.secondary">
                                                        {candidate.user_details_user_role}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell align="right">
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
                                                        <BsBookmarkFill 
                                                            size={24} 
                                                            style={{ color: "#F15625", cursor: "pointer" }}
                                                            onClick={() => handleRemoveSavedCandidates(candidate?.company_saved_candidates_job_seeker_uuid)}
                                                        />
                                                        <Link href={paths.applicantProfiles(candidate?.company_saved_candidates_job_seeker_uuid)}>
                                                            <Button
                                                                variant="contained"
                                                                sx={{
                                                                    textTransform: "none",
                                                                    backgroundColor: "#F156251A",
                                                                    color: '#F15625',
                                                                    "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                                                                    borderRadius: 1,
                                                                    whiteSpace: 'nowrap',
                                                                    minWidth: 'auto',
                                                                    px: 2
                                                                }}
                                                            >
                                                                View Profile
                                                            </Button>
                                                        </Link>
                                                        <IconButton onClick={(e) => handleMenuClick(e, index, candidate?.cv_url)}>
                                                            <FiMoreVertical size={24} style={{ color: "#A6A6A6", cursor: "pointer" }} />
                                                        </IconButton>
                                                    </Box>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                {savedCandidateData && Array.isArray(savedCandidateData) && savedCandidateData.length > 0 && (
                                    <Box
                                        sx={{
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
                        ) : (
                            <TableContainer component={Paper}>
                                <Table stickyHeader aria-label="simple table">
                                    <TableBody>
                                        <TableRow>
                                            <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                                                <Typography variant="h6" color="text.secondary" sx={{ textAlign: 'center' }}>
                                                    No Saved Candidates Found
                                                </Typography>
                                            </TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        )}
                    </Box>

                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleMenuClose}
                        sx={{ mt: 1 }}
                    >
                        <MenuItem>
                            <FiMail style={{ marginRight: "10px", color: "#303030" }} />
                            Send Email
                        </MenuItem>
                        <a href={cvurl} target='_blank' style={{ textDecoration: "none", color: 'black' }}>
                            <MenuItem>
                                <FiDownload style={{ marginRight: "10px", color: "#303030" }} />
                                Download CV
                            </MenuItem>
                        </a>
                    </Menu>
                </Box>

                <Dashboardfooter layoutQuery={layoutQuery} />
            </>)
    );
}
