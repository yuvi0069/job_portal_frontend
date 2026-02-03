"use client";
import React, { useEffect, useState } from 'react';
import { Box, Typography, Avatar, Grid, Divider, Card, CardContent } from '@mui/material';
import { IoDocumentTextOutline } from "react-icons/io5";
import { CiLinkedin } from "react-icons/ci";
import { RxTwitterLogo } from "react-icons/rx";
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { LoadingScreen } from 'src/components/loading-screen';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { LoadingButton } from '@mui/lab';
import { Link } from '@mui/material';
import { paths } from 'src/routes/paths';

interface Experience {
    id: number;
    role: string;
    company: string;
    state: string;
    city: string;
    timeline: string;
    activities: string;
    logo: string;
}

interface Education {
    id: number;
    academy: string;
    certification: string;
    role: string;
    grade: string;
    timeline: string;
    summary: string;
}

interface Skill {
    id: number;
    skill: string;
    level: string;
}

interface socialMedia {
    id: number;
    url: string;
    platform: string;
}


type ViewProps = {
    id: any;
};

const ApplicantProfile = ({ id }: ViewProps) => {

    const layoutQuery: Breakpoint = 'md';
    const anchorStyles = {
        textDecoration: 'none',
        color: '#F15625',
        fontWeight: 'bold',
    };


    const [fetchedExperiences, setFetchedExperiences] = useState<Experience[]>([]);
    const [fetchedEducation, setFetchedEducation] = useState<Education[]>([]);
    const [fetchedSkill, setFetchedSkill] = useState<Skill[]>([]);
    const [fetchedSocialMedia, setFetchedSocialMedia] = useState<socialMedia[]>([]);
    const [fetchedAttachment, setFetchedAttachment] = useState<any>('');
    const [fetchedProfile, setFetchedProfile] = useState<any>('');
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
    const [educationIndex, setEducationIndex] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem('Token');
    const rawPlan = localStorage.getItem("PlanName");
    useEffect(() => {

        GetUserDetails();
    }, []);

    const handleToggleText = (index: number) => {
        setExpandedIndex(prevIndex => (prevIndex === index ? null : index));  // Toggle the expanded state for that index
    };
    const handleToggleEducation = (index: number) => {
        setEducationIndex(prevIndex => (prevIndex === index ? null : index));  // Toggle the expanded state for that index
    };
    const GetUserDetails = async () => {
        setLoading(true);

        try {
            const response = await axios.get(api_route.GetGlobalUser, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                    'user_uuid': id,

                },
            });
            console.log(response.data.data)
            setFetchedExperiences(response.data.data.userProfile.experience);
            setFetchedEducation(response.data.data.userProfile.education);
            setFetchedSkill(response.data.data.userProfile.skills);
            setFetchedSocialMedia(response.data.data.userProfile.social_media);
            setFetchedAttachment(response.data.data.userProfile)
            setFetchedProfile(response.data.data)
            console.log('fetchedProfile', fetchedProfile)
            setLoading(false);
        } catch (error) {
            console.error(
                'API error:',
                error.response ? error.response.data : error.message
            );
        }
    };


    return (

        loading ?
            (<LoadingScreen />)
            : (
                <>
                    <Box sx={{ p: 2, padding: '30px', backgroundColor: 'white', borderRadius: '5px' }}>
                        <Typography variant="h4" component="h1" align="left" gutterBottom>
                            Applicant Profile
                        </Typography>

                        <Box display="flex" gap={2} mb={3} sx={{ mt: 5 }}>
                            <Avatar
                                src={fetchedProfile?.userProfile?.profile_pic && !fetchedProfile.userProfile.profile_pic.includes("null")
                                    ? fetchedProfile.userProfile.profile_pic
                                    : fetchedProfile?.userProfile?.gender === "Male"
                                        ? '/assets/images/avatar/avatar-18.webp'
                                        : '/assets/images/avatar/avatar-5.webp'
                                }
                                alt="Applicant"
                                sx={{ width: 50, height: 50, mt: 1 }}
                            />
                            <Box>
                                <Typography variant="h4">{fetchedProfile?.fullName}</Typography>
                                <Typography variant="subtitle2" color="text.secondary">
                                    {fetchedProfile?.userProfile?.user_role}
                                </Typography>
                            </Box>
                        </Box>
                        <Grid container spacing={2} mb={6}>
                            <Grid item xs={6}>
                                <Typography>Email Address</Typography>
                                <Typography variant="subtitle1" sx={{ mt: 1 }}>
                                    {fetchedProfile?.email}{rawPlan === 'null' &&
                                        (
                                            <>
                                                <Link href={paths.plan}>
                                                    <LoadingButton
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
                                                </Link>
                                            </>
                                        )
                                    }
                                </Typography>
                            </Grid>
                            <Grid item xs={6}>
                                <Typography>Gender</Typography>
                                <Typography variant="subtitle1" sx={{ mt: 1 }}>
                                    {fetchedProfile?.userProfile?.gender}
                                </Typography>
                            </Grid>
                            <Grid item xs={6}>
                                <Typography>Phone Number</Typography>
                                <Typography variant="subtitle1" sx={{ mt: 1 }}>
                                    {fetchedProfile?.mobile_number}{rawPlan === 'null' &&
                                        (
                                            <>
                                                <Link href={paths.plan}>
                                                    <LoadingButton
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
                                                </Link>
                                            </>
                                        )
                                    }
                                </Typography>
                            </Grid>
                            <Grid item xs={6}>
                                <Typography>Location</Typography>
                                <Typography variant="subtitle1" sx={{ mt: 1 }}>
                                    {fetchedProfile?.userProfile?.city + "," + fetchedProfile?.userProfile?.state}
                                </Typography>
                            </Grid>

                        </Grid>

                        <Box mb={3} sx={{ mt: 5 }}>
                            <Typography variant="h5" gutterBottom>
                                <img src='/assets/images/employer/experiences.svg' style={{ verticalAlign: 'middle', color: '#F15625', width: '30px', height: '23px', marginRight: '8px', marginTop: '-9px' }} />
                                Experiences
                            </Typography>
                            <Divider sx={{ mb: 2, mt: 4 }} />
                            {fetchedExperiences?.length > 0 ? (
                                fetchedExperiences.map((experience: any, index: number) => (
                                    <Box key={experience.id} display="flex" alignItems="flex-start" mb={2} sx={{ mt: 4 }}>
                                        <Box sx={{ flex: 1, width: '100%' }}>
                                            <Box
                                                sx={{
                                                    fontWeight: '600',
                                                    fontSize: '12px',
                                                    color: '#26AA43',
                                                    backgroundColor: '#26AA431A',
                                                    display: 'flex',
                                                    justifyContent: 'center',
                                                    borderRadius: '20px',
                                                    width: '130px',
                                                }}
                                            >
                                                {experience.is_working === true ? 'Currenly Employed' : ''}
                                            </Box>
                                            <Typography variant="subtitle1" fontWeight="bold" sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}>
                                                {experience.job_title}
                                            </Typography>
                                            <Typography variant="subtitle2" sx={{ color: '#1C1C1ECC', whiteSpace: 'normal', wordBreak: 'break-word' }}>
                                                {experience.company_name}
                                            </Typography>
                                            <Typography variant="subtitle2" sx={{ color: '#1C1C1ECC', whiteSpace: 'normal', wordBreak: 'break-word' }}>
                                                {experience.experience_years} Experience
                                            </Typography>
                                            {experience.city && (
                                                <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}>
                                                    {experience.city}
                                                </Typography>
                                            )}
                                        </Box>
                                    </Box>
                                ))
                            ) : (
                                <Typography variant="body1" color="text.secondary" sx={{ mt: 2, paddingLeft: '10px' }}>
                                    No Experience found.
                                </Typography>
                            )}
                        </Box>

                        <Box mb={8} sx={{ mt: 5 }}>
                            <Typography variant="h5" gutterBottom>
                                <img src='/assets/images/employer/education.svg' style={{ verticalAlign: 'middle', color: '#F15625', width: '30px', height: '23px', marginRight: '8px', marginTop: '-9px' }} />
                                Education & Certification
                            </Typography>
                            <Divider sx={{ mb: 2, mt: 4 }} />
                            {fetchedEducation?.length > 0 ? (
                                fetchedEducation.map((cert: any, index: number) => (
                                    <Box key={index} display="flex" alignItems="flex-start" mb={2} sx={{ mt: 4 }}>
                                        <Box sx={{ flex: 1, width: '100%' }}>
                                            <Typography variant="subtitle1" fontWeight="bold" sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}>
                                                {cert.academy}
                                            </Typography>
                                            <Typography variant="subtitle2" sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}>
                                                {cert.certificate_name}
                                            </Typography>
                                            <Typography variant="body2" sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}>
                                                {cert.specialization}
                                            </Typography>
                                            <Typography variant="body2" sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}>
                                                {cert.basic_education}
                                            </Typography>
                                        </Box>
                                    </Box>
                                ))
                            ) : (
                                <Typography variant="body1" color="text.secondary" sx={{ mt: 2, paddingLeft: '10px' }}>
                                    No education found.
                                </Typography>
                            )}

                        </Box>


                        <Box mb={3} sx={{ mt: 2 }}>
                            <Typography variant="h5" gutterBottom>

                                <img src='/assets/images/employer/skills.svg' style={{ verticalAlign: 'middle', color: '#F15625', width: '60px', height: '40px', marginRight: '8px', marginTop: '-9px' }} />

                                Skills
                            </Typography>
                            <Divider sx={{ mb: 2, mt: 4 }} />
                            <Grid container spacing={2} sx={{ mt: 3 }}>

                                {fetchedSkill?.length > 0 ? (
                                    fetchedSkill.map((skill: any) => (
                                        <Grid item xs={12} key={skill.id}>
                                            <Box sx={{ width: '100%' }}>
                                                <Typography variant="subtitle1" sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}>{skill.skill_name}</Typography>
                                                <Typography variant="body2" sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}>
                                                    {skill.skill_level}
                                                </Typography>
                                            </Box>
                                        </Grid>
                                    ))
                                ) : (
                                    <Typography variant="body1" color="text.secondary" sx={{ mt: 2, paddingLeft: '30px' }}>
                                        No skills found.
                                    </Typography>
                                )}

                            </Grid>
                        </Box>
                        <Box sx={{ mb: 5, mt: 5 }}>
                            <Typography variant="h5" gutterBottom>
                                <img src='/assets/images/employer/social.svg' style={{ verticalAlign: 'middle', color: '#F15625', width: '30px', height: '21px', marginRight: '8px', marginTop: '-7px' }} />

                                Social Links
                            </Typography>
                            <Divider sx={{ mb: 2, mt: 4 }} />

                            {fetchedSocialMedia?.length > 0 ? (
                                fetchedSocialMedia.map((social: any) => (
                                    <Box
                                        key={social.id}
                                        display="flex"
                                        flexDirection="column"
                                        justifyContent="flex-start"
                                        alignItems="flex-start"
                                        py={1}
                                        sx={{ mt: 4 }}
                                    >
                                        <Box display="flex" alignItems="center">
                                            <Typography style={{ verticalAlign: 'middle', marginRight: '8px', width: '30px', height: '30px', color: '#F15625' }}>
                                                {social.platform === 'Instagram' ? <InstagramIcon sx={{ width: '30px', height: '28px', fontSize: 20, marginRight: 1, color: '#F15625' }} /> :
                                                    social.platform === 'Twitter' ? <RxTwitterLogo style={{ width: '30px', height: '28px',  color: '#F15625' }} /> :
                                                        social.platform === 'YouTube' ? <YouTubeIcon sx={{ width: '30px', height: '28px', fontSize: 20, marginRight: 1, color: '#F15625' }} /> :
                                                            social.platform === 'Facebook' ? <FacebookIcon sx={{ width: '30px', height: '28px', fontSize: 20, marginRight: 1, color: '#F15625' }} /> :
                                                                <CiLinkedin style={{ width: '30px', height: '32px',  color: '#F15625' }} />}
                                            </Typography>
                                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                                {social.url}
                                            </Typography>
                                        </Box>
                                    </Box>
                                ))) : (
                                <Typography variant="body1" color="text.secondary" sx={{ mt: 2, paddingLeft: '10px' }}>
                                    No social link found.
                                </Typography>
                            )}

                        </Box>

                        <Box sx={{ mb: 5, mt: 5 }}>
                            <Typography variant="h5" gutterBottom>
                                <img alt="Attachments Icon" src='/assets/images/employer/attachments.svg' style={{ verticalAlign: 'middle', color: '#F15625', width: '30px', height: '22px', marginRight: '8px', marginTop: '-8px' }} />

                                Attach CV
                            </Typography>
                            <Divider sx={{ mb: 2, mt: 4 }} />

                            {fetchedAttachment?.cv_name &&
                                <Box
                                    display="flex"
                                    justifyContent="space-between"
                                    py={1}
                                    sx={{ mt: 4 }}
                                >
                                    <Box display="flex" alignItems="center" justifyContent={'center'}>
                                        <IoDocumentTextOutline
                                            style={{
                                                verticalAlign: 'top',
                                                marginRight: '8px',
                                                width: '30px',
                                                height: '30px',
                                                color: '#F15625',
                                            }}
                                        />
                                        <a href={fetchedAttachment?.cv_url} target='_blank' style={{ textDecoration: "none", color: 'black' }}>
                                            <Box display={'flex'} flexDirection={'column'}>
                                                <Typography variant="body2" sx={{ fontWeight: 'bold', cursor: 'pointer', }}>
                                                    {fetchedAttachment?.cv_name}
                                                </Typography>

                                            </Box>
                                        </a>
                                    </Box>
                                </Box>
                            }

                        </Box>
                    </Box>

                    <Dashboardfooter layoutQuery={layoutQuery} />
                </>)
    );
};

export default ApplicantProfile;
