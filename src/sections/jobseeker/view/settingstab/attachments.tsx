import { LoadingButton } from '@mui/lab'
import { IconButton } from '@mui/material'
import { Box, Button, Dialog, DialogContent, DialogTitle, Divider, Typography } from '@mui/material'
import axios from 'axios'
import Link from 'next/link'
import React, { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { AiOutlineDelete } from 'react-icons/ai'
import { IoDocumentTextOutline } from 'react-icons/io5'
import { api_route } from 'src/api/api'
import { RHFFileUpload } from 'src/components/hook-form/rhf-fileupload'

type Props = {
    attachment: any;
    fetchCV: () => Promise<void>;
};

const Attachments = ({ attachment, fetchCV  }: Props) => {

    const token = localStorage.getItem('Token');
    const methods = useForm({
        defaultValues: {
            resume: '',
        },
    });

    const { formState: { isSubmitting, errors } } = methods
    const [currentItem, setCurrentItem] = useState<any>(null);

    const [attachments, setAttachments] = useState([
        { id: 1, name: 'Resume-SalonProfessional.pdf', type: 'Resume', size: '1.2 MB' },
        { id: 2, name: 'Portfolio.pdf', type: 'Portfolio', size: '1.2 MB' },
    ]);

    const [openAttachmentDialog, setOpenAttachmentDialog] = useState(false);

    const handleOpenAttachmentDialog = () => {
        setOpenAttachmentDialog(true);
    };


    const handleSaveAttachmentChanges = async (data: any) => {
        console.log(data.name);
        try {
            const formData = new FormData();
            if (data.resume) {
                formData.append('resume', data.resume);
                formData.append('cv_name', data.resume.name)
            } else {
                console.error('No file selected.');
                return;
            }

            const response = await axios.post(api_route.AddCV, formData, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });

            console.log('Success:', response.data.message);
            fetchCV();
            setOpenAttachmentDialog(false);
        } catch (error: any) {
            console.error('API Error:', error.response ? error.response.data : error.message);
        }
    };


    const handleCloseDialog = () => {
        setOpenAttachmentDialog(false);
    };

    const handleSaveChanges = (data: any) => {
        setAttachments(prev => prev.map(attach => attach.id === currentItem.id ? { ...attach, ...data } : attach));
        handleCloseDialog();
    };

    const handleDeleteClick = (itemId: number, section: string) => {
        setAttachments(prev => prev.filter(attach => attach.id !== itemId));
    };

    return (
        <>
            <Box sx={{ mb: 5, mt: 5 }}>
                <Typography variant="h5" gutterBottom>
                    <img alt="Attachments Icon" src='/assets/images/employer/attachments.svg' style={{ verticalAlign: 'middle', color: '#F15625', width: '30px', height: '22px', marginRight: '8px', marginTop: '-8px' }} />

                    Attach CV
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
                    Add CV
                </Button>
                {attachment?.cv_name &&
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
                            <a href={attachment?.cv_url} target='_blank' style={{ textDecoration: "none", color: 'black' }}>
                                <Box display={'flex'} flexDirection={'column'}>
                                    <Typography variant="body2" sx={{ fontWeight: 'bold', cursor: 'pointer', }}>
                                        {attachment?.cv_name}
                                    </Typography>

                                </Box>
                            </a>
                        </Box>
                        {/* <Box display="flex" alignItems="center" mt={0.5}>

                            <Box>
                                <IconButton
                                // onClick={() => handleDeleteClick('attachment.id', 'attachments')}
                                >
                                    <AiOutlineDelete color="#F15625" />
                                </IconButton>
                            </Box>
                        </Box> */}
                    </Box>
                }
                {/* ))} */}
            </Box>

            <Dialog open={openAttachmentDialog} onClose={handleCloseDialog}>
                <DialogTitle>Add CV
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
                                name="resume"
                                height="200px"
                            />
                            <LoadingButton
                                type="button"
                                variant="contained"
                                sx={{
                                    textTransform: "none", backgroundColor: "#F156251A", color: '#F15625', mb: 3, mt: 1,
                                    "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                                }}
                                onClick={handleCloseDialog}
                            >
                                Cancel
                            </LoadingButton>
                            <LoadingButton
                                type="submit"
                                variant="contained"
                                color="primary"
                                loading={isSubmitting}
                                sx={{ mb: 3, mt: 1, position: 'absolute', left: '66%' }}
                            >
                                Save Changes
                            </LoadingButton>
                        </form>
                    </FormProvider>
                </DialogContent>
            </Dialog>
        </>
    )
}

export default Attachments
