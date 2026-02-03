'use client';

import React, { useEffect, useState } from 'react';
import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, FormProvider } from 'react-hook-form';
import { Divider, Grid, Typography } from '@mui/material';
import { Box } from '@mui/system';
import { Field } from 'src/components/hook-form';
import LoadingButton from '@mui/lab/LoadingButton';
import { IoCloudUploadOutline } from "react-icons/io5";
import { SplashScreen } from 'src/components/loading-screen';


export default function CompanyInfo({ data, onSave }: any) {
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [bannerPreview, setBannerPreview] = useState<string | null>(null);
    const [loader, setLoader] = useState(false)
    const [loading, setLoading] = useState(false);

    const validationSchema = Yup.object().shape({
        logoupload: Yup.mixed()
            .nullable()
            .notRequired(),
        bannerupload: Yup.mixed()
            .nullable()
            .notRequired(),
        company_name: Yup.string().required('Salon Name is required'),
        aboutus: Yup.string().required('About US is required'),
    });


    const methods = useForm({
        resolver: yupResolver(validationSchema),
        defaultValues: {
            logoupload: data.logoupload,
            bannerupload: data.bannerupload,
            company_name: data.company_name,
            aboutus: data.aboutus,
        },
    });


    useEffect(() => {
        if (data) {
            methods.reset({
                logoupload: data.logoupload,
                bannerupload: data.bannerupload,
                company_name: data.company_name,
                aboutus: data.aboutus,
            });
        }
        if (data.logoupload) {
            setLogoPreview(data.logoupload);
        }
        if (data.bannerupload) {
            setBannerPreview(data.bannerupload);
        }

    }, [data, methods]);

    const {
        handleSubmit,
        setValue,
        watch,
        formState: { errors, isSubmitting },
    } = methods;

    const onSubmit = async (formData: any) => {
        setLoading(true);
        setLoader(true);
        try {
            const logoupload = watch('logoupload') as FileList | undefined;
            const bannerupload = watch('bannerupload') as FileList | undefined;
            const payload = new FormData();


            Object.keys(formData).forEach((key) => {
                if (key !== 'logoupload' && key !== 'bannerupload') {
                    payload.append(key, formData[key]);
                }
            });

            // Append file fields if they exist
            if (logoupload && logoupload[0] instanceof File) {
                payload.append('logoupload', logoupload[0]);
            }

            if (bannerupload && bannerupload[0] instanceof File) {
                payload.append('bannerupload', bannerupload[0]);
            }
            onSave({
                ...formData,
                logoupload: watch('logoupload'),
                bannerupload: watch('bannerupload'),
            });

            setLoading(false);
            await new Promise((resolve) => setTimeout(resolve, 6000));
            setLoader(false);
        } catch (error) {
            setLoader(false);
            console.log(error)
        }
    };

    // const onSubmit = async (formData: any) => {

    //     onSave({
    //         ...formData,
    //         logoupload: watch('logoupload'),
    //         bannerupload: watch('bannerupload'),
    //     });
    // };

    const handleFileUpload = (
        event: React.ChangeEvent<HTMLInputElement>,
        type: "logo" | "banner"
    ) => {
        const file = event.target.files?.[0];
        if (file) {
            const fileUrl = URL.createObjectURL(file);

            if (type === "logo") {
                setLogoPreview(fileUrl);
                setValue('logoupload', file, { shouldValidate: true });
            }

            if (type === "banner") {
                setBannerPreview(fileUrl);
                setValue('bannerupload', file, { shouldValidate: true });
            }
        }
    };

    return (

        loading ? (
            <SplashScreen />
        ) : (

            <>
                <Stack direction="column">
                    <FormProvider {...methods}>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Grid container spacing={3} sx={{ width: '100%' }}>
                                <Grid item xs={12}>
                                    <Typography variant="h5">Logo & Banner Image</Typography>
                                    <Box sx={{ paddingBlock: '25px', display: 'flex', gap: '20px' }}>
                                        {/* Logo Upload */}
                                        <Box sx={{ width: '40%' }}>
                                            <Typography variant="subtitle1" sx={{ paddingBottom: '5px' }}>
                                                Upload Logo
                                            </Typography>
                                            <Box
                                                onClick={() =>
                                                    document.getElementById('logoUpload')?.click()
                                                }
                                                sx={{
                                                    border: '1px dashed #ccc',
                                                    padding: '10px',
                                                    textAlign: 'center',
                                                    cursor: 'pointer',
                                                    position: 'relative',
                                                    height: '150px',
                                                    width: '100%',
                                                }}
                                            >
                                                {logoPreview ? (
                                                    <img
                                                        src={logoPreview}
                                                        alt="Uploaded Logo"
                                                        style={{
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                        }}
                                                    />
                                                ) : (
                                                    <>
                                                        <IoCloudUploadOutline style={{ width: '50px', height: '50px', color: 'rgb(173, 178, 186)' }} />
                                                        <Typography
                                                            sx={{
                                                                position: 'absolute',
                                                                top: '50%',
                                                                left: '50%',
                                                                width: '80%',
                                                                mt: 1,
                                                                transform: 'translate(-50%, -50%)',
                                                            }}
                                                        >
                                                            Browse photo or drop here
                                                        </Typography>
                                                    </>
                                                )}
                                                <input
                                                    id="logoUpload"
                                                    type="file"
                                                    accept="image/*"
                                                    style={{ display: 'none' }}
                                                    onChange={(e) => handleFileUpload(e, 'logo')}
                                                />
                                                {!logoPreview && (
                                                    <Typography
                                                        sx={{
                                                            position: 'absolute',
                                                            bottom: '10px',
                                                            left: '50%',
                                                            transform: 'translateX(-50%)',
                                                            fontSize: '12px',
                                                            color: '#888',
                                                            width: '80%',
                                                            textAlign: 'center',
                                                        }}
                                                    >
                                                        A photo larger than 400 pixels works best. Max
                                                        photo size 5 MB.
                                                    </Typography>
                                                )}
                                            </Box>
                                        </Box>

                                        {/* Banner Upload */}
                                        <Box sx={{ width: '100%' }}>
                                            <Typography variant="subtitle1" sx={{ paddingBottom: '5px' }}>
                                                Banner Image
                                            </Typography>
                                            <Box
                                                onClick={() =>
                                                    document.getElementById('bannerUpload')?.click()
                                                }
                                                sx={{
                                                    border: '1px dashed #ccc',
                                                    padding: '10px',
                                                    textAlign: 'center',
                                                    cursor: 'pointer',
                                                    position: 'relative',
                                                    height: '150px',
                                                    width: '100%',
                                                }}
                                            >
                                                {bannerPreview ? (
                                                    <img
                                                        src={bannerPreview}
                                                        alt="Uploaded Banner"
                                                        style={{
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                        }}
                                                    />
                                                ) : (
                                                    <>
                                                        <IoCloudUploadOutline style={{ width: '50px', height: '50px', color: 'rgb(173, 178, 186)' }} />
                                                        <Typography
                                                            sx={{
                                                                position: 'absolute',
                                                                top: '58%',
                                                                left: '50%',
                                                                transform: 'translate(-50%, -50%)',
                                                            }}
                                                        >
                                                            Browse photo or drop here
                                                        </Typography>
                                                    </>
                                                )}
                                                <input
                                                    id="bannerUpload"
                                                    type="file"
                                                    accept="image/*"
                                                    style={{ display: 'none' }}
                                                    onChange={(e) => handleFileUpload(e, 'banner')}
                                                />
                                                {!bannerPreview && (
                                                    <Typography
                                                        sx={{
                                                            position: 'absolute',
                                                            bottom: '10px',
                                                            left: '50%',
                                                            transform: 'translateX(-50%)',
                                                            fontSize: '12px',
                                                            color: '#888',
                                                            width: '80%',
                                                            textAlign: 'center',
                                                        }}
                                                    >
                                                        A photo larger than 400 pixels works best. Max
                                                        photo size 5 MB.
                                                    </Typography>)}
                                            </Box>
                                        </Box>
                                    </Box>
                                    <Divider />
                                    <Stack spacing={2} sx={{ mt: 3, paddingBottom: '10px' }}>
                                        {/* <Typography variant="subtitle1">Company Name</Typography> */}
                                        <Field.Text name="company_name" label="Salon Name" />
                                        {/* <Typography variant="subtitle1">About Us</Typography> */}
                                        <Field.Text
                                            name="aboutus"
                                            multiline
                                            rows={4}
                                            label="About Us"
                                        />
                                    </Stack>
                                    <Grid item>
                                        <Stack direction="row" sx={{ paddingBlock: '20px' }} gap={3}>
                                            {/* <LoadingButton
                                        type="button"
                                        variant="contained"
                                        sx={{
                                            backgroundColor: '#F1F2F4',
                                            color: 'black',
                                            width: '150px',
                                        }}
                                    >
                                        Previous
                                    </LoadingButton> */}
                                            <LoadingButton
                                                type="submit"
                                                variant="contained"
                                                sx={{
                                                    backgroundColor: '#F15625',
                                                    color: 'white',
                                                    width: '150px',
                                                    '&:hover': {
                                                        background: 'rgba(241, 86, 37, 0.1)',
                                                        color: '#F15625',
                                                    },
                                                }}
                                                loading={isSubmitting || loader}
                                            >
                                                Save & Next
                                            </LoadingButton>
                                        </Stack>
                                    </Grid>
                                </Grid>
                            </Grid>
                        </form>
                    </FormProvider>
                </Stack>
            </>)
    );
}
