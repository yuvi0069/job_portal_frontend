"use client";
import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';

import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import ExperienceSection from './experince';
import Personal from './personal';
import Skills from './skills';
import Educations from './education';
import SocialLinks from './sociallinks'
import Attachments from './attachments';
import { CiLinkedin } from 'react-icons/ci';
import { RxTwitterLogo } from 'react-icons/rx';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { LoadingScreen } from 'src/components/loading-screen';

interface Experience {
    id: number;
    role: string;
    company: string;
    // location: string;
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
const Profile: React.FC = () => {
    const [skills, setSkills] = useState([
        { id: 1, skill: 'Hair Styling', level: 'Expert' },
        { id: 2, skill: 'Skincare Treatments', level: 'Expert' },
        { id: 3, skill: 'Salon Management', level: 'Expert' },
    ]);
    const [fetchedExperiences, setFetchedExperiences] = useState<Experience[]>([]);
    const [fetchedEducation, setFetchedEducation] = useState<Education[]>([]);
    const [fetchedSkill, setFetchedSkill] = useState<Skill[]>([]);
    const [fetchedSocialMedia, setFetchedSocialMedia] = useState<socialMedia[]>([]);
    const [fetchedAttachment, setFetchedAttachment] = useState();
    const [fetchedProfile, setFetchedProfile] = useState();
    const [loading, setLoading] = useState(false);

    const [social, setSocial] = useState([
        { id: 1, name: 'https://linkedin.com', logo: <CiLinkedin style={{ width: '30px', height: '32px', color: 'rgb(2, 112, 173)' }} /> },
        { id: 2, name: 'https://twitter.com', logo: <RxTwitterLogo style={{ width: '30px', height: '28px', color: 'rgb(28, 150, 232)' }} /> },
    ]);

    const layoutQuery: Breakpoint = 'md';
    const anchorStyles = {
        textDecoration: 'none',
        color: '#F15625',
        fontWeight: 'bold',
    };

    const token = localStorage.getItem('Token');

    const fetchExperiences = async () => {
        setLoading(true);
        try {
            const response = await axios.get(api_route.GetJobSeekerProfile, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                },
            });
            // setFetchedExperiences(response?.data?.userData?.userDetails?.experience);
            // setFetchedEducation(response?.data?.userData?.userDetails?.education);
            // setFetchedSkill(response?.data?.userData?.userDetails?.skills);
            // setFetchedSocialMedia(response?.data?.userData?.userDetails?.social_media);
            // setFetchedAttachment(response?.data?.userData?.userDetails)
            setFetchedProfile(response?.data?.userData)
            localStorage.setItem("Profile Completion", response?.data?.userData?.userDetails?.profile_completion ? response?.data?.userData?.userDetails?.profile_completion : 0);
            // console.log('Fetched Experiences:', response.data.userData.userDetails.cv_url);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching experiences:', error.response ? error.response.data : error.message);
        }
    };

    useEffect(() => {
        fetchExperiences();
    }, []);

    const fetchExp = async () => {
        setLoading(true);
        try {
            const response = await axios.get(api_route.GetExperience, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                },
            });
            setFetchedExperiences(response?.data?.existingExperience);
            console.log('Fetched Experiences:', fetchedExperiences);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching experiences:', error.response ? error.response.data : error.message);
        }
    };

    useEffect(() => {
        fetchExp();
    }, []);

    const fetchEdu = async () => {
        setLoading(true);
        try {
            const response = await axios.get(api_route.GetEducation, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                },
            });
            setFetchedEducation(response?.data?.existingEducation);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching educations:', error.response ? error.response.data : error.message);
        }
    };

    useEffect(() => {
        fetchEdu();
    }, []);

    const fetchSkill = async () => {
        setLoading(true);
        try {
            const response = await axios.get(api_route.GetSkills, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                },
            });
            setFetchedSkill(response?.data?.existingSKills)
            setLoading(false);
        } catch (error) {
            console.error('Error fetching skills:', error.response ? error.response.data : error.message);
        }
    };

    useEffect(() => {
        fetchSkill();
    }, []);

    const fetchSocial = async () => {
        setLoading(true);
        try {
            const response = await axios.get(api_route.GetSocial, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                },
            });
            setFetchedSocialMedia(response?.data?.social_media_data)
            setLoading(false);
        } catch (error) {
            console.error('Error fetching Social media links:', error.response ? error.response.data : error.message);
        }
    };

    useEffect(() => {
        fetchSocial();
    }, []);

    const fetchCV = async () => {
        setLoading(true);
        try {
            const response = await axios.get(api_route.GetCV, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                },
            });
            setFetchedAttachment(response?.data?.data)
            console.log('fetchedAttachment',response?.data?.data)
            setLoading(false);
        } catch (error) {
            console.error('Error fetching attachments', error.response ? error.response.data : error.message);
        }
    };

    useEffect(() => {
        fetchCV();
    }, []);

    return (
        loading ? (
            <LoadingScreen />
        ) : (
            <>
                <Box sx={{ p: 2, padding: '30px', backgroundColor: "white", borderRadius: "5px" }}>
                    <Personal profile={fetchedProfile} fetchExperiences={fetchExperiences} />
                    <ExperienceSection experiences={fetchedExperiences} fetchExp={fetchExp} />
                    <Educations education={fetchedEducation} fetchEdu={fetchEdu} />
                    <Skills skills={fetchedSkill} fetchSkill={fetchSkill} />
                    <SocialLinks mediaLink={fetchedSocialMedia} fetchSocial={fetchSocial} />
                    <Attachments attachment={fetchedAttachment} fetchCV={fetchCV} />
                </Box>

                <Dashboardfooter layoutQuery={layoutQuery} />
            </>)
    );
};

export default Profile;
