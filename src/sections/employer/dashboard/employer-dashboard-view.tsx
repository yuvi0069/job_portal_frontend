import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import Card from '@mui/material/Card';
import EmployerDashboardTable from './employer-dashboard-table';
import Link from 'next/link';
import { paths } from 'src/routes/paths';
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import { Stack } from '@mui/system';
import { useEffect, useState } from 'react';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';
import { styled } from '@mui/material/styles';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { LoadingScreen } from 'src/components/loading-screen';
import { CadidateFilter } from 'src/sections/_career/candidate-filter';
import { CandidateJobList } from 'src/sections/_career/list/candidate-list';
import { IJobFiltersProps, IJobProps } from 'src/types/job';
import { useSetState } from 'src/hooks/use-set-state';
import { _jobTitles } from 'src/_mock';
import { Button } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { useRouter } from "src/routes/hooks/use-router";
import { Snackbar, Alert } from '@mui/material';


type IJobFiltersWithGender = IJobFiltersProps & { gender?: string | null };

type ViewProps = {
    jobs?: IJobProps[];
    filters?: IJobFiltersProps[];
};

export default function EmployerDashboardView() {

    const layoutQuery: Breakpoint = 'md';
    const profileCompletion = Number(localStorage.getItem('Profile Completion')) || 0;
    const [openJob, setOpenJob] = useState();
    const [savedCandidateNo, setSavedCandidateNo] = useState();
    const [loading, setLoading] = useState(false);
    const [candidateData, setCandidateData] = useState([]);
    const [pagination, setPagination] = useState();
    const [currentPage, setCurrentPage] = useState(1);
    const [landing, setLanding] = useState(true);
    const [logoLink, setlogoLink] = useState();
    const userRole = localStorage.getItem('LoginType');
    const [loader, setLoader] = useState(false);
    const router = useRouter();
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success' as 'success' | 'error' | 'info' | 'warning',
    });

    const [date, setDate] = useState("");

    useEffect(() => {
        const dateStr = localStorage.getItem("PlanExpiry");
        if (dateStr) {
            const dateObj = new Date(dateStr);
            const day = String(dateObj.getDate()).padStart(2, "0");
            const month = String(dateObj.getMonth() + 1).padStart(2, "0");
            const year = dateObj.getFullYear();
            const formattedDate = `${day}/${month}/${year}`;
            setDate(formattedDate);
        } else {
            setDate("No expiry date");
        }
    }, []);

    const rawPlan = localStorage.getItem("PlanName");
    const token = localStorage.getItem('Token');
    const cardData = [
        {
            title: 'Open Jobs',
            count: openJob,
            color: '#E7F0FA',
            imagePath: (<svg width="40" height="40" viewBox="0 0 26 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.44446 19.7778H22.6667V25.0001C22.6667 26.1046 21.7712 27.0001 20.6667 27.0001H4.44446C3.33989 27.0001 2.44446 26.1046 2.44446 25.0001V19.7778Z" fill="#E7F0FA" stroke="#72ADEE" stroke-width="2" stroke-linejoin="round" />
                <path d="M1 6.77783H24.1111V17.7778C24.1111 18.8824 23.2157 19.7778 22.1111 19.7778H3C1.89543 19.7778 1 18.8824 1 17.7778V6.77783Z" fill="#E7F0FA" stroke="#72ADEE" stroke-width="2" stroke-linejoin="round" />
                <path d="M8.22223 3C8.22223 1.89543 9.11766 1 10.2222 1H14.8889C15.9935 1 16.8889 1.89543 16.8889 3V6.77778H8.22223V3Z" fill="#E7F0FA" stroke="#72ADEE" stroke-width="2" stroke-linejoin="round" />
            </svg>
            ),
            link: paths.myJob,
        },
        {
            title: 'Saved Candidates',
            count: savedCandidateNo,
            color: '#FFF6E6',
            imagePath: '/assets/images/employer/savedcandidcard.svg',
            link: paths.savedCandidates,
        },
    ];

    const filters = useSetState<IJobFiltersWithGender>({
        gender: null,
        keyword: null,
        categories: null,
        location: null,
        type: null,
        level: null,
        benefits: [],
        salary: [0, 200000],
    });


    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };
    useEffect(() => {
        // Extract query params and set filters
        const urlParams = new URLSearchParams(window.location.search);
        const keyword = urlParams.get('keyword') || '';
        const location = urlParams.get('location') || '';

        console.log('Query Params:', keyword, location);

        filters.setState({
            keyword,
            location,
        });

        setLanding(false);
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [filters.state]);

    useEffect(() => {
        if (!landing) {
            if (userRole === 'Employer') {
                GetAllCandidates(filters, currentPage);
            }
        }
    }, [currentPage, landing]);

    const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
        setCurrentPage(page);
    };

    const handleSavedCandidate = async (id: number) => {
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
                GetAllCandidates(filters, currentPage);
                fetchJobs()
            }
        } catch (error) {
            console.log(error.response.data.message)
            console.log(error.response.data.status)
            setSnackbar({
                open: true,
                message: error.response?.data?.message || "Something went wrong",
                severity: 'error',
            });
        }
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
                GetAllCandidates(filters, currentPage);
                fetchJobs()
            }
        } catch (error) {
            console.error('Error removing saved candidate:', error);
            setSnackbar({
                open: true,
                message: 'Error removing from saved candidate',
                severity: 'error',
            });
        }
    };

    const GetAllCandidates = async (filters: any, page: number) => {
        // setLoading(true);
        console.log(filters);

        try {
            const response = await axios.get(api_route.GetCandidate, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                    page_no: page,
                    state: filters.state.location,
                    job_role: filters.state.keyword,
                    gender: filters.state.gender,
                },
            });
            setCandidateData(response.data.data);
            setPagination(response.data.pagination);
            setlogoLink(response.data.env);
            // setLoading(false);
        } catch (error) {
            console.error('API error:', error.response ? error.response.data : error.message);
            // setLoading(false);
        }
    };

    const handleSearch = () => {
        setCurrentPage(1);
        if (userRole === 'Employer') {
            GetAllCandidates(filters, 1);
        }
    };

    const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
        height: 10,
        borderRadius: 5,
        [`&.${linearProgressClasses.colorPrimary}`]: {
            backgroundColor: theme.palette.grey[200],
            ...theme.applyStyles('dark', {
                backgroundColor: theme.palette.grey[800],
            }),
        },
        [`& .${linearProgressClasses.bar}`]: {
            borderRadius: 5,
            backgroundColor: '#F15625',
            ...theme.applyStyles('dark', {
                backgroundColor: '#308fe8',
            }),
        },
    }));


    useEffect(() => {

        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const response = await axios.get(api_route.SavedCandidatesCount, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                },
            });
            console.log(response)
            setOpenJob(response.data.activejobcount);
            setSavedCandidateNo(response.data.saved_candidates_length);
        } catch (error) {
            console.error(
                'API error:',
                error.response ? error.response.data : error.message
            );
        }
    };

    const handleClick = () => {
        setLoading(true);
        router.push(paths.plan);
    };

    return (
        <>
            {loading ? (
                <LoadingScreen />
            ) : (
                <>
                    <Box>
                        <Box
                            component="section"
                            sx={{
                                paddingInline: '50px',
                                paddingBlock: '40px',
                                height: '150px',
                                mb: '20px',
                                textAlign: { xs: 'center', md: 'left' },
                                backgroundColor: '#2D2D2D',
                                borderRadius: '10px',
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Box>
                                    <Typography variant="h2" sx={{ color: 'white', fontWeight: '400' }}>
                                        Welcome <span style={{ color: '#FA541C' }}>{localStorage.getItem('CompanyName')}</span>
                                    </Typography>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                                    {rawPlan !== 'null' && (
                                        <Typography sx={{ fontSize: '14px', color: 'white', paddingBottom: '5px' }}>
                                            Plan Expire on: <span style={{ color: '#FA541C' }}>{date}</span>
                                        </Typography>
                                    )}

                                    {rawPlan !== 'yearly' && (
                                        <LoadingButton
                                            loading={loader}
                                            onClick={handleClick}
                                            variant="contained"
                                            sx={{
                                                backgroundColor: '#FA541C',
                                                color: '#fff',
                                                '&:hover': {
                                                    backgroundColor: '#d44612',
                                                },
                                            }}
                                        >
                                            Upgrade Your Plan
                                        </LoadingButton>
                                    )}
                                </Box>
                            </Box>
                        </Box>

                        {profileCompletion < 100 &&
                            <Box
                                component="section"
                                sx={{
                                    paddingInline: '40px',
                                    paddingBlock: '20px',
                                    mb: '40px',
                                    textAlign: { xs: 'center', md: 'left' },
                                    backgroundColor: 'white',
                                    borderRadius: '10px',
                                }}
                            >
                                <Stack direction="column" spacing={2}>
                                    <Stack
                                        direction="row"
                                        spacing={2}
                                        sx={{
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                        }}
                                    >
                                        <Box>
                                            <Card
                                                sx={{
                                                    padding: '10px',
                                                    width: '60px',
                                                    height: '60px',
                                                }}
                                            >
                                                <img
                                                    src="/assets/images/dashboardicon/completeprofileicon.svg"
                                                    style={{ width: '40px', height: '40px' }}
                                                />
                                            </Card>
                                        </Box>
                                        <Box sx={{ flexGrow: 1 }}>
                                            <Typography variant="h4">Complete your profile</Typography>
                                            <Typography variant='body2'>
                                                Optimize your profile with complete details to highlight your salon's brand and attract skilled professionals in the beauty and wellness industry.
                                            </Typography>
                                        </Box>
                                        <Link
                                            href={"/employersProfile"}
                                            style={{ textDecoration: 'none' }}
                                        >
                                            <Box>
                                                <img
                                                    src="/assets/images/dashboardicon/arrow.svg"
                                                    style={{ width: '40px', height: '40px' }}
                                                />
                                            </Box>
                                        </Link>
                                    </Stack>

                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                        <Typography variant="body1" sx={{ fontWeight: '700', paddingLeft: "15px" }}> {`${profileCompletion}%`}</Typography>
                                        <BorderLinearProgress
                                            sx={{
                                                flexGrow: 1,
                                                "& .MuiLinearProgress-bar": {
                                                    backgroundColor: "#F15625",
                                                },
                                            }}
                                            variant="determinate"
                                            value={profileCompletion}
                                        />
                                    </Box>
                                </Stack>
                            </Box>
                        }
                        <Box
                            sx={{
                                mb: '20px',
                            }}
                        >
                            <Grid container spacing={{ xs: 5, md: 3 }}>
                                {cardData.slice(0, 2).map((card, index) => (
                                    <Grid key={index} xs={12} md={4}>
                                        <Link href={card.link} style={{ textDecoration: 'none' }}>
                                            <Card
                                                sx={{
                                                    backgroundColor: card.color,
                                                    height: '100px',
                                                    paddingBlock: '10px',
                                                    paddingInline: '15px',
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center',
                                                }}
                                            >
                                                <Box>
                                                    <Typography sx={{ color: '#393939' }} variant="h3">
                                                        {card.count}
                                                    </Typography>
                                                    <Typography sx={{ color: '#393939', fontWeight: 400 }} variant="h6">
                                                        {card.title}
                                                    </Typography>
                                                </Box>
                                                <Box>
                                                    <Card
                                                        sx={{
                                                            padding: '10px',
                                                            backgroundColor: '#ffffff',
                                                            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
                                                            display: 'flex',
                                                            justifyContent: 'center',
                                                            alignItems: 'center',
                                                            width: '60px',
                                                            height: '60px',
                                                        }}
                                                    >
                                                        {typeof card.imagePath === 'string' ? (
                                                            <img
                                                                src={card.imagePath}
                                                                alt={card.title}
                                                                style={{
                                                                    width: '40px',
                                                                    height: '40px',
                                                                }}
                                                            />
                                                        ) : (
                                                            card.imagePath
                                                        )}
                                                    </Card>
                                                </Box>
                                            </Card>
                                        </Link>
                                    </Grid>

                                ))}
                            </Grid>
                        </Box>


                        <Box
                            sx={{
                                padding: '30px',
                                borderRadius: '5px',
                                backgroundColor: 'white',
                                overflow: 'hidden',
                            }}>
                            <Typography variant="h4" sx={{ paddingLeft: '5px' }}>
                                Search Candidate
                            </Typography>
                            <Box
                            >
                                <CadidateFilter
                                    filters={filters}
                                    options={{
                                        keywords: [..._jobTitles].sort((a, b) => a.localeCompare(b)),
                                    }}
                                    onSearch={handleSearch}
                                    sx={{ my: { xs: 3, md: 3 } }}
                                />
                                <CandidateJobList
                                    candidateData={candidateData}
                                    pagination={pagination}
                                    logo={logoLink}
                                    onSaveCandidate={handleSavedCandidate}
                                    onRemoveSaveCandidate={handleRemoveSavedCandidates}
                                    onPageChange={handlePageChange}
                                    currentPage={currentPage}
                                />
                            </Box>
                        </Box>

                    </Box>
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
            )}
        </>
    );
}
