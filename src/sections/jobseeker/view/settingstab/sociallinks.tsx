import { DialogActions, DialogContentText, MenuItem, Stack } from '@mui/material';
import { DialogContent, DialogTitle, Grid } from '@mui/material';
import { Box, Button, Dialog, Divider, IconButton, Typography } from '@mui/material';
import React, { useState } from 'react';
import { FormProvider, useFieldArray, useForm } from 'react-hook-form';
import { AiOutlineDelete } from 'react-icons/ai';
import { CiLinkedin } from 'react-icons/ci';
import { RxTwitterLogo } from 'react-icons/rx';
import * as Yup from 'yup';
import { Field, RHFSelect } from 'src/components/hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { LoadingButton } from '@mui/lab';
import { SubmitHandler } from 'react-hook-form';
import axios from 'axios';
import { api_route } from 'src/api/api';

type FormSchema = {
    socialLinks?: { id: number, platform: string; url: string }[];
};

type Props = {
    mediaLink: any;
    fetchSocial: () => Promise<void>;
};

const SociallinksSection = ({ mediaLink, fetchSocial }: Props) => {
    const [openSocialDialog, setOpenSocialDialog] = useState(false);
    const [openAddSocialDialog, setOpenAddSocialDialog] = useState(false);
    const [currentItem, setCurrentItem] = useState<any>(null);
    const [alertDialogOpen, setAlertDialogOpen] = useState(false);
    const [deleteLink, setDeleteLink] = useState<any>(null);
    const token = localStorage.getItem('Token');
    const [social, setSocial] = useState([
        { id: 1, name: 'https://linkedin.com', logo: <CiLinkedin style={{ width: '30px', height: '32px', color: 'rgb(2, 112, 173)' }} /> },
        { id: 2, name: 'https://twitter.com', logo: <RxTwitterLogo style={{ width: '30px', height: '28px', color: 'rgb(28, 150, 232)' }} /> },
    ]);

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

    const { control, reset, handleSubmit, setValue, watch, formState: { isSubmitting, errors } } = socialmethods;

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'socialLinks',
    });


    const handleAddSocialOpen = () => setOpenAddSocialDialog(true);
    const handleAddSocialClose = () => setOpenAddSocialDialog(false);

    const socialLinks = watch('socialLinks') ?? [];

    const handleAddRow = () => {
        setValue('socialLinks', [...socialLinks, { platform: '', url: '' }]);
    };

    const handleRemoveRow = (index: number) => {
        const updatedLinks = socialLinks.filter((_, idx) => idx !== index);
        setValue('socialLinks', updatedLinks);
    };

    const handleSaveChanges = (data: any) => {
        setSocial(prev => prev.map(social => social.id === currentItem.id ? { ...social, ...data } : social));
        handleCloseDialog();
    };

    const handleCloseDialog = () => {
        setOpenSocialDialog(false);
    };


    const selectOptions = [
        { label: 'Facebook', value: 'Facebook', icon: <FacebookIcon sx={{ fontSize: 20, marginRight: 1, color: '#F15625' }} /> },
        { label: 'Twitter', value: 'Twitter', icon: <TwitterIcon sx={{ fontSize: 20, marginRight: 1, color: '#F15625' }} /> },
        { label: 'Instagram', value: 'Instagram', icon: <InstagramIcon sx={{ fontSize: 20, marginRight: 1, color: '#F15625' }} /> },
        { label: 'YouTube', value: 'YouTube', icon: <YouTubeIcon sx={{ fontSize: 20, marginRight: 1, color: '#F15625' }} /> },
        { label: 'Linkedin', value: 'Linkedin', icon: <CiLinkedin style={{ fontSize: 20, marginRight: 1, color: '#F15625' }} /> },
    ];

    const handleFormSubmit = async (data: any) => {

        const socialLinksWithId = data?.socialLinks.map((link: any, index: number) => ({
            id: index + 1,
            platform: link.platform,
            url: link.url,
        }));
        const formData = new FormData();
        (formData.append('social_media', JSON.stringify(socialLinksWithId)))

        try {

            const response = await axios.post(api_route.AddSocial, formData, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });

            console.log('Success:', response.data.message);
            setOpenAddSocialDialog(false);
            fetchSocial();
        } catch (error: any) {
            console.error('API Error:', error.response ? error.response.data : error.message);
        }
    };

    const hadleOpenDelete = (data: any) => {
        setDeleteLink(data)
        console.log(data);
        setAlertDialogOpen(true);
        // handleFormSubmit(data)
    }

    const handleDelete = async(link: any) => {
        setDeleteLink(link)
        try {
            const token = localStorage.getItem('Token');

            const response = await axios.delete(
                `${api_route.DeleteSocial}?social_media_uuid=${deleteLink?.social_media_uuid}`,
                {
                    headers: {
                        'x-auth-token': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                }
            );

            fetchSocial();
        } catch (error: any) {
            console.error('API Error:', error.response ? error.response.data : error.message);
        }
    }

    return (
        <>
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
                {mediaLink?.length > 0 && (

                    mediaLink.map((social: any, index: number) => (
                        <Box key={index} display="flex" justifyContent="space-between" py={1} sx={{ mt: 4 }}>
                            <a href={social?.url} target='_blank' style={{ color: '#F15625' }}>
                                <Box display="flex" alignItems="center">
                                    <Typography style={{ verticalAlign: 'middle', marginRight: '8px', width: '30px', height: '30px', color: '#F15625' }}>
                                        {social.platform === 'Instagram' ? <InstagramIcon sx={{ width: '30px', height: '28px', fontSize: 20, marginRight: 1, color: '#F15625' }} /> :
                                            social.platform === 'Twitter' ? <RxTwitterLogo style={{ width: '30px', height: '28px', color: '#F15625' }} /> :
                                                social.platform === 'YouTube' ? <YouTubeIcon sx={{ width: '30px', height: '28px', fontSize: 20, marginRight: 1, color: '#F15625' }} /> :
                                                    social.platform === 'Facebook' ? <FacebookIcon sx={{ width: '30px', height: '28px', fontSize: 20, marginRight: 1, color: '#F15625' }} /> :
                                                        <CiLinkedin style={{ width: '30px', height: '32px', color: '#F15625' }} />}
                                    </Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                        {social?.url}
                                    </Typography>
                                </Box>
                            </a>
                            <Box display="flex" alignItems="center" mt={0.5}>
                                <IconButton onClick={() => hadleOpenDelete(social)}>
                                    <AiOutlineDelete color="#F15625" />
                                </IconButton>
                            </Box>
                        </Box>
                    ))
                )
                }
            </Box>

            <Dialog open={openAddSocialDialog} onClose={handleAddSocialClose} maxWidth="sm" fullWidth
                sx={{
                    '& .MuiPaper-root': {
                        width: '60%',
                        maxWidth: '100vw',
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
                <DialogContent
                >
                    <FormProvider {...socialmethods}>
                        <form onSubmit={handleSubmit(handleFormSubmit)}>

                            <Grid container spacing={3}>
                                {fields.map((field, index) => (
                                    <Grid item xs={12} key={field.id}>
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
                                                    // value={`socialLinks[${index}].url`}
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
                                <Grid item xs={12}>
                                    <Box
                                        sx={{
                                            width: '100%',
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
                            </Grid>

                            <DialogActions
                                sx={{
                                    padding: '16px 0px',
                                    background: 'white',
                                    justifyContent: 'space-between',
                                }}
                            >
                                <LoadingButton

                                    onClick={handleAddSocialClose}
                                    variant="contained"
                                    sx={{
                                        textTransform: 'none',
                                        backgroundColor: '#F156251A',
                                        color: '#F15625',
                                        "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                                    }}
                                >
                                    Cancel
                                </LoadingButton>
                                <LoadingButton type="submit" variant="contained" color="primary"
                                    loading={isSubmitting}>
                                    Save
                                </LoadingButton>
                            </DialogActions>
                        </form>
                    </FormProvider>
                </DialogContent>
            </Dialog>

            <Dialog open={alertDialogOpen} PaperProps={{
                style: { width: '500px' },
            }} onClose={() => setAlertDialogOpen(false)}>
                <DialogTitle>Delete Social Media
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
                        Are you sure you want to delete your Social Media?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setAlertDialogOpen(false)} color="inherit">Cancel</Button>
                    <Button
                        onClick={handleDelete}
                        color="primary">Yes</Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default SociallinksSection;