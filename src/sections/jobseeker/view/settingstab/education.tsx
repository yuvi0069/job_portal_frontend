import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
import { useForm, FormProvider } from 'react-hook-form';
import { Typography, Box, Divider, Button, DialogActions, IconButton, Dialog, DialogTitle, DialogContent, DialogContentText } from '@mui/material';
import { useEffect, useState } from 'react';
import { RHFDatePicker, RHFTextField, RHFYearPicker } from 'src/components/hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { AiOutlineDelete } from 'react-icons/ai';
import { FiEdit3 } from 'react-icons/fi';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { LoadingButton } from '@mui/lab';
import dayjs from 'dayjs';
import { MenuItem } from '@mui/material';

interface Education {
    education_uuid: number;
    academy: string;
    certificate_name: string;
    specialization: string;
    basic_education: string;
    // timeline: string;
    // start_date: string;
    // end_date: string;
    // summary: string;
}

// Form Data Type
type FormData = {
    academy: string;
    certification: string;
    role: string;
    education: string;
    // timeline: string;
    // start_date: string;
    // end_date: string;
    // summary: string;
};

interface EducationsProps {
    educations: Education[];
}

const validationSchema = Yup.object().shape({
    education: Yup.string().required('Education is required'),
    academy: Yup.string().required('Academy name is required'),
    certification: Yup.string().required('Certification is required'),
    role: Yup.string().nullable(),
    // grade: Yup.string().nullable(),
    // start_date: Yup.string().nullable(),
    // end_date: Yup.string().nullable(),
    // timeline: Yup.string().required('Timeline is required'),
    // summary: Yup.string().nullable(),
});

type Props = {
    education: any;
    fetchEdu: () => Promise<void>;
};

const Educations = ({ education, fetchEdu }: Props) => {
    const [openAddEducationDialog, setOpenAddEducationDialog] = useState(false);
    const [currentEducation, setCurrentEducation] = useState<Education | null>(null);
    const [fetchedEducation, setFetchedEducation] = useState<Education[]>([]);
    const [alertDialogOpen, setAlertDialogOpen] = useState(false);
    const [deleteEducation, setDeleteEducation] = useState<Education | null>(null);
    const methods = useForm({
        resolver: yupResolver(validationSchema),
        defaultValues: {
            education: '',
            academy: '',
            certification: '',
            role: '',
            // grade: '',
            // timeline: '',
            // start_date: '',
            // end_date: '',
            // summary: '',
        },
    });

    const { control, handleSubmit, reset, formState: { isSubmitting, errors } } = methods;

    const [dialogMode, setDialogMode] = useState<'add' | 'edit'>('add');
    const [selectedEducation, setSelectedEducation] = useState<Education | null>(null);
    const [showFullText, setShowFullText] = useState(false);
    const handleAddEducationOpen = (mode: 'add' | 'edit', educations?: Education) => {
        setDialogMode(mode);
        setSelectedEducation(educations || null);
        console.log(educations);
        if (mode === 'edit' && educations) {
            reset({
                education: educations.basic_education || '',
                role: educations.specialization || '',
                certification: educations.certificate_name || '',
                academy: educations.academy || '',
            });
        } else {
            reset({
                education: '',
                academy: '',
                certification: '',
                role: '',
            });
        }
        setOpenAddEducationDialog(true);
    };

    const handleAddEducationClose = () => {
        setOpenAddEducationDialog(false);
        setSelectedEducation(null);
        reset();
    };

    const handleDeleteClick = (id: number) => {
        alert(`Delete education with ID: ${id}`);
    };

    const handleFormSubmit = async (data: any) => {
        console.log('Form Data', data)
        try {

            const token = localStorage.getItem('Token');

            const educationData = {
                academy: data.academy,
                certificate_name: data.certification,
                specialization: data.role,
                basic_education: data.education,
            }

            if (dialogMode === 'add') {

                const response = await axios.post(api_route.AddEducation, educationData, {
                    headers: {
                        'x-auth-token': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                });

                setFetchedEducation((prevEducation) => [
                    ...prevEducation,
                    { ...data, id: response.data.id },
                ]);
                fetchEdu();
                handleAddEducationClose();
            } else if (dialogMode === 'edit' && selectedEducation?.education_uuid) {
                const editPayload = {
                    ...educationData,
                    education_uuid: selectedEducation.education_uuid,
                };

                const response = await axios.put(api_route.UpdateEducation, editPayload, {
                    headers: {
                        'x-auth-token': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                });
                setFetchedEducation((prevEducation) => [
                    ...prevEducation,
                    { ...data, id: response.data.id },
                ]);
                fetchEdu();
                handleAddEducationClose();
            }
        } catch (error: any) {
            console.error('Error saving education:', error.response ? error.response.data : error.message);
        }
    };

    const hadleOpenDelete = (data: any) => {
        setDeleteEducation(data)
        console.log(data);
        setAlertDialogOpen(true);
        // handleFormSubmit(data)
    }

    const handleDelete = async () => {

        try {
            const token = localStorage.getItem('Token');

            const response = await axios.delete(
                `${api_route.DeleteEducation}?education_uuid=${deleteEducation?.education_uuid}`,
                {
                    headers: {
                        'x-auth-token': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                }
            );

            fetchEdu();
        } catch (error: any) {
            console.error('API Error:', error.response ? error.response.data : error.message);
        }
    }
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
    // const handleToggleText = () => {
    //     setShowFullText(!showFullText);
    // };
    const handleToggleText = (index: number) => {
        setExpandedIndex(prevIndex => (prevIndex === index ? null : index));  // Toggle the expanded state for that index
    };
    const Education = ['Below 10th', '10th', '12th', 'Diploma', 'Graduation', 'Above']

    return (
        <>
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
                    onClick={() => handleAddEducationOpen('add')}
                >
                    Add Education
                </Button>
                <Divider sx={{ mb: 2, mt: 4 }} />
                {education?.length > 0 && (

                    education?.map((cert: any, index: number) => (
                        <Box key={index} display="flex" alignItems="flex-start" mb={2} sx={{ mt: 4, width: '100%', flexWrap: 'wrap' }}>
                            {/* <Box flexShrink={0} mr={2}>
                            <img
                                src={cert.logo}
                                alt={`${cert.academy} logo`}
                                style={{ width: 50, height: 50, borderRadius: '50%' }} />
                        </Box> */}
                            <Box sx={{ flex: 1, wdith: '90%' }}>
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
                            <Box>
                                <IconButton onClick={() => handleAddEducationOpen('edit', cert)} >
                                    <FiEdit3 color="#F15625" />
                                </IconButton>
                                <IconButton onClick={() => hadleOpenDelete(cert)}>
                                    <AiOutlineDelete color="#F15625" />
                                </IconButton>
                            </Box>
                        </Box>
                    ))
                )}
            </Box>

            <Dialog open={openAddEducationDialog} onClose={handleAddEducationClose} maxWidth="sm" fullWidth>
                <DialogTitle>
                    <img
                        src="/assets/images/jobseekersettings/close.svg"
                        alt="closeicon"
                        style={{ cursor: 'pointer', width: '10px', height: '10px', position: 'absolute', top: '30px', right: '20px' }}
                        onClick={handleAddEducationClose}
                    />
                    <Typography sx={{ fontSize: '18px', fontWeight: 700 }}>{dialogMode === 'add' ? 'Add Education' : 'Edit Education'}</Typography>
                </DialogTitle>
                <DialogContent>
                    <FormProvider {...methods}>

                        <form onSubmit={handleSubmit(handleFormSubmit)}>
                            <RHFTextField
                                select
                                name='education'
                                label="Basic education"
                                control={control}
                                sx={{ mb: 2 }}
                            >
                                {Education.map((title, index) => (
                                    <MenuItem key={index} value={title}>
                                        {title}
                                    </MenuItem>
                                ))}
                            </RHFTextField>
                            <RHFTextField control={control} name="academy" label="Academy" sx={{ mb: 2 }} />
                            <RHFTextField control={control} name="certification" label="Certification Name" sx={{ mb: 2 }} />
                            <RHFTextField control={control} name="role" label="Specialization" sx={{ mb: 2 }} />
                            {/* <RHFTextField control={control} name="grade" label="Grade" sx={{ mb: 2 }} /> */}
                            {/* <Box mb={2}>
                                <RHFYearPicker
                                    name="timeline"
                                    control={control}
                                    label="YYYY"
                                    views={['year']}
                                    minDate={dayjs('1800-01-01')}
                                    shouldDisableYear={(year) => year.isAfter(dayjs(), 'year')}
                                />
                                {errors.timeline && (
                                    <Typography color="error" variant="body2">
                                        {errors.timeline.message}
                                    </Typography>
                                )}
                            </Box> */}
                            {/* <Box mb={2}>
                                <RHFDatePicker
                                    name='start_date'
                                    control={control}
                                    label='Course start date'
                                    minDate={dayjs('1800-01-01')}
                                    shouldDisableYear={(date) => date.isAfter(dayjs(), 'date')}
                                >
                                </RHFDatePicker>
                            </Box> */}
                            {/* <Box mb={2}>
                                <RHFDatePicker
                                    name='end_date'
                                    control={control}
                                    label='Course end date'
                                    minDate={dayjs('1800-01-01')}
                                    shouldDisableYear={(date) => date.isAfter(dayjs(), 'date')}
                                >
                                </RHFDatePicker>
                            </Box>
                            <RHFTextField control={control} name="summary" label="Summary" multiline rows={3} sx={{ mb: 2 }} /> */}

                            <DialogActions
                                sx={{
                                    padding: '16px 0px',
                                    background: 'white',
                                    justifyContent: 'space-between',
                                }}
                            >
                                <LoadingButton
                                    onClick={handleAddEducationClose}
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
                                <LoadingButton type="submit" variant="contained" color="primary" loading={isSubmitting}>
                                    {dialogMode === 'add' ? 'Save' : 'Save Changes'}
                                </LoadingButton>
                            </DialogActions>
                        </form>
                    </FormProvider>
                </DialogContent>
            </Dialog>

            <Dialog open={alertDialogOpen} PaperProps={{
                style: { width: '500px' },
            }} onClose={() => setAlertDialogOpen(false)}>
                <DialogTitle>Delete Education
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
                        Are you sure you want to delete your education detail?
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

export default Educations;
