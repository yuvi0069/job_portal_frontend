import Box from '@mui/material/Box';
import Grid from '@mui/material/Unstable_Grid2';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Tooltip } from '@mui/material';
import type { Breakpoint } from '@mui/material/styles';
import { _jobTitles, _tags, JOB_BENEFIT_OPTIONS } from 'src/_mock';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { paths } from 'src/routes/paths';
import { Image } from 'src/components/image';
import { LoadingScreen } from 'src/components/loading-screen';
import { Dashboardfooter } from '../jobseeker/dashboardnavbar/dashboardfooter';
import { TbUsersGroup } from 'react-icons/tb';
import { MdOutlinePeopleAlt, MdOutlinePersonSearch } from 'react-icons/md';

export default function DashboardView() {
    const layoutQuery: Breakpoint = 'md';
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem('Admin Token')
    const LoginType = localStorage.getItem('LoginType')
    const [currentPage, setCurrentPage] = useState(1);
    const [totalEmployer, setTotalEmployer] = useState();
    const [totalJobseeker, setTotalJobseeker] = useState();
    const [currentCompanyPage, setCurrentCompanyPage] = useState(1);
    const [fetchedUser, setFetchedUser] = useState([])
    const [logoLink, setlogoLink] = useState();
    const [fetchedCompany, setFetchedCompany] = useState([])
    const [logo, setlogo] = useState();
    const [pagination, setPagination] = useState();
    const [Companypagination, setCompanyPagination] = useState();
    const cardData = [
        {
            title: 'Total User ', count: (totalJobseeker ?? 0) + (totalEmployer ?? 0), color: '#E7F0FA', icon: (<svg xmlns="http://www.w3.org/2000/svg" viewBox="1.5 3 25 21" width="48" height="48" color="#72ADEE" fill="none">
                <path d="M7.5 19.5C7.5 18.5344 7.82853 17.5576 8.63092 17.0204C9.59321 16.3761 10.7524 16 12 16C13.2476 16 14.4068 16.3761 15.3691 17.0204C16.1715 17.5576 16.5 18.5344 16.5 19.5" stroke="#72ADEE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <circle cx="12" cy="11" r="2.5" stroke="#72ADEE" stroke-width="2" fill='#e7f0fa' stroke-linecap="round" stroke-linejoin="round" />
                <path d="M17.5 11C18.6101 11 19.6415 11.3769 20.4974 12.0224C21.2229 12.5696 21.5 13.4951 21.5 14.4038V14.5" stroke="#72ADEE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <circle cx="17.5" cy="6.5" r="2" stroke="#72ADEE" stroke-width="2" fill='#e7f0fa' stroke-linecap="round" stroke-linejoin="round" />
                <path d="M6.5 11C5.38987 11 4.35846 11.3769 3.50256 12.0224C2.77706 12.5696 2.5 13.4951 2.5 14.4038V14.5" stroke="#72ADEE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <circle cx="6.5" cy="6.5" r="2" stroke="#72ADEE" stroke-width="2" fill='#e7f0fa' stroke-linecap="round" stroke-linejoin="round" />
            </svg>), link: '/admin/dashboard'
        },
        {
            title: 'Total Job Seeker', count: totalJobseeker, color: '#FFF6E6', icon: <MdOutlinePeopleAlt size={40} color='#ffd58a' />, link: '/admin/jobSeeker'
        },
        {
            title: 'Total Employer', count: totalEmployer, color: '#E7F6EA', icon: <MdOutlinePersonSearch size={40} color='#98e1a7' />, link: '/admin/employer'
        },
    ];

    useEffect(() => {
        getUserProfile(currentPage);
    }, [currentPage]);

    const getUserProfile = async (page: any) => {
        setLoading(true);
        try {

            const response = await axios.get(api_route.GetAllUserProfile, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                    page_no: page,
                },
            });
            console.log(response.data)
            setFetchedUser(response.data.data)
            setlogoLink(response.data.env);
            setTotalJobseeker(response.data.pagination.total)
            setPagination(response.data.pagination.totalPages || 0);
            setLoading(false);
        } catch (error) {
            console.error(
                'API error:',
                error.response ? error.response.data : error.message
            );
        }
    };

    useEffect(() => {
        getJobsdata(currentCompanyPage);
    }, [currentCompanyPage]);

    const getJobsdata = async (page: any) => {
        setLoading(true);
        try {

            const response = await axios.get(api_route.GetAllCompanyProfile, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                    page_no: page,
                },
            });
            console.log(response.data.pagination.total)
            setFetchedCompany(response.data.data)
            setlogo(response.data.env);
            setCompanyPagination(response.data.pagination.totalPages || 0);
            setTotalEmployer(response.data.pagination.total)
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
                <Box>
                    <Box
                        component="section"
                        sx={{
                            paddingInline: '20px',
                            paddingBlock: '20px',
                            height: '100px',
                            mb: '20px',
                            textAlign: { xs: 'center', md: 'left' },
                            backgroundColor: '#2D2D2D',
                            borderRadius: '10px'
                        }}
                    >
                        <Typography variant="h3" sx={{ color: 'white', fontWeight: '400' }}>
                            Welcome <span style={{ color: '#FA541C' }}>{LoginType}</span>
                        </Typography>
                    </Box>

                    <Box sx={{
                        mb: '20px',
                    }}>
                        <Grid container spacing={{ xs: 5, md: 3 }} >
                            {cardData.map((card, index) => (
                                <Grid key={index} xs={12} md={4}>
                                    <Link href={card.link} passHref style={{ textDecoration: 'none' }}>
                                        <Card sx={{ backgroundColor: card.color, height: '100px', paddingBlock: '10px', paddingInline: '15px' }}>
                                            <Stack direction='row' display='flex' justifyContent='space-between' alignItems="center">
                                                <Box>
                                                    <Typography variant="h3" sx={{ color: '#393939' }}>{card.count}</Typography>
                                                    <Typography variant="h6" sx={{ color: '#393939', fontWeight: '100' }}>{card.title}</Typography>
                                                </Box>
                                                <Box>
                                                    <Card sx={{
                                                        padding: '10px',
                                                        width: '60px',
                                                        height: '60px',
                                                    }}>
                                                        {typeof card.icon === 'string' ? (
                                                            <img src={card.icon} alt={card.title} style={{ width: '40px', height: '40px' }} />
                                                        ) : (
                                                            card.icon
                                                        )}
                                                    </Card>
                                                </Box>
                                            </Stack>
                                        </Card>
                                    </Link>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                    <Box display="flex" gap={2}>
                        <Box flex={1} sx={{
                            padding: '30px 10px',
                            borderRadius: '10px',
                            backgroundColor: 'white',
                        }}>
                            <Typography sx={{ mb: 2, paddingLeft: '15px', fontSize: '20px', fontWeight: '400' }}>
                                Total Job Seeker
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
                                <Table aria-label="simple table">
                                    <TableHead>
                                        <TableRow sx={{ backgroundColor: '#EDF4FB' }}>
                                            <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Job Seeker</TableCell>
                                            <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Job Role</TableCell>
                                            <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B', justifyContent: 'center', display: 'flex' }}>Job Applied</TableCell>
                                        </TableRow>
                                    </TableHead>

                                    <TableBody>
                                        {fetchedUser && Array.isArray(fetchedUser) && fetchedUser.length > 0 ? (
                                            fetchedUser.slice(0, 5).map((jobs: any, index: number) => {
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
                                                                    <Stack direction="row" sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                        <Box sx={{
                                                                            display: 'flex', justifyContent: 'center', alignItems: 'center',
                                                                            fontSize: '16px'

                                                                        }}><Box sx={{
                                                                            paddingRight: "10px",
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
                                                        <TableCell>
                                                            <Box
                                                                sx={{
                                                                    display: 'flex',
                                                                    justifyContent: 'center'
                                                                }}>
                                                                {jobs?.jobscount}
                                                            </Box>
                                                        </TableCell>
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
                            </TableContainer>
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'flex-end',
                                }}
                            >
                                <Link href={paths.adminJobseeker} style={{ textDecoration: "none" }}>
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            color: '#303030',
                                            fontSize: '16px',
                                            padding: '5px'
                                        }}
                                    >
                                        View All
                                    </Typography>
                                </Link>
                            </Box>
                        </Box>
                        <Box
                            flex={1}
                            sx={{
                                padding: '30px 10px',
                                borderRadius: '10px',
                                backgroundColor: 'white',
                            }}
                        >
                            <Typography sx={{ mb: 2, paddingLeft: '15px', fontSize: '20px', fontWeight: '400' }}>
                                Total Employer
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
                                <Table aria-label="simple table">
                                    <TableHead>
                                        <TableRow sx={{ backgroundColor: '#EDF4FB' }}>
                                            <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Company</TableCell>
                                            <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B' }}>Location</TableCell>
                                            <TableCell sx={{ backgroundColor: '#EDF4FB', color: '#0C1E5B', justifyContent: 'center', display: 'flex' }}>Job Posted</TableCell>
                                        </TableRow>
                                    </TableHead>

                                    <TableBody>
                                        {fetchedCompany && Array.isArray(fetchedCompany) && fetchedCompany.length > 0 ? (
                                            fetchedCompany.map((jobs: any, index: number) => {
                                                return (
                                                    <TableRow key={jobs.id} sx={{ height: 100 }}>
                                                        <TableCell>
                                                            <div style={{ display: 'flex' }}>
                                                                <Image
                                                                    alt='Company Logo'
                                                                    src={jobs?.companyProfile_company_logo
                                                                        ? `${logo}${jobs.companyProfile_company_logo}`
                                                                        : "/assets/images/avatar/avatar-1.webp"}
                                                                    sx={{ width: 60, height: 60, borderRadius: 1 }}
                                                                />
                                                                <Stack direction="column" sx={{ paddingLeft: '20px' }}>
                                                                    <Stack direction="row" sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                        <Box sx={{
                                                                            display: 'flex', justifyContent: 'center', alignItems: 'center'

                                                                        }}><Box sx={{
                                                                            paddingRight: "10px",
                                                                        }}>{jobs?.companyProfile_company_name ? jobs?.companyProfile_company_name : ' '}</Box>
                                                                        </Box>
                                                                    </Stack>
                                                                    <Box sx={{ color: '#4D4D4D', marginRight: '0px', display: 'flex', alignItems: 'center' }}>
                                                                        {jobs?.clientUser_email ? jobs?.clientUser_email : ' '}</Box>
                                                                    <Box sx={{ marginLeft: '0px', color: '#4D4D4D', display: 'flex', alignItems: 'center' }}>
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
                                                                    justifyContent: 'center'
                                                                }}>
                                                                {jobs?.postjobscount}
                                                            </Box>
                                                        </TableCell>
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
                            </TableContainer>
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'flex-end',
                                }}
                            >
                                <Link href={paths.adminEmployer} style={{ textDecoration: "none" }}>
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            color: '#303030',
                                            fontSize: '16px',
                                            padding: '5px'
                                        }}
                                    >
                                        View All
                                    </Typography>
                                </Link>
                            </Box>
                        </Box>

                    </Box>


                </Box>
                <Dashboardfooter layoutQuery={layoutQuery} />
            </>

        )
    )
}
