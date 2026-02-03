"use client";
import React, { useEffect, useState } from 'react';
import { Box, Typography, Avatar, Grid, Divider, Card, CardContent, Button, IconButton, Dialog, DialogContent, DialogTitle, DialogActions, MenuItem, Stack } from '@mui/material';
import { IoCloudUploadOutline, IoDocumentTextOutline } from "react-icons/io5";
import { Field, RHFSelect, RHFTextField } from 'src/components/hook-form';
import { useForm, FormProvider } from 'react-hook-form';
import { AiOutlineDelete } from "react-icons/ai";
import { FiEdit3, FiExternalLink } from "react-icons/fi";
import { CiLinkedin } from "react-icons/ci";
import { RxTwitterLogo } from "react-icons/rx";
import { RHFFileUpload } from 'src/components/hook-form/rhf-fileupload';
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { log } from 'console';
import { LoadingButton } from '@mui/lab';

const Profile: React.FC = () => {

    const layoutQuery: Breakpoint = 'md';
    const anchorStyles = {
        textDecoration: 'none',
        color: '#F15625',
        fontWeight: 'bold',
    };

    const experienceSchema = Yup.object().shape({
        role: Yup.string().required("Role is required"),
        company: Yup.string().required("Company is required"),
        logo: Yup.string().url("Logo URL must be a valid URL").required("Logo URL is required"),
        location: Yup.string().required("Location is required"),
        timeline: Yup.string().required("Timeline is required"),
        activities: Yup.string().required("Activities are required"),
    });

    const educationSchema = Yup.object().shape({
        academy: Yup.string().required('Academy name is required'),
        certification: Yup.string().required('Certification is required'),
        role: Yup.string().required('Role is required'),
        grade: Yup.string().required('Grade is required'),
        timeline: Yup.string().required('Timeline is required'),
        logo: Yup.string().url('Enter a valid URL').required('Logo URL is required'),
        summary: Yup.string().required('Summary is required'),
    });

    const skillsSchema = Yup.object().shape({
        skill: Yup.string().required('Skill name is required'),
        level: Yup.string().required('Skill level is required'),
    });



    const [profiles, setProfile] = useState({
        name: 'Shri Gupta',
        email: 'shrigupta@gmail.com',
        gender: 'Male',
        phone: '+918987654545',
        location: 'Mumbai, India'
    });

    const [experiences, setExperiences] = useState([
        {
            id: 1,
            role: 'Salon Manager',
            company: 'Loreal',
            logo: '/assets/images/employer/companylogoprofile.svg',
            location: 'Delhi, India',
            timeline: 'January 2024 - Present',
            activities: 'Managed day-to-day operations...',
        },
        {
            id: 2,
            role: 'Hair Stylist',
            company: 'Lakme',
            logo: '/assets/images/employer/companylogoprofile_2.svg',
            location: 'Mumbai, India',
            timeline: 'January 2024 - Present',
            activities: 'Managed day-to-day operations...',
        }
    ]);

    const [education, setEducation] = useState([
        {
            id: 1,
            academy: 'International Academy of Hair Design',
            logo: '/assets/images/employer/companylogoprofile_2.svg',
            certification: 'Advanced Hairstyling & Color Techniques',
            role: 'Hair Styling & Color',
            grade: 'A+',
            timeline: '2020-2021',
            summary: 'Comprehensive training...',
        },
        {
            id: 2,
            academy: 'Beauty Academy International',
            logo: '/assets/images/employer/companylogoprofile.svg',
            certification: 'Advanced Hairstyling & Color Techniques',
            role: 'Hair Styling & Color',
            grade: 'A+',
            timeline: '2020-2021',
            summary: 'Comprehensive training...',
        }
    ]);

    const skillLevels = [
        { value: 'Beginner', label: 'Beginner' },
        { value: 'Intermediate', label: 'Intermediate' },
        { value: 'Expert', label: 'Expert' }
    ];

    const [skills, setSkills] = useState([
        { id: 1, skill: 'Hair Styling', level: 'Expert' },
        { id: 2, skill: 'Skincare Treatments', level: 'Expert' },
        { id: 3, skill: 'Salon Management', level: 'Expert' },
    ]);

    const [social, setSocial] = useState([
        { id: 1, name: 'https://linkedin.com', logo: <CiLinkedin style={{ width: '30px', height: '32px', color: 'rgb(2, 112, 173)' }} /> },
        { id: 2, name: 'https://twitter.com', logo: <RxTwitterLogo style={{ width: '30px', height: '28px', color: 'rgb(28, 150, 232)' }} /> },
    ]);

    const [attachments, setAttachments] = useState([
        { id: 1, name: 'Resume-SalonProfessional.pdf', type: 'Resume', size: '1.2 MB' },
        { id: 2, name: 'Portfolio.pdf', type: 'Portfolio', size: '1.2 MB' },
    ]);

    const [openProfileDialog, setOpenProfileDialog] = useState(false);
    const [openExperienceDialog, setOpenExperienceDialog] = useState(false);
    const [openEducationDialog, setOpenEducationDialog] = useState(false);
    const [openSkillsDialog, setOpenSkillsDialog] = useState(false);
    const [openSocialDialog, setOpenSocialDialog] = useState(false);
    const [openAttachmentDialog, setOpenAttachmentDialog] = useState(false);

    const [currentItem, setCurrentItem] = useState<any>(null);
    const [dialogType, setDialogType] = useState('');

    const handleEditClick = (item: any, type: string) => {
        setDialogType(type);
        setCurrentItem(item);

        if (type === 'profiles') setOpenProfileDialog(true);
        else if (type === 'experience') {
            setOpenExperienceDialog(true);
            editExperienceMethod.reset({
                role: item.role || '',
                company: item.company || '',
                logo: item.logo || '',
                location: item.location || '',
                timeline: item.timeline || '',
                activities: item.activities || '',
            });
        }
        else if (type === 'education') {
            setOpenEducationDialog(true);
            editeducationMethod.reset({
                academy: item.academy || '',
                certification: item.certification || '',
                role: item.role || '',
                grade: item.grade || '',
                timeline: item.timeline || '',
                logo: item.logo || '',
                summary: item.summary || '',
            });
        }
        else if (type === 'skills') {
            setOpenSkillsDialog(true);
            editskillMethod.reset({
                skill: item.skill || '',
                level: item.level || '',
            });
        }

    };


    const handleCloseDialog = () => {
        setOpenProfileDialog(false);
        setOpenExperienceDialog(false);
        setOpenEducationDialog(false);
        setOpenSkillsDialog(false);
        setOpenSocialDialog(false);
        setOpenAttachmentDialog(false);
    };

    const handleSaveChanges = (data: any) => {
        if (dialogType === 'profiles') {
            setProfile(data);
        }
        else if (dialogType === 'experience') {
            setExperiences((prev) => {
                const updated = prev.map((exp) => {
                    if (exp.id === currentItem.id) {
                        return { ...exp, ...data };
                    }
                    return exp;
                });
                return updated;
            });
        }
        else if (dialogType === 'education') {
            setEducation((prev) => {
                const eduupdated = prev.map((edu) => {
                    if (edu.id === currentItem.id) {
                        return { ...edu, ...data };
                    }
                    return edu;
                });
                return eduupdated;
            });
        } else if (dialogType === 'skills') {
            setSkills((prev) => {
                const skillupdated = prev.map((skill) => {
                    if (skill.id === currentItem.id) {
                        return { ...skill, ...data };
                    }
                    return skill;
                });
                return skillupdated;
            });
        }
        else if (dialogType === 'social') {
            setAttachments(prev => prev.map(social => social.id === currentItem.id ? { ...social, ...data } : social));
        } else if (dialogType === 'attachments') {
            setAttachments(prev => prev.map(attach => attach.id === currentItem.id ? { ...attach, ...data } : attach));
        }
        handleCloseDialog();
    };

    const handleDeleteClick = (itemId: number, section: string) => {
        if (section === 'experience') {
            setExperiences(prev => prev.filter(exp => exp.id !== itemId));
        } else if (section === 'education') {
            setEducation(prev => prev.filter(edu => edu.id !== itemId));
        } else if (section === 'skills') {
            setSkills(prev => prev.filter(skill => skill.id !== itemId));
        } else if (section === 'social') {
            setSocial(prev => prev.filter(social => social.id !== itemId));
        } else if (section === 'attachments') {
            setAttachments(prev => prev.filter(attach => attach.id !== itemId));
        }
    };

    const [openAddExperienceDialog, setOpenAddExperienceDialog] = useState(false);
    const [openAddEducationDialog, setOpenAddEducationDialog] = useState(false);
    const [openAddSkillsDialog, setOpenAddSkillsDialog] = useState(false);
    const [openAddSocialDialog, setOpenAddSocialDialog] = useState(false);

    const profileMethods = useForm({
        defaultValues: {
            name: '',
            email: '',
            gender: '',
            phone: '',
            location: '',
            profilePhoto: ''
        },
    });

    const { control: controlProfile, handleSubmit: handleSubmitProfile, reset: resetProfile } = profileMethods

    useEffect(() => {
        if (currentItem) {
            profileMethods.reset({
                name: currentItem.name || '',
                email: currentItem.email || '',
                gender: currentItem.gender || '',
                phone: currentItem.phone || '',
                location: currentItem.location || '',
            });
        }
    }, [currentItem, profileMethods]);


    const addExperienceMethod = useForm({
        resolver: yupResolver(experienceSchema),
        defaultValues: {
            role: '',
            company: '',
            logo: '',
            location: '',
            timeline: '',
            activities: '',
        },
    });

    const { control: controlAddExperience, handleSubmit: handleSubmitAddExperience, reset: resetAddExperience } = addExperienceMethod

    const editExperienceMethod = useForm({
        resolver: yupResolver(experienceSchema),
        defaultValues: {
            role: '',
            company: '',
            logo: '',
            location: '',
            timeline: '',
            activities: '',
        },
    });

    const { control: controlEditExperience, handleSubmit: handleSubmitEditExperience, reset: resetEditExperience } = editExperienceMethod

    const addeducationMethod = useForm({
        resolver: yupResolver(educationSchema),
        defaultValues: {
            academy: '',
            certification: '',
            role: '',
            grade: '',
            timeline: '',
            logo: '',
            summary: '',
        },
    });

    const { control: controlAddEducation, handleSubmit: handleSubmitAddEducation, reset: resetAddEducation } = addeducationMethod

    const editeducationMethod = useForm({
        resolver: yupResolver(educationSchema),
        defaultValues: {
            academy: '',
            certification: '',
            role: '',
            grade: '',
            timeline: '',
            logo: '',
            summary: '',
        },
    });

    const { control: controlEditEducation, handleSubmit: handleSubmitEditEducation, reset: resetEditEducation } = editeducationMethod


    const addskillMethod = useForm({
        resolver: yupResolver(skillsSchema),
        defaultValues: {
            skill: '',
            level: '',
        },
    });

    const { control: controlAddSkills, handleSubmit: handleSubmitAddSkills, reset: resetAddSkills } = addskillMethod

    const editskillMethod = useForm({
        resolver: yupResolver(skillsSchema),
        defaultValues: {
            skill: '',
            level: '',
        },
    });

    const { control: controlEditSkills, handleSubmit: handleSubmitEditSkills, reset: resetEditSkills } = editskillMethod

    const validationSocialSchema = Yup.object().shape({
        socialLinks: Yup.array().of(
            Yup.object().shape({
                platform: Yup.string().required('Platform is required'),
                url: Yup.string().url('Enter a valid URL').required('URL is required'),
            })
        ),
    });

    const socialmethods = useForm({
        resolver: yupResolver(validationSocialSchema),
        defaultValues: {
            socialLinks: [{ platform: '', url: '' }],
        },
    });
    const { control, reset, handleSubmit, setValue, watch } = socialmethods

    const attachment_methods = useForm({
        defaultValues: {
            cv: '',
        },
    });

    const methods = useForm({
        defaultValues: {
            socialLinks: [{ platform: '', url: '' }],
        },
    });


    const handleAddExperienceOpen = () => {
        setOpenAddExperienceDialog(true);
        addExperienceMethod.reset();
    };
    const handleAddExperienceClose = () => {
        setOpenAddExperienceDialog(false);
        editExperienceMethod.reset();
    };

    const handleAddEducationOpen = () => {
        setOpenAddEducationDialog(true);
        addeducationMethod.reset();
    };
    const handleAddEducationClose = () => {
        setOpenAddEducationDialog(false);
        editeducationMethod.reset();
    };

    const handleAddSkillsOpen = () => {
        setOpenAddSkillsDialog(true);
        addskillMethod.reset();
    }
    const handleAddSkillsClose = () => {
        setOpenAddSkillsDialog(false);
        editskillMethod.reset();
    };
    const handleAddSocialOpen = () => setOpenAddSocialDialog(true);
    const handleAddSocialClose = () => {
        setOpenAddSocialDialog(false);
    };
    const handleOpenAttachmentDialog = () => {
        setOpenAttachmentDialog(true);
    };
    const handleCloseAttachmentDialog = () => {
        setOpenAttachmentDialog(false);
    };

    const handleAddExperienceSubmit = (data: any) => {
        console.log('Experience:', data);
        handleAddExperienceClose();
    };
    const handleAddEducationSubmit = (data: any) => {
        console.log('Education:', data);
        handleAddEducationClose();
    };

    const handleAddSkillsSubmit = (data: any) => {
        console.log('Skills:', data);
        handleAddSkillsClose();
    };

    const selectOptions = [
        { label: 'Facebook', value: 'Facebook', icon: <FacebookIcon sx={{ fontSize: 20, marginRight: 1, color: '#F15625' }} /> },
        { label: 'Twitter', value: 'Twitter', icon: <TwitterIcon sx={{ fontSize: 20, marginRight: 1, color: '#F15625' }} /> },
        { label: 'Instagram', value: 'Instagram', icon: <InstagramIcon sx={{ fontSize: 20, marginRight: 1, color: '#F15625' }} /> },
        { label: 'YouTube', value: 'YouTube', icon: <YouTubeIcon sx={{ fontSize: 20, marginRight: 1, color: '#F15625' }} /> },
    ];

    const socialLinks = watch('socialLinks') ?? [];

    const handleAddRow = () => {
        setValue('socialLinks', [...socialLinks, { platform: '', url: '' }]);
    };

    const handleRemoveRow = (index: number) => {
        const updatedLinks = socialLinks.filter((_, idx) => idx !== index);
        setValue('socialLinks', updatedLinks);
    };

    const onSubmit = (data: any) => {
        console.log('Submitted Data:', data);
        reset()
        handleAddSocialClose()

    };



    const handleSaveAttachmentChanges = (data: any) => {

        if (data.cv) {
            console.log('Uploaded File:', data.cv);
        } else {
            console.log('No file uploaded');
        }
        if (data.cv) {
            const newAttachment = {
                id: attachments.length + 1,
                name: data.cv?.name,
                type: 'PDF',
                size: `${(data.cv?.size / 1024 / 1024).toFixed(2)} MB`,
            };

            setAttachments((prev) => [...prev, newAttachment]);
        }

        handleCloseDialog();
    };

    const [uploadedImage, setUploadedImage] = useState<string | null>(null); // Stores uploaded image preview
    const [avatarImage, setAvatarImage] = useState<string>('/assets/images/employer/savedcandidate/shri.svg');

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setUploadedImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAvatarSave = () => {
        if (uploadedImage) {
            setAvatarImage(uploadedImage); // Update avatar with uploaded image
        }
    };


    return (
        <>
            <Box sx={{ p: 2, padding: '30px', backgroundColor: "white", borderRadius: "5px" }}>
                <Typography variant="h4" component="h1" align="left" gutterBottom>
                    Profile
                    <Button
                        variant="contained"
                        size="small"
                        sx={{
                            float: 'right', textTransform: "none", backgroundColor: "#F156251A", color: '#F15625', mt: 10,
                            "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                        }}
                        onClick={() => handleEditClick(profiles, 'profiles')}
                    >
                        Edit
                    </Button>
                </Typography>

                <Box display="flex" gap={2} mb={3} sx={{ mt: 5 }}>
                    <Avatar
                        src={avatarImage}
                        alt="Applicant"
                        sx={{ width: 50, height: 50, mt: 1 }}
                    />
                    <Box>
                        <Typography variant="h4">{profiles.name}</Typography>
                        <Typography variant="subtitle2" color="text.secondary">
                            Salon Manager
                        </Typography>
                    </Box>
                </Box>
                <Grid container spacing={2} mb={6}>
                    <Grid item xs={6}>
                        <Typography>Email Address</Typography>
                        <Typography variant="subtitle1" sx={{ mt: 1 }}>
                            {profiles.email}
                        </Typography>
                    </Grid>
                    <Grid item xs={6}>
                        <Typography>Gender</Typography>
                        <Typography variant="subtitle1" sx={{ mt: 1 }}>
                            {profiles.gender}
                        </Typography>
                    </Grid>
                    <Grid item xs={6}>
                        <Typography>Phone Number</Typography>
                        <Typography variant="subtitle1" sx={{ mt: 1 }}>
                            {profiles.phone}
                        </Typography>
                    </Grid>
                    <Grid item xs={6}>
                        <Typography>Location</Typography>
                        <Typography variant="subtitle1" sx={{ mt: 1 }}>
                            {profiles.location}
                        </Typography>
                    </Grid>

                </Grid>

                <Box mb={3} sx={{ mt: 5 }}>
                    <Typography variant="h5" gutterBottom>
                        <img src='/assets/images/employer/experiences.svg' style={{ verticalAlign: 'middle', color: '#F15625', width: '30px', height: '23px', marginRight: '8px', marginTop: '-9px' }} />
                        Experiences
                        <Button
                            variant="contained"
                            size="small"
                            sx={{
                                float: 'right', textTransform: "none", backgroundColor: "#F156251A", color: '#F15625',
                                "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                            }}
                            onClick={handleAddExperienceOpen}
                        >
                            Add Experience
                        </Button>
                    </Typography>
                    <Divider sx={{ mb: 2, mt: 4 }} />
                    {experiences.map((experience, index) => (
                        <Box key={index} display="flex" alignItems="flex-start" mb={2} sx={{ mt: 4 }}>
                            <Box mr={2}>
                                <img
                                    src={experience.logo}
                                    alt={`${experience.company} logo`}
                                    style={{ width: 50, height: 50, borderRadius: '50%' }}
                                />
                            </Box>
                            <Box sx={{ flex: 1 }}>
                                <Typography variant="subtitle1" fontWeight="bold">
                                    {experience.role}
                                </Typography>
                                <Typography variant="subtitle2" sx={{ mt: 1, color: '#1C1C1ECC' }}>
                                    {experience.company}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {experience.location} | {experience.timeline}
                                </Typography>
                                <Typography variant="body2" sx={{ mt: 1 }}>
                                    {experience.activities} <a href="#" style={anchorStyles}>See more</a>
                                </Typography>
                            </Box>
                            <Box>
                                <IconButton onClick={() => handleEditClick(experience, 'experience')}>
                                    <FiEdit3 color="#F15625" />
                                </IconButton>
                                <IconButton onClick={() => handleDeleteClick(experience.id, 'experience')}>
                                    <AiOutlineDelete color="#F15625" />
                                </IconButton>
                            </Box>
                        </Box>
                    ))}
                </Box>

                <Dialog open={openAddExperienceDialog} onClose={handleAddExperienceClose} maxWidth="sm" fullWidth>
                    <DialogTitle>
                        <img
                            src="/assets/images/jobseekersettings/close.svg"
                            alt="closeicon"
                            style={{ cursor: 'pointer', width: '10px', height: '10px', position: 'absolute', top: '30px', right: '20px' }}
                            onClick={handleAddExperienceClose}
                        />
                        Add Experience</DialogTitle>

                    <FormProvider {...addExperienceMethod}>
                        <form onSubmit={handleSubmitAddExperience(handleAddExperienceSubmit)}>
                            <DialogContent
                                sx={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    maxHeight: '300px',
                                    overflowY: 'auto',
                                    '&::-webkit-scrollbar': {
                                        display: 'none',
                                    },
                                    scrollbarWidth: 'none',
                                }}
                            >
                                <RHFTextField control={controlAddExperience} name="role" label="Role" sx={{ mb: 2 }} />
                                <RHFTextField control={controlAddExperience} name="company" label="Company" sx={{ mb: 2 }} />
                                <RHFTextField control={controlAddExperience} name="logo" label="Logo URL" sx={{ mb: 2 }} />
                                <RHFTextField control={controlAddExperience} name="location" label="Location" sx={{ mb: 2 }} />
                                <RHFTextField control={controlAddExperience} name="timeline" label="Timeline" sx={{ mb: 2 }} />
                                <RHFTextField control={controlAddExperience} name="activities" label="Activities" multiline rows={3} sx={{ mb: 2 }} />
                            </DialogContent>

                            <DialogActions
                                sx={{
                                    padding: '16px',
                                    background: 'white',
                                    justifyContent: 'space-between',
                                }}
                            >
                                <Button
                                    onClick={handleAddExperienceClose}
                                    variant="contained"
                                    sx={{
                                        textTransform: 'none',
                                        backgroundColor: '#F156251A',
                                        color: '#F15625',
                                        "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                                    }}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" variant="contained" color="primary">
                                    Save
                                </Button>
                            </DialogActions>
                        </form>
                    </FormProvider>
                </Dialog>





                <Box mb={8} sx={{ mt: 5 }}>
                    <Typography variant="h5" gutterBottom>
                        <img src='/assets/images/employer/education.svg' style={{ verticalAlign: 'middle', color: '#F15625', width: '30px', height: '23px', marginRight: '8px', marginTop: '-9px' }} />
                        Education & Certification
                    </Typography>
                    <Button
                        variant="contained"
                        size="small"
                        sx={{
                            float: 'right', textTransform: "none", backgroundColor: "#F156251A", color: '#F15625', mt: -4,
                            "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                        }}
                        onClick={handleAddEducationOpen}
                    >
                        Add Education
                    </Button>
                    <Divider sx={{ mb: 2, mt: 4 }} />
                    {education.map((cert, index) => (
                        <Box key={index} display="flex" alignItems="flex-start" mb={2} sx={{ mt: 4 }}>
                            <Box flexShrink={0} mr={2}>
                                <img
                                    src={cert.logo}
                                    alt={`${cert.academy} logo`}
                                    style={{ width: 50, height: 50, borderRadius: '50%' }} />
                            </Box>
                            <Box sx={{ flex: 1 }}>
                                <Typography variant="subtitle1" fontWeight="bold" >
                                    {cert.academy}
                                </Typography>
                                <Typography variant="subtitle2" >
                                    {cert.certification}
                                </Typography>
                                <Typography variant="body2" >
                                    {cert.role}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Grade: {cert.grade} | {cert.timeline}
                                </Typography>
                                <Typography variant="body2" sx={{ mt: 1 }}>
                                    {cert.summary}
                                    <a href="#" style={anchorStyles}>
                                        See more
                                    </a>
                                </Typography>
                            </Box>
                            <Box>
                                <IconButton onClick={() => handleEditClick(cert, 'education')}>
                                    <FiEdit3 color="#F15625" />
                                </IconButton>
                                <IconButton onClick={() => handleDeleteClick(cert.id, 'education')}>
                                    <AiOutlineDelete color="#F15625" />
                                </IconButton>
                            </Box>
                        </Box>
                    ))}

                </Box>

                <Dialog open={openAddEducationDialog} onClose={handleAddEducationClose} maxWidth="sm" fullWidth>
                    <DialogTitle>
                        <img
                            src="/assets/images/jobseekersettings/close.svg"
                            alt="closeicon"
                            style={{ cursor: 'pointer', width: '10px', height: '10px', position: 'absolute', top: '30px', right: '20px' }}
                            onClick={handleAddEducationClose}
                        />
                        Add Education
                    </DialogTitle>
                    <FormProvider {...addeducationMethod}>
                        <form onSubmit={handleSubmitAddEducation(handleAddEducationSubmit)}>
                            <DialogContent
                                sx={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    maxHeight: '300px',
                                    overflowY: 'auto',
                                    '&::-webkit-scrollbar': {
                                        display: 'none',
                                    },
                                    scrollbarWidth: 'none',
                                }}
                            >
                                <RHFTextField control={controlAddEducation} name="academy" label="Academy" sx={{ mb: 2 }} />
                                <RHFTextField control={controlAddEducation} name="logo" label="Logo URL" sx={{ mb: 2 }} />
                                <RHFTextField control={controlAddEducation} name="certification" label="Certification" sx={{ mb: 2 }} />
                                <RHFTextField control={controlAddEducation} name="role" label="Role" sx={{ mb: 2 }} />
                                <RHFTextField control={controlAddEducation} name="grade" label="Grade" sx={{ mb: 2 }} />
                                <RHFTextField control={controlAddEducation} name="timeline" label="Timeline" sx={{ mb: 2 }} />
                                <RHFTextField control={controlAddEducation} name="summary" label="Summary" multiline rows={3} sx={{ mb: 2 }} />
                            </DialogContent>
                            <DialogActions
                                sx={{
                                    padding: '16px',
                                    background: 'white',
                                    justifyContent: 'space-between',
                                }}
                            >
                                <Button onClick={handleAddEducationClose}
                                    variant="contained"
                                    sx={{
                                        textTransform: 'none',
                                        backgroundColor: '#F156251A',
                                        color: '#F15625',
                                        "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                                    }}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" variant="contained" color="primary">
                                    Save
                                </Button>
                            </DialogActions>
                        </form>
                    </FormProvider>
                </Dialog>


                <Box mb={3} sx={{ mt: 2 }}>
                    <Typography variant="h5" gutterBottom>

                        <img src='/assets/images/employer/skills.svg' style={{ verticalAlign: 'middle', color: '#F15625', width: '60px', height: '40px', marginRight: '8px', marginTop: '-9px' }} />

                        Skills
                    </Typography>
                    <Button
                        variant="contained"
                        size="small"
                        sx={{
                            float: 'right', textTransform: "none", backgroundColor: "#F156251A", color: '#F15625', mt: -4,
                            "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                        }}
                        onClick={handleAddSkillsOpen}
                    >
                        Add Skills
                    </Button>
                    <Grid container spacing={2} sx={{ mt: 3 }}>
                        {skills.map((skill, index) => (
                            <Grid item xs={6} key={index}>
                                <Card sx={{ borderRadius: '10px', position: 'relative' }}>
                                    <CardContent>
                                        <Typography variant="subtitle1">{skill.skill}</Typography>
                                        <Typography variant="body2">
                                            {skill.level}
                                        </Typography>
                                    </CardContent>
                                    <Box sx={{ position: 'absolute', top: 20, right: 8 }}>
                                        <IconButton onClick={() => handleEditClick(skill, 'skills')}>
                                            <FiEdit3 color="#F15625" />
                                        </IconButton>
                                        <IconButton onClick={() => handleDeleteClick(skill.id, 'skills')}>
                                            <AiOutlineDelete color="#F15625" />
                                        </IconButton>
                                    </Box>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                <Dialog open={openAddSkillsDialog} onClose={handleAddSkillsClose} maxWidth="sm" fullWidth>
                    <DialogTitle>
                        <img
                            src="/assets/images/jobseekersettings/close.svg"
                            alt="closeicon"
                            style={{ cursor: 'pointer', width: '10px', height: '10px', position: 'absolute', top: '30px', right: '20px' }}
                            onClick={handleAddSkillsClose}
                        />
                        Add Skill
                    </DialogTitle>
                    <form onSubmit={handleSubmitAddSkills(handleAddSkillsSubmit)}>
                        <DialogContent
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                maxHeight: '300px',
                                overflowY: 'auto',
                                '&::-webkit-scrollbar': {
                                    display: 'none',
                                },
                                scrollbarWidth: 'none',
                            }}
                        >
                            <RHFTextField control={controlAddSkills} name="skill" label="Skill" sx={{ mb: 2 }} />
                            <RHFSelect control={controlAddSkills} name="level" label="Skill Level" sx={{ mb: 2 }}>
                                {skillLevels.map((level) => (
                                    <MenuItem key={level.value} value={level.value}>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            {level.value}
                                        </Box>
                                    </MenuItem>
                                ))}
                            </RHFSelect>
                        </DialogContent>
                        <DialogActions
                            sx={{
                                padding: '16px',
                                background: 'white',
                                justifyContent: 'space-between',
                            }}
                        >
                            <Button onClick={handleAddSkillsClose}
                                sx={{
                                    textTransform: 'none',
                                    backgroundColor: '#F156251A',
                                    color: '#F15625',
                                    "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                                }}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" variant="contained" color="primary">
                                Save
                            </Button>
                        </DialogActions>
                    </form>
                </Dialog>

                <Box sx={{ mb: 5, mt: 5 }}>
                    <Typography variant="h5" gutterBottom>
                        <img src='/assets/images/employer/social.svg' style={{ verticalAlign: 'middle', color: '#F15625', width: '30px', height: '21px', marginRight: '8px', marginTop: '-7px' }} />

                        Social Links
                    </Typography>
                    <Divider sx={{ mb: 2, mt: 4 }} />
                    <Button
                        variant="contained"
                        size="small"
                        sx={{
                            float: 'right', textTransform: "none", backgroundColor: "#F156251A", color: '#F15625', mt: -9,
                            "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                        }}
                        onClick={handleAddSocialOpen}
                    >
                        Add Social Links
                    </Button>
                    {social.map((social, index) => (
                        <Box
                            key={index}
                            display="flex"
                            justifyContent="space-between"
                            py={1}
                            sx={{ mt: 4 }}
                        >
                            <Box display="flex" alignItems="center">
                                <Typography
                                    style={{
                                        verticalAlign: 'middle',
                                        marginRight: '8px',
                                        width: '30px',
                                        height: '30px',
                                        color: '#F15625',
                                    }}
                                >
                                    {social.logo}
                                </Typography>
                                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                    {social.name}
                                </Typography>
                            </Box>
                            <Box display="flex" alignItems="center" mt={0.5}>
                                <Box >
                                    <IconButton onClick={() => handleDeleteClick(social.id, 'social')}>
                                        <AiOutlineDelete color="#F15625" />
                                    </IconButton>
                                </Box>
                            </Box>
                        </Box>
                    ))}
                </Box>
                <FormProvider {...socialmethods}>
                    <Dialog open={openAddSocialDialog} onClose={handleAddSocialClose}
                        sx={{
                            '& .MuiPaper-root': {
                                width: '50%',
                                maxWidth: '90vw',
                                height: 'auto',
                                maxHeight: '90vh',
                                padding: 2,
                                position: 'relative',
                            },
                        }}
                    >
                        <DialogTitle>
                            Add Social Links
                            <img
                                src="/assets/images/jobseekersettings/close.svg"
                                alt="closeicon"
                                onClick={handleAddSocialClose}
                                style={{
                                    cursor: 'pointer',
                                    width: '10px',
                                    height: '10px',
                                    position: 'absolute',
                                    top: '20px',
                                    right: '20px',
                                }}
                            />
                        </DialogTitle>

                        <form onSubmit={socialmethods.handleSubmit(onSubmit)}>
                            <DialogContent
                                sx={{
                                    width: '100%',
                                    overflowX: 'hidden',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    position: 'relative',

                                }}
                            >

                                <Grid container spacing={3}>
                                    {socialLinks.map((_, index) => (
                                        <Grid item xs={12} key={index}>
                                            <Typography sx={{ mb: '5px', ml: '2px', display: 'flex', alignItems: 'center' }}>
                                                Social Link {index + 1}
                                            </Typography>

                                            <Box sx={{ width: '100%', display: 'flex', alignItems: 'center' }}>
                                                <Grid item xs={3}>
                                                    <RHFSelect
                                                        name={`socialLinks[${index}].platform`}
                                                        control={control}
                                                        label={<Box sx={{ display: 'flex', alignItems: 'center' }}>Select</Box>}

                                                    >
                                                        {selectOptions.map((opt) => (
                                                            <MenuItem key={opt.value} value={opt.value}>
                                                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                                    {opt.icon}
                                                                    {opt.label}
                                                                </Box>
                                                            </MenuItem>
                                                        ))}
                                                    </RHFSelect>
                                                </Grid>

                                                <Grid item xs={8} sx={{ paddingLeft: '10px' }}>
                                                    <Field.Text
                                                        name={`socialLinks[${index}].url`}
                                                        label="Provide link or url..."
                                                        fullWidth
                                                        control={control}
                                                        sx={{ backgroundColor: 'white', borderRadius: '4px' }}
                                                    />
                                                </Grid>

                                                <Grid item xs={1} sx={{ paddingLeft: '10px' }}>
                                                    <Button
                                                        variant="contained"
                                                        onClick={() => handleRemoveRow(index)}
                                                        disabled={socialLinks.length === 1}
                                                        sx={{
                                                            backgroundColor: '#F1F2F4',
                                                            color: 'black',
                                                            paddingInline: '5px',
                                                            paddingBlock: '16px',
                                                            borderRadius: '4px',
                                                        }}
                                                    >
                                                        <img
                                                            src="/assets/images/employeraccount/socialmediaclose.svg"
                                                            alt="close"
                                                            style={{ width: 22, height: 22 }}
                                                        />
                                                    </Button>
                                                </Grid>
                                            </Box>
                                        </Grid>
                                    ))}

                                    <Grid item xs={12} sx={{ paddingLeft: '10px' }}>
                                        <Box
                                            sx={{
                                                width: '99%',
                                                display: 'flex',
                                                background: '#F1F2F4',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                padding: '12px',
                                                borderRadius: '8px',
                                                cursor: 'pointer'
                                            }}
                                            onClick={handleAddRow}
                                        >
                                            <img
                                                src="/assets/images/employeraccount/addicon.svg"
                                                alt="add"
                                                style={{ width: 24, height: 22, marginRight: '8px' }}
                                            />
                                            <Typography sx={{ color: '#F15625', fontWeight: 500 }}>
                                                Add New Social Link
                                            </Typography>
                                        </Box>
                                    </Grid>

                                    <Grid item>
                                        <Stack direction="row" sx={{ paddingBottom: '40px' }} gap={3}>

                                            <LoadingButton
                                                variant="contained"
                                                color="primary"
                                                type="submit"
                                                sx={{
                                                    position: 'absolute',
                                                    bottom: 16,
                                                    right: 16,
                                                }}
                                            >
                                                Save Changes
                                            </LoadingButton>

                                            <LoadingButton
                                                variant="contained"
                                                color="primary"
                                                onClick={handleAddSocialClose}
                                                sx={{
                                                    position: 'absolute',
                                                    bottom: 16,
                                                    left: 16,
                                                    textTransform: "none", backgroundColor: "#F156251A", color: '#F15625',
                                                    "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                                                }}
                                            >
                                                Cancel
                                            </LoadingButton>
                                        </Stack>
                                    </Grid>
                                </Grid>
                            </DialogContent>
                        </form>

                    </Dialog>
                </FormProvider>

                <Box sx={{ mb: 5, mt: 5 }}>
                    <Typography variant="h5" gutterBottom>
                        <img alt="Attachments Icon" src='/assets/images/employer/attachments.svg' style={{ verticalAlign: 'middle', color: '#F15625', width: '30px', height: '22px', marginRight: '8px', marginTop: '-8px' }} />

                        Attachments
                    </Typography>
                    <Divider sx={{ mb: 2, mt: 4 }} />
                    <Button
                        variant="contained"
                        size="small"
                        sx={{
                            float: 'right', textTransform: "none", backgroundColor: "#F156251A", color: '#F15625', mt: -9,
                            "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                        }}
                        onClick={handleOpenAttachmentDialog}
                    >
                        Add Attachments
                    </Button>
                    {attachments.map((attachment, index) => (
                        <Box
                            key={index}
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
                                <Box display={'flex'} flexDirection={'column'}>
                                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                        {attachment.name}
                                    </Typography>
                                    <Box display={'flex'}>
                                        <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
                                            {attachment.type}
                                        </Typography>

                                        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.3 }}>
                                            {attachment.size}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                            <Box display="flex" alignItems="center" mt={0.5}>

                                <Box>
                                    <IconButton onClick={() => handleDeleteClick(attachment.id, 'attachments')}>
                                        <AiOutlineDelete color="#F15625" />
                                    </IconButton>
                                </Box>
                            </Box>
                        </Box>
                    ))}
                </Box>
                <Dialog open={openAttachmentDialog} onClose={handleCloseDialog}>
                    <DialogTitle>Add Attachment
                        <img
                            src="/assets/images/jobseekersettings/close.svg"
                            alt="closeicon"
                            style={{ cursor: 'pointer', width: '10px', height: '10px', position: 'absolute', top: '20px', right: '20px', }}
                            onClick={handleCloseDialog}
                        />
                    </DialogTitle>
                    <DialogContent>
                        <FormProvider {...methods}>
                            <form onSubmit={methods.handleSubmit(handleSaveAttachmentChanges)}>
                                <RHFFileUpload
                                    control={methods.control}
                                    typography="Upload"
                                    typography1="or drop here"
                                    para="Only PDF format availble. Max file size 12 MB."
                                    name="cv"
                                    height="200px"
                                />
                                <Button
                                    type="button"
                                    variant="contained"
                                    sx={{
                                        textTransform: "none", backgroundColor: "#F156251A", color: '#F15625', mb: 3, mt: 1,
                                        "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                                    }}
                                    onClick={handleCloseDialog}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    color="primary"
                                    sx={{ mb: 3, mt: 1, position: 'absolute', left: '66%' }}
                                >
                                    Save Changes
                                </Button>
                            </form>
                        </FormProvider>
                    </DialogContent>
                </Dialog>


                <Dialog open={openProfileDialog} onClose={handleCloseDialog}>
                    <DialogTitle>Edit Profile
                        <img
                            src="/assets/images/jobseekersettings/close.svg"
                            alt="closeicon"
                            style={{ cursor: 'pointer', width: '10px', height: '10px', position: 'absolute', top: '20px', right: '20px', }}
                            onClick={handleCloseDialog}
                        />
                    </DialogTitle>
                    <DialogContent sx={{ position: 'relative' }}>
                        <FormProvider {...profileMethods}>
                            <form onSubmit={profileMethods.handleSubmit(handleSaveChanges)}>
                                <RHFTextField control={controlProfile} name="name" label="Full Name" sx={{ mb: 2 }} />
                                <RHFTextField control={controlProfile} name="email" label="Email" sx={{ mb: 2 }} />
                                <RHFTextField control={controlProfile} name="gender" label="Gender" sx={{ mb: 2 }} />
                                <RHFTextField control={controlProfile} name="phone" label="Phone" sx={{ mb: 2 }} />
                                <RHFTextField control={controlProfile} name="location" label="Location" sx={{ mb: 2 }} />

                                <Box
                                    sx={{
                                        width: '100%',
                                        paddingBlock: '10px',
                                        paddingInline: '5px',
                                        borderRadius: '5px'
                                    }}
                                >
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            paddingBottom: '5px',
                                            paddingLeft: '8px',
                                            color: '#637381',
                                            fontWeight: '500',
                                            fontSize: '13px'
                                        }}
                                    >
                                        Profile Photo
                                    </Typography>
                                    <Box
                                        onClick={() => document.getElementById('logoUpload')?.click()}
                                        sx={{
                                            border: '1px dashed #ccc',
                                            padding: '10px',
                                            textAlign: 'center',
                                            cursor: 'pointer',
                                            position: 'relative',
                                            height: '150px',
                                            width: '100%',
                                            borderRadius: '10px',
                                            overflow: 'hidden',
                                        }}
                                    >
                                        {uploadedImage ? (
                                            <img
                                                src={uploadedImage}
                                                alt="Uploaded Logo"
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                }}
                                            />
                                        ) : (
                                            <>
                                                <IoCloudUploadOutline
                                                    style={{
                                                        width: '50px',
                                                        height: '50px',
                                                        strokeWidth: 0,
                                                        color: 'rgb(173, 178, 186)'
                                                    }}
                                                />
                                                <Typography variant="body2" sx={{ marginTop: '10px' }}>
                                                    Browse photo or drop here
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{ color: '#888', fontSize: '12px' }}
                                                >
                                                    A photo larger than 400 pixels works best. Max photo size 5 MB.
                                                </Typography>
                                            </>
                                        )}
                                        <input
                                            name="logoupload"
                                            id="logoUpload"
                                            type="file"
                                            accept="image/*"
                                            style={{ display: 'none' }}
                                            onChange={handleFileUpload}
                                        />
                                    </Box>
                                </Box>
                                <Button
                                    type="button"
                                    variant="contained"
                                    sx={{
                                        textTransform: "none", backgroundColor: "#F156251A", color: '#F15625', mb: 3,
                                        "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                                    }}
                                    onClick={handleCloseDialog}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    color="primary"
                                    onClick={handleAvatarSave}
                                    sx={{ mb: 3, position: 'absolute', left: '76%' }}
                                >
                                    Save Changes
                                </Button>
                            </form>
                        </FormProvider>
                    </DialogContent>
                </Dialog>

                <Dialog open={openExperienceDialog} onClose={handleCloseDialog}>
                    <DialogTitle>Edit Experience
                        <img
                            src="/assets/images/jobseekersettings/close.svg"
                            alt="closeicon"
                            style={{ cursor: 'pointer', width: '10px', height: '10px', position: 'absolute', top: '20px', right: '20px', }}
                            onClick={handleCloseDialog}
                        />
                    </DialogTitle>
                    <DialogContent>
                        <FormProvider {...editExperienceMethod}>
                            <form onSubmit={editExperienceMethod.handleSubmit(handleSaveChanges)}>
                                <RHFTextField control={controlEditExperience} name="role" label="Role" sx={{ mb: 2 }} />
                                <RHFTextField control={controlEditExperience} name="company" label="Company" sx={{ mb: 2 }} />
                                <RHFTextField control={controlEditExperience} name="logo" label="Logo URL" sx={{ mb: 2 }} />
                                <RHFTextField control={controlEditExperience} name="location" label="Location" sx={{ mb: 2 }} />
                                <RHFTextField control={controlEditExperience} name="timeline" label="Timeline" sx={{ mb: 2 }} />
                                <RHFTextField control={controlEditExperience} name="activities" label="Activities" sx={{ mb: 2 }} />

                                <Button
                                    type="button"
                                    variant="contained"
                                    sx={{
                                        textTransform: "none", backgroundColor: "#F156251A", color: '#F15625', mb: 3,
                                        "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                                    }}
                                    onClick={handleCloseDialog}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    color="primary"
                                    sx={{
                                        mb: 3, position: 'absolute', left: '76%', '&:hover': {
                                            background: 'rgba(241, 86, 37, 0.1)',
                                            color: '#F15625',
                                        }
                                    }}
                                >
                                    Save Changes
                                </Button>
                            </form>
                        </FormProvider>
                    </DialogContent>
                </Dialog>

                <Dialog open={openEducationDialog} onClose={handleCloseDialog}>
                    <DialogTitle>Edit Education
                        <img
                            src="/assets/images/jobseekersettings/close.svg"
                            alt="closeicon"
                            style={{ cursor: 'pointer', width: '10px', height: '10px', position: 'absolute', top: '20px', right: '20px' }}
                            onClick={handleCloseDialog}
                        />
                    </DialogTitle>
                    <DialogContent sx={{ overflowY: 'hidden' }}>
                        <FormProvider {...editeducationMethod}>
                            <form onSubmit={editeducationMethod.handleSubmit(handleSaveChanges)}>
                                <RHFTextField
                                    control={controlEditEducation}
                                    name="academy"
                                    label="Academy"
                                    sx={{ mb: 2 }}
                                />
                                <RHFTextField
                                    control={controlEditEducation}
                                    name="certification"
                                    label="Certification"
                                    sx={{ mb: 2 }}
                                />
                                <RHFTextField
                                    control={controlEditEducation}
                                    name="role"
                                    label="Role"
                                    sx={{ mb: 2 }}
                                />
                                <RHFTextField
                                    control={controlEditEducation}
                                    name="grade"
                                    label="Grade"
                                    sx={{ mb: 2 }}
                                />
                                <RHFTextField
                                    control={controlEditEducation}
                                    name="timeline"
                                    label="Timeline"
                                    sx={{ mb: 2 }}
                                />
                                <RHFTextField
                                    control={controlEditEducation}
                                    name="logo"
                                    label="Logo"
                                    sx={{ mb: 2 }}
                                />
                                <RHFTextField
                                    control={controlEditEducation}
                                    name="summary"
                                    label="Summary"
                                    sx={{ mb: 2 }}
                                />
                                <Button
                                    type="button"
                                    variant="contained"
                                    sx={{
                                        textTransform: "none", backgroundColor: "#F156251A", color: '#F15625', mb: 3,
                                        "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                                    }}
                                    onClick={handleCloseDialog}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    color="primary"
                                    sx={{ mb: 3, position: 'absolute', left: '76%' }}
                                >
                                    Save Changes
                                </Button>
                            </form>
                        </FormProvider>
                    </DialogContent>
                </Dialog>


                <Dialog open={openSkillsDialog} onClose={handleCloseDialog}>
                    <DialogTitle sx={{ position: 'relative' }}>
                        Edit Skill
                        <img
                            src="/assets/images/jobseekersettings/close.svg"
                            alt="closeicon"
                            style={{ cursor: 'pointer', width: '10px', height: '10px', position: 'absolute', top: '20px', right: '20px' }}
                            onClick={handleCloseDialog}
                        />
                    </DialogTitle>
                    <DialogContent>
                        <FormProvider {...editskillMethod}>
                            <form onSubmit={editskillMethod.handleSubmit(handleSaveChanges)}>
                                <RHFTextField control={controlEditSkills} name="skill" label="Skill" sx={{ mb: 2 }} />
                                <RHFSelect control={controlEditSkills} name="level" label="Skill Level" sx={{ mb: 2 }}>
                                    {skillLevels.map((level) => (
                                        <MenuItem key={level.value} value={level.value}>
                                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                {level.value}
                                            </Box>
                                        </MenuItem>
                                    ))}
                                </RHFSelect>
                                <Button
                                    type="button"
                                    variant="contained"
                                    sx={{
                                        textTransform: "none", backgroundColor: "#F156251A", color: '#F15625', mb: 3,
                                        "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                                    }}
                                    onClick={handleCloseDialog}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    color="primary"
                                    sx={{ mb: 3, position: 'absolute', left: '66%' }}
                                >
                                    Save Changes
                                </Button>
                            </form>
                        </FormProvider>
                    </DialogContent>
                </Dialog>
            </Box>

            <Dashboardfooter layoutQuery={layoutQuery} />
        </>
    );
};

export default Profile;
