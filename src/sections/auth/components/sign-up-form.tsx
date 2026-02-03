import { api_route } from '../../../api/api';
import type { Theme, SxProps } from '@mui/material/styles';
import { useForm, Controller, FormProvider, useFormState } from 'react-hook-form';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import axios from 'axios';
import { useState, useEffect } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { State, City } from 'country-state-city';
import CloseIcon from '@mui/icons-material/Close';

import { useBoolean } from 'src/hooks/use-boolean';

import { Field, RHFSelect, RHFTextField } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'src/routes/hooks/use-router';
import { MenuItem, Typography } from '@mui/material';
import PhoneInput from 'react-phone-input-2';

interface SignUpFormProps {
  sx?: SxProps<Theme>;
}

const tab2ValidationSchema = yup.object().shape({
  fullName: yup.string().required('Full Name is required'),
  mobileno: yup
    .string()
    .required('Mobile number is required')
    .matches(/^[6-9][0-9]{9}$/, 'Enter a valid mobile number'),
  email: yup
    .string()
    .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Enter a valid email')
    .required('Email is required'),
  countrycode: yup.string().required('Country code is required'),
  password: yup
    .string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
    .matches(/[0-9]/, 'Password must contain at least one number')
    .matches(/[@$!%*?&#]/, 'Password must contain at least one special character')
    .required('Password is required'),

  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
});

export function SignUpForm({ sx }: SignUpFormProps) {
  const tab1ValidationSchema = yup.object().shape({
    fullName: yup.string().required('Full name is required'),
    state: yup.string().required('State is required'),
    city: yup.string().required('City is required'),
    code: yup.string().required('Country code is required'),
    email: yup
      .string()
      .nullable()
      .notRequired()
      .test('email-validation', 'Enter a valid email', (value) => {
        if (!value || value.trim() === '') return true; // Allow empty
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(value);
      }),
    mobileno: yup
      .string()
      .required('Mobile number is required')
      .matches(/^[6-9][0-9]{9}$/, 'Enter a valid mobile number'),

    otp: yup.string().when([], {
      is: () => otpSent, // Only required if otp was sent
      then: (schema) => schema.required('OTP is required').min(6, 'OTP must be 6 digits'),
      otherwise: (schema) => schema.notRequired(),
    }),
  });

  const [otpSent, setOtpSent] = useState(false);

  const [selectedState, setSelectedState] = useState({ value: '', label: '' });
  const [cityOptions, setCityOptions] = useState<{ value: string; label: string }[]>([]);
  const showPassword = useBoolean();
  const [loading, setLoading] = useState(false);
  const showConformPassword = useBoolean();
  const router = useRouter();
  const [tabValue, setTabValue] = useState('1');
  const [otp, setOtp] = useState(false);

  const tab1Methods = useForm({
    resolver: yupResolver(tab1ValidationSchema),
    defaultValues: {
      fullName: '',
      state: '',
      city: '',
      email: '',
      mobileno: '',
      code: '+91',
      otp: '',
    },
  });

  const tab2Methods = useForm({
    resolver: yupResolver(tab2ValidationSchema),
    defaultValues: {
      fullName: '',
      mobileno: '',
      email: '',
      countrycode: '+91',
      password: '',
      confirmPassword: '',
    },
  });

  const {
    control: controlTab1,
    handleSubmit: handleSubmitTab1,
    reset: resetTab1,
    setValue: setValuetab1,

    formState: { errors: errorsTab1, isSubmitting: isSubmittingTab1 },
  } = tab1Methods;

  const {
    control: controlTab2,
    handleSubmit: handleSubmitTab2,
    reset: resetTab2,
    setValue: setValuetab2,
    formState: { errors: errorsTab2, isSubmitting: isSubmittingTab2 },
  } = tab2Methods;

  var mobileno = tab1Methods.watch('mobileno');
  var fullName = tab1Methods.watch('fullName');
  const email = tab1Methods.watch('email');
  // const code = tab1Methods.watch('code');
  const otpValue = tab1Methods.watch('otp');

  const isMobileValid = mobileno && mobileno.length === 10 && !errorsTab1.mobileno;
  const isMobileValidRegis = mobileno && mobileno.length === 10 && !errorsTab2.mobileno;
  const isEmailValid = email && /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  const isOtpValid = otpValue && !errorsTab1.otp;

  const stateOptions: { value: string; label: string }[] = State.getStatesOfCountry('IN').map(
    (state) => ({
      value: state.isoCode,
      label: state.name,
    })
  );

  const handleStateChange = (selectedOption: any) => {
    setSelectedState(selectedOption);
    console.log(stateOptions);
    const cities = City.getCitiesOfState('IN', selectedOption?.value || '');
    setCityOptions(cities.map((city) => ({ value: city.name, label: city.name })));
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: string) => {
    setTabValue(newValue);
    resetTab2();
    resetTab1();
  };

  const otpOpen = () => {
    setOtp(true);
  };

  const SendOtp = async () => {
    setLoading(true);
    try {
      // if (mobileno.startsWith(code.replace('+', ''))) {
      //   mobileno = mobileno.slice(code.length - 1);
      // }

      const jsonData = {
        name: fullName,
        mobile_number: mobileno,
        email: email,
        country_code: '+91',
        action: 'Register',
      };

      console.log('Sending OTP for:', { mobileno });
      const response = await axios.post(api_route.JobSeekerSendOTP, jsonData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      console.log(response.data);
      setSnackbar({
        open: true,
        message: response.data.message,
        severity: 'success',
      });
      setOtpSent(true);
      otpOpen();
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error('Error sending OTP:', error.response?.data?.message);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Registration failed. Please try again.',
        severity: 'error',
      });
    }
  };

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'info' | 'warning',
  });

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const onSubmitTab1Login = async (data: any) => {
    console.log('Data', data);

    // if (data.mobileno.startsWith(data.code.replace('+', ''))) {
    //   data.mobileno = data.mobileno.slice(data.code.length - 1); // Remove the code
    // }
    try {
      const { fullName, state, email, city, mobileno, otp } = tab1Methods.getValues();
      const data = {
        name: fullName,
        state: state,
        city: city,
        register_from :"website",
        email: email,
        countryCode: '+91',
        mobile_number: mobileno,
        otp: parseInt(otp ?? ''),
      };
      console.log('Logging in with use Details:', { fullName, state, email, city, mobileno, otp });

      const response = await axios.post(api_route.JobSeekerRegister, data, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const { token, uuid } = response.data.userData;
      console.log('Success:', response.data.userData);
      localStorage.setItem('Token', token);
      localStorage.setItem('Full Name', response.data.userData.fullName);
      localStorage.setItem('UUID', uuid);
      localStorage.setItem('City', response.data.userData.city);
      localStorage.setItem('State', response.data.userData.state);
      localStorage.setItem('LoginType', 'JobSeeker');
      localStorage.setItem(
        'Profile Completion',
        response.data.userData?.profile_completion ? response.data.userData?.profile_completion : 0
      );
      resetTab1();

      setSnackbar({
        open: true,
        message: response.data.message,
        severity: 'success',
      });
      router.push('/dashboard');
    } catch (error) {
      console.error('Error logging in:', error);
      console.log(error.response.data.message, 'error');
      setSnackbar({
        open: true,
        message: error.response.data.message,
        severity: 'error',
      });
    }
  };

  const onSubmitTab2 = async (data: any) => {
    setLoading(true);
    console.log(data);

    try {
      // if (data.mobileno.startsWith(data.countrycode.replace('+', ''))) {
      //   data.mobileno = data.mobileno.slice(data.countrycode.length - 1); // Remove the code
      // }
      const jsonData = {
        // firstName: data.firstName,
        // lastName: data.lastName,
        fullName: data.fullName,
        mobileNumber: data.mobileno,
        email: data.email,
        password: data.password,
        countryCode: '+91',
        confirmPassword: data.confirmPassword,
      };

      console.log('Tab 2 Data:', JSON.stringify(jsonData));

      const response = await axios.post(api_route.EmployerRegister, JSON.stringify(jsonData), {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (response.data.status === false) {
        console.log('Success:', response.data);
        setSnackbar({
          open: true,
          message: response.data.message,
          severity: 'error',
        });
      } else {
        setSnackbar({
          open: true,
          message: response.data.message,
          severity: 'success',
        });
        resetTab2();
        router.push('/signIn/Employer');
      }
    } catch (error) {
      setLoading(false);
      console.error('API error:', error.response ? error.response.data : error.message);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Registration failed. Please try again.',
        severity: 'error',
      });
    }
  };

  const [resendTimer, setResendTimer] = useState(0);

  const startResendTimer = () => {
    setResendTimer(60);
  };

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const onResendOtpClick = async () => {
    try {
      setValuetab1('otp', '');
      await SendOtp();
      startResendTimer();
    } catch (error) {
      console.error('Error resending OTP:', error);
    }
  };

  return (
    <TabContext value={tabValue}>
      <Box>
        <TabList
          onChange={handleTabChange}
          aria-label="Sign Up Tabs"
          indicatorColor="primary"
          sx={{
            '& .MuiTabs-indicator': {
              backgroundColor: '#FA541C',
            },
          }}
        >
          <Tab label="Job Seeker" value="1" />
          <Tab label="Employer" value="2" />
        </TabList>
      </Box>

      <TabPanel value="1" sx={{ width: '100%', paddingInline: 0 }}>
        <FormProvider {...tab1Methods}>
          <Stack spacing={3} component="form" sx={sx}>
            <RHFTextField
              name="fullName"
              label={
                <span>
                  Full Name{' '}
                  <Typography component="span" variant="caption" style={{ color: '#F15625' }}>
                    *
                  </Typography>
                </span>
              }
              control={controlTab1}
              error={!!errorsTab1.fullName}
              helperText={errorsTab1.fullName?.message}
            />

            <Controller
              name="state"
              control={controlTab1}
              render={({ field }) => (
                <RHFSelect
                  {...field}
                  label={
                    <span>
                      Select State{' '}
                      <Typography component="span" variant="caption" style={{ color: '#F15625' }}>
                        *
                      </Typography>
                    </span>
                  }
                  control={controlTab1}
                  error={!!errorsTab1.state}
                  helperText={errorsTab1.state?.message}
                  onChange={(event: any) => {
                    const selectedValue = event.target.value;
                    const selectedOption = stateOptions.find(
                      (state) => state.label === selectedValue
                    );
                    field.onChange(selectedValue);
                    console.log(selectedOption);

                    setSelectedState(selectedOption || { value: '', label: '' });
                    handleStateChange(selectedOption || { value: '', label: '' });
                  }}
                  value={field.value || ''}
                  InputProps={{
                    endAdornment: field.value && (
                      <InputAdornment sx={{ paddingRight: '10px' }} position="end">
                        <IconButton
                          size="small"
                          onClick={() => {
                            field.onChange('');
                            setSelectedState({ value: '', label: '' });
                            handleStateChange({ value: '', label: '' });
                          }}
                        >
                          <CloseIcon sx={{ fontSize: '16px' }} />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                >
                  {stateOptions.map((option) => (
                    <MenuItem key={option.label} value={option.label}>
                      {option.label}
                    </MenuItem>
                  ))}
                </RHFSelect>
              )}
            />
            <RHFTextField
              name="city"
              label={
                <span>
                  City{' '}
                  <Typography component="span" variant="caption" style={{ color: '#F15625' }}>
                    *
                  </Typography>
                </span>
              }
              control={controlTab1}
              error={!!errorsTab1.city}
              helperText={errorsTab1.city?.message}
            />

            <RHFTextField
              name="email"
              label='Email'
              control={controlTab1}
              error={!!errorsTab1.email}
              helperText={errorsTab1.email?.message}
            />

            <Controller
              name="mobileno"
              control={controlTab1}
              render={({ field }) => (
                <RHFTextField
                  {...field}
                  label={
                    <span>
                      Mobile No{' '}
                      <Typography component="span" variant="caption" style={{ color: '#F15625' }}>
                        *
                      </Typography>
                    </span>
                  }
                  error={!!errorsTab1?.mobileno}
                  helperText={errorsTab1?.mobileno?.message}
                  onChange={(e) => {
                    field.onChange(e);
                    if (errorsTab1?.mobileno) {
                      tab1Methods.trigger('mobileno');
                    }
                  }}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">+91</InputAdornment>,
                  }}
                />
              )}
            />



            {/* <Controller
              name="mobileno"
              control={controlTab1}
              render={({ field }) => (
                <PhoneInput
                  {...field}
                  country={'in'}
                  value={field.value}
                  onChange={(value, country: any) => {
                    const countryCode = `+${country.dialCode}`;
                    const phoneNumber = value.slice(country.dialCode.length);
                    setValuetab1('code', countryCode);
                    setValuetab1('mobileno', phoneNumber);
                    field.onChange(value);
                    console.log(value);
                  }}
                  enableSearch={true}
                  inputStyle={{
                    width: '100%',
                    height: '56px',
                    borderRadius: '8px',
                    paddingLeft: '48px',
                    fontSize: '16px',
                    backgroundColor: '#F6F7F8',
                    border: 'none',
                  }}
                  buttonStyle={{
                    borderRadius: '8px 0 0 8px',
                    backgroundColor: '#F6F7F8',
                    border: 'none',
                  }}
                  containerStyle={{
                    width: '100%',
                    border: 'none',
                  }}
                  dropdownStyle={{
                    borderRadius: '8px',
                    backgroundColor: '#F6F7F8',
                    zIndex: 1000,
                    border: 'none',
                  }}
                  countryCodeEditable={false}
                />
              )}
            /> */}
            {/* {errorsTab1.mobileno && (
              <Typography variant="caption" color="#f15625" sx={{ ml: 1 }}>
                {errorsTab1.mobileno.message}
              </Typography>
            )} */}

            {isMobileValid && otp && (
              <>
                <Field.Code name="otp" />
                <Box
                  color="inherit"
                  sx={{
                    alignSelf: 'flex-end',
                    fontSize: '14px',
                    cursor: resendTimer > 0 ? 'not-allowed' : 'pointer',
                  }}
                  onClick={async () => {
                    if (resendTimer === 0) {
                      await onResendOtpClick();
                    }
                  }}
                >
                  {resendTimer > 0 ? (
                    <>
                      Resent code in <span style={{ fontWeight: 'bold' }}>{resendTimer}s</span>
                    </>
                  ) : (
                    'Resend OTP?'
                  )}
                </Box>
              </>
            )}
            {!otp ? (
              <LoadingButton
                variant="contained"
                size="large"
                fullWidth
                loading={loading}
                disabled={!isMobileValid && !isOtpValid}
                onClick={async () => {
                  const isValid = await tab1Methods.trigger();
                  if (isValid) {
                    SendOtp();
                  }
                }}
              >
                Send OTP
              </LoadingButton>
            ) : (
              <LoadingButton
                variant="contained"
                size="large"
                fullWidth
                loading={isSubmittingTab1}
                onClick={() => {
                  handleSubmitTab1(onSubmitTab1Login)(); // this already includes validation
                }}
              >
                Log In
              </LoadingButton>
            )}
          </Stack>
        </FormProvider>
      </TabPanel>

      <TabPanel value="2" sx={{ paddingInline: 0 }}>
        <FormProvider {...tab2Methods}>
          <Stack spacing={3} component="form" sx={sx}>
            <RHFTextField
              name="fullName"
              label={
                <span>
                  Full Name{' '}
                  <Typography component="span" variant="caption" style={{ color: '#F15625' }}>
                    *
                  </Typography>
                </span>
              }
              control={controlTab2}
              error={!!errorsTab2.fullName}
              helperText={errorsTab2.fullName?.message}
            />

            <RHFTextField
              name="email"
              label={
                <span>
                  Email{' '}
                  <Typography component="span" variant="caption" style={{ color: '#F15625' }}>
                    *
                  </Typography>
                </span>
              }
              control={controlTab2}
              error={!!errorsTab2.email}
              helperText={errorsTab2.email?.message}
            />
            <RHFTextField
              name="mobileno"
              label={
                <span>
                  Mobile No{' '}
                  <Typography component="span" variant="caption" style={{ color: '#F15625' }}>
                    *
                  </Typography>
                </span>
              }
              control={controlTab2}
              error={!!errorsTab2?.mobileno}
              helperText={errorsTab2?.mobileno?.message}
              InputProps={{
                startAdornment: <InputAdornment position="start">+91</InputAdornment>,
              }}
            />

            {/* <Controller
              name="mobileno"
              control={controlTab2}
              render={({ field }) => (
                <PhoneInput
                  {...field}
                  country={'in'}
                  value={field.value}
                  onChange={(value, country: any) => {
                    const countryCode = `+${country.dialCode}`;
                    const mobileNumber = value.slice(country.dialCode.length);
                    setValuetab2('countrycode', countryCode);
                    setValuetab2('mobileno', mobileNumber);
                    field.onChange(value);
                  }}
                  enableSearch={true}
                  inputStyle={{
                    width: '100%',
                    height: '56px',
                    borderRadius: '8px',
                    paddingLeft: '48px',
                    fontSize: '16px',
                    backgroundColor: '#F6F7F8',
                    border: 'none',
                  }}
                  buttonStyle={{
                    borderRadius: '8px 0 0 8px',
                    backgroundColor: '#F6F7F8',
                    border: 'none',
                  }}
                  containerStyle={{
                    width: '100%',
                    border: 'none',
                  }}
                  dropdownStyle={{
                    borderRadius: '8px',
                    backgroundColor: '#F6F7F8',
                    zIndex: 1000,
                    border: 'none',
                  }}
                  countryCodeEditable={false}
                />
              )}
            />
            {errorsTab2.mobileno && (
              <Typography variant="caption" color="#f15625" sx={{ ml: 1 }}>
                {errorsTab2.mobileno.message}
              </Typography>
            )} */}

            <RHFTextField
              name="password"
              label={
                <span>
                  Password{' '}
                  <Typography component="span" variant="caption" style={{ color: '#F15625' }}>
                    *
                  </Typography>
                </span>
              }
              control={controlTab2}
              error={!!errorsTab2.password}
              helperText={errorsTab2.password?.message}
              type={showPassword.value ? 'text' : 'password'}
              InputLabelProps={{ shrink: true }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={showPassword.onToggle} edge="end">
                      <Iconify
                        icon={showPassword.value ? 'solar:eye-outline' : 'solar:eye-closed-outline'}
                      />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <RHFTextField
              name="confirmPassword"
              label={
                <span>
                  Confirm Password{' '}
                  <Typography component="span" variant="caption" style={{ color: '#F15625' }}>
                    *
                  </Typography>
                </span>
              }
              type={showConformPassword.value ? 'text' : 'password'}
              control={controlTab2}
              InputLabelProps={{ shrink: true }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={showConformPassword.onToggle} edge="end">
                      <Iconify
                        icon={
                          showConformPassword.value
                            ? 'solar:eye-outline'
                            : 'solar:eye-closed-outline'
                        }
                      />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              error={!!errorsTab2.confirmPassword}
              helperText={errorsTab2.confirmPassword?.message}
            />

            <LoadingButton
              fullWidth
              size="large"
              type="button"
              variant="contained"
              loading={isSubmittingTab2}
              onClick={async () => {
                const isValid = await tab2Methods.trigger();
                if (isValid) {
                  handleSubmitTab2(onSubmitTab2)();
                }
              }}
            >
              Register
            </LoadingButton>
          </Stack>
        </FormProvider>
      </TabPanel>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </TabContext>
  );
}
