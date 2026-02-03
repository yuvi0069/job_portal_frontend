import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import Grid from '@mui/material/Grid';
import { MenuItem, Typography, Box, Divider, Button, InputAdornment } from '@mui/material';
import Select from 'react-select';
import { useEffect, useState } from 'react';
import {
  Field,
  RHFDatePicker,
  RHFSelect,
  RHFTextField,
  RHFYearPicker,
} from 'src/components/hook-form';
import { LoadingButton } from '@mui/lab';
import axios from 'axios';
import { api_route } from 'src/api/api';
import Snackbar from '@mui/material/Snackbar';
import { Alert } from '@mui/material';
import { IoCloudUploadOutline } from 'react-icons/io5';
import { _jobTitles, _tags } from 'src/_mock';
import dayjs from 'dayjs';
import { State, City } from 'country-state-city';
import PhoneInput from 'react-phone-input-2';

const EmployerSchema = Yup.object().shape({
  // type: Yup.string().required('Please select Employer or Job Seeker'),
  company_logo: Yup.mixed().nullable().notRequired(),
  company_banner: Yup.mixed().nullable().notRequired(),
  fullName: Yup.string().required('Full Name is required'),
  email: Yup.string()
    .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Enter a valid email')
    .required('Email is required'),
  mobileNumber: Yup.string()
    .required('Mobile number is required')
    .matches(/^[6-9][0-9]{9}$/, 'Enter a valid mobile number'),
  countrycode: Yup.string().required('Country code is required'),
  company_name: Yup.string().required('Salon Name is required'),
  company_description: Yup.string(),
  company_location: Yup.string(),
  company_industry: Yup.string(),
  company_size: Yup.string(),
  company_founded_year: Yup.string(),
  company_website: Yup.string(),
  company_vision: Yup.string(),
});

const JobseekerSchema = Yup.object().shape({
  fullName: Yup.string().required('Full Name is required'),
  email: Yup.string()
    .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Enter a valid email')
    .required('Email is required'),
  mobileNumber: Yup.string()
    .required('Mobile number is required')
    .matches(/^[6-9][0-9]{9}$/, 'Enter a valid mobile number'),
  countrycode: Yup.string().required('Country code is required'),
  role: Yup.string(),
  gender: Yup.string(),
  state: Yup.string(),
  city: Yup.string(),
});

const AdminSchema = Yup.object().shape({
  fullName: Yup.string().required('Full Name is required'),
  email: Yup.string()
    .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Enter a valid email')
    .required('Email is required'),
  mobileNumber: Yup
    .string()
    .required('Mobile number is required')
    .matches(/^[6-9][0-9]{9}$/, 'Enter a valid mobile number'),
  countrycode: Yup.string().required('Country code is required'),
});

const gender = [
  { label: 'Male', value: 'Male' },
  { label: 'Female', value: 'Female' },
  { label: 'Other', value: 'Other' },
];

const selectOptions = [
  { label: 'Employer', value: 'Employer' },
  { label: 'Job Seeker', value: 'Job Seeker' },
  { label: 'Admin', value: 'Admin' },
];

export default function CreateNewView() {
  const [loader, setLoader] = useState(false);
  const adminType = localStorage.getItem('LoginType');
  const [selectedType, setSelectedType] = useState('');
  const [logoUrl, setLogoUrl] = useState<string | undefined>();
  const [bannerUrl, setBannerUrl] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [isLogoRemoved, setIsLogoRemoved] = useState<boolean>(false);
  const [isBannerRemoved, setIsBannerRemoved] = useState<boolean>(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const methods = useForm({
    resolver: yupResolver(EmployerSchema),
    defaultValues: {
      company_logo: null,
      company_banner: null,
      fullName: '',
      email: '',
      countrycode: '+91',
      mobileNumber: '',
      company_name: '',
      company_description: '',
      company_location: '',
      company_industry: '',
      company_size: '',
      company_founded_year: '',
      company_website: '',
      company_vision: '',
    },

  });

  const jobseekerMethods = useForm({
    resolver: yupResolver(JobseekerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      countrycode: '+91',
      mobileNumber: '',
      role: '',
      gender: '',
      state: '',
      city: '',
    },
  });

  const adminMethods = useForm({
    resolver: yupResolver(AdminSchema),
    defaultValues: {
      fullName: '',
      email: '',
      mobileNumber: '',
      countrycode: '+91',
    },
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'info' | 'warning',
  });

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const {
    control: jobseekercontrol,
    handleSubmit: jobseekerhandleSubmit,
    setValue: jobseekersetValue,
    watch: jobseekerWatch,
    reset: jobseekerReset,
    formState: { errors: jobseekerError, isSubmitting: jobseekerisSubmitting },
  } = jobseekerMethods;

  const {
    control: employercontrol,
    handleSubmit: employerhandleSubmit,
    setValue: employersetValue,
    watch: employerWatch,
    reset: employerReset,
    formState: { errors: employerError, isSubmitting: employerisSubmitting },
  } = methods;

  const {
    control: admincontrol,
    handleSubmit: adminhandleSubmit,
    setValue: adminsetValue,
    watch: adminWatch,
    reset: adminReset,
    formState: { errors: adminError, isSubmitting: adminisSubmitting },
  } = adminMethods;


  // const type = employerWatch('type');
  const token = localStorage.getItem('Admin Token');

  const onSubmit = async (data: any) => {
    // let mobileNumber = data.mobileNumber;
    // const code = data.countrycode;

    // if (mobileNumber.startsWith(code.replace('+', ''))) {
    //   mobileNumber = mobileNumber.slice(code.length - 1);
    // }

    setLoader(true);
    const formData = new FormData();
    if (selectedType == 'Employer') {
      formData.append('typeuser', selectedType);
      formData.append('profile[company_name]', data.company_name);
      formData.append('profile[fullName]', data.fullName);
      formData.append('profile[email]', data.email);
      formData.append('profile[mobileNumber]', data.mobileNumber);
      formData.append('profile[countrycode]', '+91');
      formData.append('profile[company_description]', data.company_description);
      formData.append('profile[company_location]', data.company_location);
      formData.append('profile[company_industry]', data.company_industry);
      formData.append('profile[company_size]', data.company_size);
      formData.append('profile[company_founded_year]', data.company_founded_year);
      formData.append('profile[company_website]', data.company_website);
      formData.append('profile[company_vision]', data.company_vision);

      if (data.company_logo) {
        formData.append('profile[company_logo]', data.company_logo);
      }
      if (data.company_banner) {
        formData.append('profile[company_banner]', data.company_banner);
      }
    }
    else if (selectedType == 'Job Seeker') {
      formData.append('typeuser', selectedType);
      formData.append('profile[fullName]', data.fullName);
      formData.append('profile[email]', data.email);
      formData.append('profile[mobileNumber]', data.mobileNumber);
      formData.append('profile[countrycode]', '+91');
      formData.append('profile[role]', data.role);
      formData.append('profile[gender]', data.gender);
      formData.append('profile[state]', data.state);
      formData.append('profile[city]', data.city);
    } else {
      formData.append('typeuser', selectedType);
      formData.append('profile[fullName]', data.fullName);
      formData.append('profile[email]', data.email);
      formData.append('profile[mobileNumber]', data.mobileNumber);
      formData.append('profile[countrycode]', '+91');
    }

    try {
      const response = await axios.post(api_route.adduserByAdmin, formData, {
        headers: {
          'x-auth-token': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      console.log(response);
      setSnackbar({
        open: true,
        message: response.data.message,
        severity: 'success',
      });
      setLoader(false);
      if (selectedType === 'Employer') {
        employerReset();
      } else if (selectedType === 'Job Seeker') {
        jobseekerReset();
      } else {
        adminReset();
      }
    } catch (error) {
      console.error(error);
      const errorMessage =
        error.response?.data?.message || 'An error occurred. Please try again later.';
      setLoader(false);
      setSnackbar({
        open: true,
        message: errorMessage,
        severity: 'error',
      });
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
        employersetValue('company_logo', file, { shouldValidate: true });
      }
      if (type === 'banner') {
        setBannerUrl(fileUrl);
        setIsBannerRemoved(false);
        employersetValue('company_banner', file, { shouldValidate: true });
      }
    }
  };

  const handleRemoveLogo = () => {
    setLogoUrl(undefined);
    setIsLogoRemoved(true);
    employersetValue('company_logo', undefined);

    const logoInput = document.getElementById('company_logo') as HTMLInputElement;
    if (logoInput) {
      logoInput.value = '';
    }
  };

  const handleRemoveBanner = () => {
    setBannerUrl(undefined);
    setIsBannerRemoved(true);
    employersetValue('company_banner', undefined);

    const bannerInput = document.getElementById('company_banner') as HTMLInputElement;
    if (bannerInput) {
      bannerInput.value = '';
    }
  };

  const company_size = [
    { label: '0-10', value: '0-10' },
    { label: '10-20', value: '10-20' },
    { label: '20-30', value: '20-30' },
    { label: '30-40', value: '30-40' },
    { label: '40-50', value: '40-50' },
  ];

  const [selectedState, setSelectedState] = useState(null);
  const [cityOptions, setCityOptions] = useState<{ value: string; label: string }[]>([]);

  const stateOptions: { value: string; label: string }[] = State.getStatesOfCountry('IN').map(
    (state) => ({
      value: state.isoCode,
      label: state.name,
    })
  );

  const handleStateChange = (selectedOption: any) => {
    setSelectedState(selectedOption);

    const cities = City.getCitiesOfState('IN', selectedOption?.value || '').map((city) => ({
      value: city.name,
      label: city.name,
    }));
    setCityOptions(cities);
  };

  const handleTypeChange = (event: any) => {
    setSelectedType(event.target.value);
  };
  return (
    <>
      <Stack direction="column">
        <Grid container spacing={3}>
          <Grid item xs={3.5}>
            <Field.Select
              name="type"
              label={`Create new Employer / Jobseeker${adminType === 'Super Admin' ? ' / Admin' : ''}`}
              fullWidth
              value={selectedType}
              onChange={handleTypeChange}
              control={employercontrol}
            >
              {selectOptions
                .filter((option) => option.value !== 'Admin' || adminType === 'Super Admin')
                .map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
            </Field.Select>

          </Grid>
        </Grid>
        <FormProvider {...methods}>
          <form onSubmit={employerhandleSubmit(onSubmit)}>
            <Grid container spacing={3}>
              {selectedType === 'Employer' && (
                <>
                  <Grid item spacing={3} sx={{ width: '100%' }}>
                    <Typography variant="h4" sx={{ paddingTop: '15px' }}>
                      Create new employer
                    </Typography>
                    <Grid xs={12}>
                      <Box sx={{ paddingBlock: '15px', display: 'flex', gap: '20px' }}>
                        <Box sx={{ width: '40%' }}>
                          <Typography sx={{ paddingBottom: '5px' }}>Upload Logo</Typography>
                          <Box
                            onClick={() => document.getElementById('company_logo')?.click()}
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
                                <Typography
                                  variant="body2"
                                  sx={{ color: '#888', fontSize: '12px' }}
                                >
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
                              name="company_logo"
                              id="company_logo"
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
                          <Typography sx={{ paddingBottom: '5px' }}>Banner Image</Typography>
                          <Box
                            onClick={() => document.getElementById('company_banner')?.click()}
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
                                <Typography
                                  variant="body2"
                                  sx={{ color: '#888', fontSize: '12px' }}
                                >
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
                              name="company_banner"
                              id="company_banner"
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
                        <Grid item container spacing={3}>
                          <Grid item xs={4}>
                            {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Company Name</Typography> */}
                            <Field.Text name="company_name" label="Salon Name" />
                          </Grid>
                          <Grid item xs={4}>
                            {/* <Typography sx={{ mb: '5px', ml: '2px' }}>
                              Full name
                            </Typography> */}
                            <Field.Text name="fullName" label="Full Name" />
                          </Grid>
                          <Grid item xs={4}>
                            {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Email</Typography> */}
                            <Field.Text name="email" label="Email" />
                          </Grid>
                        </Grid>
                      </Stack>
                    </Grid>
                  </Grid>
                  <Grid item xs={4}>
                    {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Mobile No.</Typography> */}
                    <Field.Text name="mobileNumber" label="Mobile No."
                      InputProps={{
                        startAdornment: <InputAdornment position="start">+91</InputAdornment>,
                      }} />
                    {/* <Controller
                      name="mobileNumber"
                      control={employercontrol}
                      render={({ field }) => (
                        <PhoneInput
                          {...field}
                          country={"in"}
                          value={field.value}
                          onChange={(value, country: any) => {
                            const dialCode = country.dialCode;
                            const countryCode = `+${dialCode}`;
                            let phoneNumber = value;

                            if (value.startsWith(dialCode)) {
                              phoneNumber = value.slice(dialCode.length);
                            }

                            employersetValue("countrycode", countryCode);
                            employersetValue("mobileNumber", phoneNumber.trim());
                            field.onChange(value);

                            console.log("countryCode", countryCode);
                            console.log("mobileNumber", phoneNumber.trim());
                          }}
                          enableSearch={true}
                          inputStyle={{
                            width: "100%",
                            height: "56px",
                            borderRadius: "8px",
                            paddingLeft: "48px",
                            fontSize: "16px",
                            backgroundColor: "#F0F1F2",
                            border: 'none',
                          }}
                          buttonStyle={{
                            borderRadius: "8px 0 0 8px",
                            backgroundColor: "#F0F1F2",
                            border: 'none',
                          }}
                          containerStyle={{
                            width: "100%",
                            border: 'none',
                          }}
                          dropdownStyle={{
                            borderRadius: "8px",
                            backgroundColor: "#F0F1F2",
                            border: 'none',
                            zIndex: 1000,
                          }}
                          countryCodeEditable={false}
                        />
                      )}
                    /> */}
                  </Grid>

                  <Grid item xs={4}>
                    {/* <Typography sx={{ mb: '5px', ml: '2px' }}>
                      Company Founded Year
                    </Typography> */}
                    <RHFYearPicker
                      name="company_founded_year"
                      control={methods.control}
                      label="Salon Founded Year"
                      views={['year']}
                      minDate={dayjs('1800-01-01')}
                      shouldDisableYear={(year) => year.isAfter(dayjs(), 'year')}
                    />
                  </Grid>
                  <Grid item xs={4}>
                    {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Company Website</Typography> */}
                    <Field.Text name="company_website" label="Salon Website" />
                  </Grid>

                  <Grid item container spacing={3}>
                    <Grid item xs={4}>
                      {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Company Location</Typography> */}
                      <Field.Text name="company_location" label="Salon Location" />
                    </Grid>
                    <Grid item xs={4}>
                      {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Industry Type</Typography> */}
                      <Controller
                        name="company_industry"
                        control={employercontrol}
                        render={({ field }) => (
                          <RHFSelect {...field} label="Salon Type" control={methods.control}>
                            {_tags.map((title, index) => (
                              <MenuItem key={index} value={title}>
                                {title}
                              </MenuItem>
                            ))}
                          </RHFSelect>
                        )}
                      />
                    </Grid>
                    <Grid item xs={4}>
                      {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Team Size</Typography> */}
                      <Controller
                        name="company_size"
                        control={employercontrol}
                        render={({ field }) => (
                          <RHFSelect
                            {...field}
                            label="Team Size"
                            control={methods.control}
                            error={!!employerError.company_size}
                            helperText={
                              employerError.company_size
                                ? String(employerError.company_size.message)
                                : ''
                            }
                          >
                            {company_size.map((option) => (
                              <MenuItem key={option.value} value={option.value}>
                                {option.label}
                              </MenuItem>
                            ))}
                          </RHFSelect>
                        )}
                      />
                    </Grid>

                    <Grid item xs={12}>
                      {/* <Typography sx={{ mb: '5px', ml: '2px' }}>About Us</Typography> */}
                      <Field.Text
                        name="company_description"
                        multiline
                        rows={4}
                        label="About Us"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Company Vision</Typography> */}
                      <Field.Text
                        name="company_vision"
                        multiline
                        rows={6}
                        label="Salon Vision"
                      />
                    </Grid>
                    <Grid item>
                      <Stack direction="row" sx={{ paddingBlock: '20px' }} gap={3}>
                        <LoadingButton
                          type="submit"
                          variant="contained"
                          loading={employerisSubmitting || loader}
                          sx={{
                            backgroundColor: '#F15625',
                            color: 'white',
                            width: '150px',
                            '&:hover': {
                              background: 'rgba(241, 86, 37, 0.1)',
                              color: '#F15625',
                            },
                          }}
                        >
                          Register
                        </LoadingButton>
                      </Stack>
                    </Grid>
                  </Grid>
                </>
              )}
            </Grid>
          </form>
        </FormProvider>

        <FormProvider {...jobseekerMethods}>
          <form onSubmit={jobseekerhandleSubmit(onSubmit)}>
            {selectedType === 'Job Seeker' && (
              <>
                <Typography variant="h4" sx={{ paddingTop: '15px', paddingBottom: '14px' }}>
                  Create new job seeker
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={4}>
                    {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Full Name</Typography> */}
                    <Field.Text control={jobseekercontrol} name="fullName" label="Full Name" />
                  </Grid>
                  <Grid item xs={4}>
                    {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Email</Typography> */}
                    <Field.Text control={jobseekercontrol} name="email" label="Email" />
                  </Grid>
                  <Grid item xs={4}>
                    {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Mobile Number</Typography> */}
                    <Field.Text control={jobseekercontrol} name="mobileNumber" label="Mobile No."
                      InputProps={{
                        startAdornment: <InputAdornment position="start">+91</InputAdornment>,
                      }} />
                    {/* <Controller
                      name="mobileNumber"
                      control={jobseekercontrol}
                      render={({ field }) => (
                        <PhoneInput
                          {...field}
                          country={"in"}
                          value={field.value}
                          onChange={(value, country: any) => {
                            const countryCode = `+${country.dialCode}`;
                            const phoneNumber = value.slice(country.dialCode.length);
                            jobseekersetValue("countrycode", countryCode);
                            jobseekersetValue("mobileNumber", phoneNumber);
                            field.onChange(value);
                          }}
                          enableSearch={true}
                          inputStyle={{
                            width: "100%",
                            height: "56px",
                            borderRadius: "8px",
                            paddingLeft: "48px",
                            fontSize: "16px",
                            backgroundColor: "#F0F1F2",
                            border: 'none',
                          }}
                          buttonStyle={{
                            borderRadius: "8px 0 0 8px",
                            backgroundColor: "#F0F1F2",
                            border: 'none',
                          }}
                          containerStyle={{
                            width: "100%",
                            border: 'none',
                            position: 'relative',
                            zIndex: 100,
                          }}
                          dropdownStyle={{
                            borderRadius: "8px",
                            backgroundColor: "#F0F1F2",
                            border: 'none',
                            zIndex: 1300,
                            position: 'absolute',
                          }}
                          countryCodeEditable={false}
                        />
                      )}
                    /> */}
                  </Grid>
                  <Grid item xs={4}>
                    {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Job Role</Typography> */}
                    <RHFSelect control={jobseekercontrol} name="role" label="Job Role">
                      {_jobTitles.map((title) => (
                        <MenuItem key={title} value={title}>
                          {title}
                        </MenuItem>
                      ))}
                    </RHFSelect>
                  </Grid>
                  <Grid item xs={4}>
                    {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Gender</Typography> */}
                    <RHFSelect control={jobseekercontrol} name="gender" label="Gender">
                      {gender.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </RHFSelect>
                  </Grid>
                  <Grid item xs={4}>
                    {/* <Typography sx={{ mb: '5px', ml: '2px' }}>State</Typography> */}
                    <Box>
                      <Controller
                        name="state"
                        control={jobseekercontrol}
                        render={({ field }) => (
                          <Select
                            styles={{
                              control: (base: any) => ({
                                ...base,
                                borderRadius: '8px',
                                paddingBlock: '9.5px',
                                zIndex: 10,
                                border: 'none',
                                backgroundColor: '#EDEFF1',
                                '&:hover': {
                                  backgroundColor: '#EDEFF1',
                                },
                              }),
                              menu: (base: any) => ({
                                ...base,
                                zIndex: 1200,
                                position: 'absolute',
                              }),
                              placeholder: (base: any) => ({
                                ...base,
                                color: '#919EAB',
                                fontSize: '14px',
                              }),
                              dropdownIndicator: (base: any) => ({
                                ...base,
                                color: '#637381',
                                transform: 'scale(1,0.9)',
                              }),
                            }}
                            options={stateOptions}
                            placeholder="Select State"
                            isClearable
                            onChange={(option: { value: string; label: string } | null) => {
                              field.onChange(option ? option.label : null);
                              handleStateChange(option);
                            }}
                            value={
                              stateOptions.find((option) => option.label === field.value) || null
                            }
                          />
                        )}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={4}>
                    {/* <Typography sx={{ mb: '5px', ml: '2px' }}>City</Typography> */}
                    <Field.Text control={jobseekercontrol} name="city" label="City" />
                  </Grid>
                </Grid>

                <Grid item>
                  <Stack direction="row" sx={{ paddingBlock: '30px' }} gap={3}>
                    <LoadingButton
                      type="submit"
                      variant="contained"
                      loading={jobseekerisSubmitting || loader}
                      sx={{
                        backgroundColor: '#F15625',
                        color: 'white',
                        width: '150px',
                        '&:hover': {
                          background: 'rgba(241, 86, 37, 0.1)',
                          color: '#F15625',
                        },
                      }}
                    >
                      Register
                    </LoadingButton>
                  </Stack>
                </Grid>
              </>
            )}
          </form>
        </FormProvider>

        <FormProvider {...adminMethods}>
          <form onSubmit={adminhandleSubmit(onSubmit)}>
            {selectedType === 'Admin' && (
              <>
                <Typography variant="h4" sx={{ paddingTop: '15px' }}>
                  Create new Admin
                </Typography>
                <Grid container spacing={3} sx={{ paddingTop: '14px' }}>
                  <Grid item xs={4}>
                    {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Full Name</Typography> */}
                    <Field.Text
                      control={admincontrol}
                      name="fullName"
                      label="Full Name"
                      sx={{ mb: 2 }}
                    />
                  </Grid>
                  <Grid item xs={4}>
                    {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Email</Typography> */}
                    <Field.Text control={admincontrol} name="email" label="Email" sx={{ mb: 2 }} />
                  </Grid>
                  <Grid item xs={4}>
                    {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Mobile Number</Typography> */}
                    <Field.Text control={admincontrol} name="mobileNumber" label="Mobile No."
                      InputProps={{
                        startAdornment: <InputAdornment position="start">+91</InputAdornment>,
                      }} />
                    {/* <Controller
                      name="mobileNumber"
                      control={admincontrol}
                      render={({ field }) => (
                        <PhoneInput
                          {...field}
                          country={"in"}
                          value={field.value}
                          onChange={(value, country: any) => {
                            const countryCode = `+${country.dialCode}`;
                            const phoneNumber = value.slice(country.dialCode.length);
                            adminsetValue("countrycode", countryCode);
                            adminsetValue("mobileNumber", phoneNumber);
                            field.onChange(value);
                          }}
                          enableSearch={true}
                          inputStyle={{
                            width: "100%",
                            height: "56px",
                            borderRadius: "8px",
                            paddingLeft: "48px",
                            fontSize: "16px",
                            backgroundColor: "#F0F1F2",
                            border: 'none',
                          }}
                          buttonStyle={{
                            borderRadius: "8px 0 0 8px",
                            backgroundColor: "#F0F1F2",
                            border: 'none',
                          }}
                          containerStyle={{
                            width: "100%",
                            border: 'none',
                          }}
                          dropdownStyle={{
                            borderRadius: "8px",
                            backgroundColor: "#F0F1F2",
                            border: 'none',
                            zIndex: 1000,
                          }}
                          countryCodeEditable={false}
                        />
                      )}
                    /> */}
                  </Grid>
                </Grid>

                <Grid item>
                  <Stack direction="row" sx={{ paddingBlock: '10px' }} gap={3}>
                    <LoadingButton
                      type="submit"
                      variant="contained"
                      loading={adminisSubmitting || loader}
                      sx={{
                        backgroundColor: '#F15625',
                        color: 'white',
                        width: '150px',
                        '&:hover': {
                          background: 'rgba(241, 86, 37, 0.1)',
                          color: '#F15625',
                        },
                      }}
                    >
                      Register
                    </LoadingButton>
                  </Stack>
                </Grid>
              </>
            )}
          </form>
        </FormProvider>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={2000}
          onClose={handleSnackbarClose}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Stack>
    </>
  );
}
