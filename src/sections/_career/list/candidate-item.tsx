import type { IJobProps } from 'src/types/job';
import { useState, useCallback, useEffect } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
// import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';
import { fDate } from 'src/utils/format-time';
import { fCurrency } from 'src/utils/format-number';
import { Label } from 'src/components/label';
import { Image } from 'src/components/image';
import { Iconify } from 'src/components/iconify';
import { Checkbox, Snackbar } from '@mui/material';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { Alert } from '@mui/material';
import { BsBookmark, BsBookmarkFill } from 'react-icons/bs';

export function CandidateItem({ candidate, logoURL,
    onRemoveSaveCandidate,
    onSaveCandidate
}: {
    logoURL: any, candidate: any,
    onRemoveSaveCandidate: any,
    onSaveCandidate: any
}) {
    const [favorite, setFavorite] = useState(false);
    const type = localStorage.getItem('LoginType')
    const token = localStorage.getItem('Token');
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success' as 'success' | 'error' | 'info' | 'warning',
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const [isCandidate, setIsCandidate] = useState(candidate?.is_saved ?? false);

    return (
        <>
            <Card
                sx={{
                    '&:hover': {
                        boxShadow: (theme) => theme.customShadows.z24,
                    },
                }}
            >
                <Stack sx={{ p: (theme) => theme.spacing(3, 3, 2, 3) }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', }}>

                        <Box gap={2} display="flex" alignItems="center">
                            <Link component={RouterLink} href={paths.candidates(candidate.user_details_user_uuid)} color="inherit" variant="h6" noWrap style={{ cursor: 'pointer', textDecoration: 'none' }}>
                                <Image
                                    alt='company logo'
                                    src={candidate.user_details_profile_pic === null ? 'assets/images/avatar/default.jpeg' : logoURL + candidate.user_details_profile_pic}
                                    sx={{ width: 48, height: 48, borderRadius: 1 }}
                                />
                            </Link>
                        </Box>
                        {type === 'Employer' &&
                            <Box sx={{ display: 'flex', justifyContent: 'end', cursor: 'pointer' }}>
                                {isCandidate ? (
                                    <BsBookmarkFill size={24} style={{ color: "#F15625", cursor: "pointer" }}
                                        onClick={() => {
                                            setIsCandidate(false);
                                            onRemoveSaveCandidate(candidate.user_details_user_uuid)
                                        }}

                                    />
                                ) : (
                                    <BsBookmark size={24} style={{ color: "#F15625", cursor: "pointer" }}
                                        // onClick={() => onRemoveFromFavourite(postjob.id)} 
                                        onClick={() => {
                                            setIsCandidate(true)
                                            onSaveCandidate(candidate.user_details_user_uuid)
                                        }}

                                    />
                                )}
                            </Box>}
                    </Box>

                    <Box sx={{ mt: 3, mb: 2 }}>
                        <Link component={RouterLink} href={paths.candidates(candidate.user_details_user_uuid)} color="inherit" variant="h6" noWrap style={{ cursor: 'pointer', textDecoration: 'none' }}>
                            {candidate?.user_full_name ? candidate?.user_full_name : ' '}
                        </Link>
                        <Typography variant="body2" sx={{ mt: 0.5, mb: 0.3, color: 'info.main' }}>
                            {candidate?.user_details_user_role ? candidate?.user_details_user_role : ' '}
                        </Typography>


                        <Typography variant="caption" sx={{ color: 'black' }}>
                            {candidate?.user_details_gender ? candidate?.user_details_gender : ' '}
                        </Typography>
                    </Box>

                    <Box
                        gap={0.5}
                        display="flex"
                        sx={{ typography: 'body2', color: 'text.secondary' }}
                    >
                        <Iconify width={18} icon="carbon:location" />
                        {candidate?.user_details_city}, {candidate?.user_details_state}
                    </Box>
                </Stack>
            </Card>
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
        </>
    );
}
