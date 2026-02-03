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
import { IoCloudUploadOutline } from 'react-icons/io5';
import { LoadingScreen } from 'src/components/loading-screen';

export default function CompanyInfo({ data, onSave }: any) {
  const token = localStorage.getItem('Token');

  const [logoUrl, setLogoUrl] = useState<string | undefined>(data.logo);
  const [bannerUrl, setBannerUrl] = useState<string | undefined>(data.banner);

  const [loading, setLoading] = useState(false);
  const [isLogoRemoved, setIsLogoRemoved] = useState<boolean>(false);
  const [isBannerRemoved, setIsBannerRemoved] = useState<boolean>(false);
  const [loader, setLoader] = useState(false);

  const validationSchema = Yup.object().shape({
    // logoupload: Yup.mixed().required('Company Logo is required'),
    // bannerupload: Yup.mixed().required('Company Banner is required'),
    logoupload: Yup.mixed()
      .nullable() // Allow null values
      .notRequired(), // Make it optional
    bannerupload: Yup.mixed().nullable().notRequired(),
    companyname: Yup.string().required('Salon Name is required'),
    aboutus: Yup.string().required('About Us is required'),
  });

  const methods = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      logoupload: data.logo || '',
      bannerupload: data.banner || '',
      companyname: data.companyname || '',
      aboutus: data.aboutus || '',
    },
  });

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = methods;

  // const onSubmit = async (formData: any) => {
  //     onSave({
  //         ...formData,
  //         logoupload: logoUrl,
  //         bannerupload: bannerUrl,
  //     });
  // };

  const onSubmit = async (formData: any) => {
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

      if (logoupload && logoupload[0] instanceof File) {
        payload.append('logoupload', logoupload[0]);
      }

      if (bannerupload && bannerupload[0] instanceof File) {
        payload.append('bannerupload', bannerupload[0]);
      }

      await onSave({
        ...formData,
        logoupload: watch('logoupload'),
        bannerupload: watch('bannerupload'),
      });
      await new Promise((resolve) => setTimeout(resolve, 6000));

      setLoader(false);
    } catch (error) {
      setLoader(false);
      console.error('Error submitting the form:', error);
    }
  };

  const handleFileUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    type: 'logo' | 'banner'
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const fileUrl = URL.createObjectURL(file);

      if (type === 'logo') {
        setLogoUrl(fileUrl);
        setIsLogoRemoved(false);
      }
      if (type === 'banner') {
        setBannerUrl(fileUrl);
        setIsBannerRemoved(false);
      }

      setValue(type === 'logo' ? 'logoupload' : 'bannerupload', file, {
        shouldValidate: true,
      });
    }
  };

  const handleRemoveLogo = () => {
    setLogoUrl(undefined);
    setIsLogoRemoved(true);
    setValue('logoupload', undefined);

    const logoInput = document.getElementById('logoUpload') as HTMLInputElement;
    if (logoInput) {
      logoInput.value = '';
    }
  };

  const handleRemoveBanner = () => {
    setBannerUrl(undefined);
    setIsBannerRemoved(true);
    setValue('bannerupload', undefined);

    const bannerInput = document.getElementById('bannerUpload') as HTMLInputElement;
    if (bannerInput) {
      bannerInput.value = '';
    }
  };

  useEffect(() => {
    if (data) {
      methods.reset({
        logoupload: data.company_logo,
        bannerupload: data.company_banner,
        companyname: data.company_name,
        aboutus: data.aboutus,
      });
    }
    if (data.logoupload) {
      setLogoUrl(data.logoupload);
    }
    if (data.bannerupload) {
      setBannerUrl(data.bannerupload);
    }
  }, [data, methods]);

  return loading ? (
    <LoadingScreen />
  ) : (
    <>
      <Stack direction="column">
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid spacing={3} sx={{ width: '100%' }}>
              <Grid xs={12}>
                <Typography variant="h5">Logo & Banner Image</Typography>
                <Box sx={{ paddingBlock: '25px', display: 'flex', gap: '20px' }}>
                  <Box sx={{ width: '40%' }}>
                    <Typography variant="subtitle1" sx={{ paddingBottom: '5px' }}>
                      Upload Logo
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
                      }}
                    >
                      {isLogoRemoved || !logoUrl ? (
                        <>
                          <IoCloudUploadOutline
                            style={{
                              width: '50px',
                              height: '50px',
                              strokeWidth: 0,
                              color: 'rgb(173, 178, 186)',
                            }}
                          />
                          <Typography variant="body2" sx={{ marginTop: '10px' }}>
                            Browse photo or drop here
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#888', fontSize: '12px' }}>
                            A photo larger than 400 pixels works best. Max photo size 5 MB.
                          </Typography>
                        </>
                      ) : (
                        <img
                          src={logoUrl}
                          alt="Uploaded Logo"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                      )}
                      <input
                        name="logoupload"
                        id="logoUpload"
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => handleFileUpload(e, 'logo')}
                      />
                    </Box>
                    {logoUrl && (
                      <Typography
                        onClick={handleRemoveLogo}
                        sx={{
                          marginTop: '10px',
                          fontSize: '12px',
                          color: '#F15625',
                          cursor: 'pointer',
                          textAlign: 'start',
                        }}
                      >
                        Remove Logo
                      </Typography>
                    )}
                  </Box>

                  <Box sx={{ width: '100%' }}>
                    <Typography variant="subtitle1" sx={{ paddingBottom: '5px' }}>
                      Banner Image
                    </Typography>
                    <Box
                      onClick={() => document.getElementById('bannerUpload')?.click()}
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
                      {isBannerRemoved || !bannerUrl ? (
                        <>
                          <IoCloudUploadOutline
                            style={{
                              width: '50px',
                              height: '50px',
                              strokeWidth: 0,
                              color: 'rgb(173, 178, 186)',
                            }}
                          />
                          <Typography variant="body2" sx={{ marginTop: '10px' }}>
                            Browse photo or drop here
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#888', fontSize: '12px' }}>
                            A photo larger than 400 pixels works best. Max photo size 5 MB.
                          </Typography>
                        </>
                      ) : (
                        <img
                          src={bannerUrl}
                          alt="Uploaded Banner"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                      )}
                      <input
                        name="bannerupload"
                        id="bannerUpload"
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => handleFileUpload(e, 'banner')}
                      />
                    </Box>
                    {bannerUrl && (
                      <Typography
                        onClick={handleRemoveBanner}
                        sx={{
                          marginTop: '10px',
                          fontSize: '12px',
                          color: '#F15625',
                          cursor: 'pointer',
                          textAlign: 'start',
                        }}
                      >
                        Remove Banner
                      </Typography>
                    )}
                  </Box>
                </Box>
                <Divider />
                <Stack spacing={2} sx={{ mt: 3, paddingBottom: '10px' }}>
                  {/* <Typography variant="subtitle1">Company Name</Typography> */}
                  <Field.Text name="companyname" label="Salon Name" />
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
    </>
  );
}
