import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, FormProvider } from 'react-hook-form';
import Grid from '@mui/material/Grid';
import { Typography, InputAdornment, MenuItem, Divider, IconButton } from '@mui/material';
import { useState } from 'react';
import { Field, RHFSelect } from 'src/components/hook-form';
import { Box } from '@mui/system';
import { LoadingButton } from '@mui/lab';
import Link from 'next/link';
import { paths } from 'src/routes/paths';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import { useRouter } from "src/routes/hooks/use-router";

export default function Contact({ data, onSave }: any) {
    const router = useRouter();

    const validationSchema = Yup.object().shape({
        location: Yup.string().required('Location is required'),
        phoneno: Yup
            .string()
            .matches(/^\d{10}$/, 'Mobile number must be exactly 10 digits')
            .required('Mobile number is required'),
        email: Yup.string().email('Invalid email address').required('Email is required'),
    });

    const methods = useForm({
        resolver: yupResolver(validationSchema),
        defaultValues: {
            location: data.location || '',
            phoneno: data.phoneno || '',
            email: data.email || ''
        },
    });

    const {
        handleSubmit,
        formState: { errors, isSubmitting },
        control
    } = methods;

    const onSubmit = async (formData: any) => {
        onSave(formData);
        // router.push('/dashboardProfile');
    };





    return (
        <Stack direction="column" sx={{ minHeight: '65vh' }}>
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} >

                            <Typography sx={{ mb: '5px', ml: '2px' }}>Location</Typography>
                            <Field.Text
                                name='location'
                                label='Location'
                                fullWidth
                                sx={{
                                    backgroundColor: 'white',
                                    borderRadius: '4px',
                                }}
                            />
                        </Grid>
                        <Grid item xs={12} >

                            <Typography sx={{ mb: '5px', ml: '2px' }}>Phone</Typography>
                            <Box
                                sx={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                }}
                            >
                                <Grid item xs={1.8} >
                                    <Box sx={{
                                        display: 'flex', alignItems: 'center', backgroundColor: "rgb(246, 247, 248)", paddingBlock: "15px",
                                        borderRadius: "8px",
                                        paddingInline: "3px",
                                        color: "#919EAB",
                                    }}>
                                        <img src='/assets/images/employeraccount/indiaflag.svg' alt="icon" style={{ width: 25, height: 25, marginRight: '14px', marginLeft: '10px' }} />
                                        +91
                                    </Box>
                                </Grid>

                                <Divider orientation="vertical" variant="middle" flexItem sx={{ mx: 0.2 }} />

                                <Grid item xs={10.2}>
                                    <Field.Text
                                        name='phoneno'
                                        label="Phone Number"
                                        fullWidth
                                    />
                                </Grid>
                            </Box>

                        </Grid>

                        <Grid item xs={12}>
                            <Typography sx={{ mb: '5px', ml: '2px' }}>Email</Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Field.Text
                                    name="email"
                                    label={
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <EmailOutlinedIcon
                                                style={{ width: 25, height: 25, color: '#6c757d', marginRight: '14px', }}
                                            />
                                            Email Address
                                        </Box>
                                    }
                                />
                            </Box>
                        </Grid>

                        <Grid item>
                            <Stack direction="row" sx={{ paddingBottom: '40px', paddingTop: '20px' }} gap={3}>
                                <LoadingButton type="submit" variant="contained" sx={{ backgroundColor: '#F1F2F4', color: 'black', width: '150px' }}>
                                    Previous
                                </LoadingButton>
                                {/* <Link href={paths.profileCompleted}> */}
                                <LoadingButton type="submit" variant="contained" sx={{
                                    backgroundColor: '#F15625', color: 'white', width: '150px',
                                    '&:hover': {
                                        background: 'rgba(241, 86, 37, 0.1)',
                                        color: '#F15625',
                                    }
                                }} loading={isSubmitting}>
                                    Finish Editing
                                </LoadingButton>
                                {/* </Link> */}
                            </Stack>
                        </Grid>
                    </Grid>
                </form>
            </FormProvider >
        </Stack >
    );
}
