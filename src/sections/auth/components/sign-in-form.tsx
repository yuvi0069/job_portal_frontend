import type { Theme, SxProps } from '@mui/material/styles';
import { useForm, Controller, FormProvider } from 'react-hook-form';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';

import { Iconify } from 'src/components/iconify';
import { Field, RHFTextField } from 'src/components/hook-form';
import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'src/routes/hooks/use-router';
import { log } from 'console';
import axios from 'axios';
import { api_route } from 'src/api/api';
import Snackbar from '@mui/material/Snackbar';
import { Alert, Divider } from '@mui/material';
import PhoneInput from 'react-phone-input-2';

type SignUpFormProps = {
  sx?: SxProps<Theme>;
  useRole: any;
};

const emailValidationSchema = yup.object().shape({
  otp: yup.string().required('OTP is required'),
  email: yup
    .string()
    .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Enter a valid email')
    .required('Email is required'),
});

const phoneValidationSchema = yup.object().shape({
  mobileno: yup
    .string()
    .required('Mobile number is required')
    .matches(/^[6-9][0-9]{9}$/, 'Enter a valid mobile number'),
  otp: yup.string().required('OTP is required'),
  countrycode: yup.string().required('Country code is required'),
});

const tab2ValidationSchema = yup.object().shape({
  email: yup
    .string()
    .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Enter a valid email')
    .required('Email is required'),
  password: yup
    .string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
    .matches(/[0-9]/, 'Password must contain at least one number')
    .matches(/[@$!%*?&#]/, 'Password must contain at least one special character')
    .required('Password is required'),
});

export function SignInForm({ sx, useRole }: SignUpFormProps) {
  const router = useRouter();
  const showPassword = useBoolean();
  const [loading, setLoading] = useState(false);

  const [tabValue, setTabValue] = useState(useRole);

  const mobileMethods = useForm({
    resolver: yupResolver(phoneValidationSchema),
    defaultValues: {
      mobileno: '',
      otp: '',
      countrycode: '+91',
    },
  });

  const emailMethods = useForm({
    resolver: yupResolver(emailValidationSchema),
    defaultValues: {
      email: '',
      otp: '',
    },
  });

  const tab2Methods = useForm({
    resolver: yupResolver(tab2ValidationSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const {
    control: controlmobile,
    handleSubmit: handleSubmitMobile,
    setValue: setValueMobile,
    formState: { errors: errorsmobile, isSubmitting: isSubmittingPhone },
  } = mobileMethods;

  const {
    control: controlEmail,
    handleSubmit: handleSubmitEmail,
    setValue,
    formState: { errors: errorsEmail, isSubmitting: isSubmittingEmail },
  } = emailMethods;

  const {
    control: controlTab2,
    handleSubmit: handleSubmitTab2,
    reset: resetTab2,
    formState: { errors: errorsTab2, isSubmitting: isSubmittingTab2 },
  } = tab2Methods;

  const handleTabChange = (event: React.SyntheticEvent, newValue: string) => {
    setTabValue(newValue);
  };

  const [otp, setOtp] = useState(false);

  const otpOpen = async () => {
    setOtp(true);
  };

  var mobileno = mobileMethods.watch('mobileno');
  const countrycode = mobileMethods.watch('countrycode');
  const otpValueMobile = mobileMethods.watch('otp');
  const otpValueEmail = emailMethods.watch('otp');
  const email = emailMethods.watch('email');

  const isMobileValid = mobileno && mobileno.length === 10 && !errorsmobile.mobileno;
  const isOtpValidMobile = otpValueMobile && !errorsmobile.otp;

  const isEmailValid = email && /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  const isOtpValidEmail = otpValueEmail && !errorsmobile.otp;

  const isOtpValid = isOtpValidMobile || isOtpValidEmail;

  const SendOtp = async () => {
    setLoading(true);
    try {
      if (isEmailValid && isMobileValid) {
        setSnackbar({
          open: true,
          message: 'Please enter either an email or a mobile number.',
          severity: 'error',
        });

        setLoading(false);
        return;
      }
      if (isEmailValid) {
        const jsonData = {
          email: email,
          action: 'Login',
        };
        console.log('Sending OTP for Email:', { email });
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

        setLoading(false);
        otpOpen();
      } else if (isMobileValid) {
        if (mobileno.startsWith(countrycode.replace('+', ''))) {
          mobileno = mobileno.slice(countrycode.length - 1);
        }
        const jsonData = {
          countrycode: countrycode,
          mobile_number: mobileno,
          action: 'Login',
        };
        console.log('Sending OTP for Mobile:', { countrycode, mobileno });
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

        setLoading(false);
        otpOpen();
      } else {
        setLoading(false);
        setSnackbar({
          open: true,
          message: 'Please enter a valid email or mobile number.',
          severity: 'error',
        });
      }
    } catch (error) {
      setLoading(false);
      console.error('Error sending OTP:', error.response?.data?.message);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Sending OTP failed. Please try again.',
        severity: 'error',
      });
    }
  };

  const onSubmitMobile = async (data: any) => {
    console.log('Tab 1 Data:', data);
    setLoading(true);

    // if (data.mobileno.startsWith(data.countrycode.replace('+', ''))) {
    //   data.mobileno = data.mobileno.slice(data.countrycode.length - 1);
    // }

    try {
      const { mobileno, otp } = mobileMethods.getValues();
      const data = {
        country_code: '+91',
        mobile_number: mobileno,
        otp: parseInt(otp),
      };
      console.log('Logging in with use Details:', { countrycode, mobileno, otp });

      const response = await axios.post(api_route.JobSeekerLogin, data, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const { fullName, token, uuid } = response.data.userData;
      console.log('Success:', response.data.userData);
      localStorage.setItem('Token', token);
      localStorage.setItem('Full Name', fullName);
      localStorage.setItem('UUID', uuid);
      localStorage.setItem('City', response.data.userData.city);
      localStorage.setItem('State', response.data.userData.state);
      localStorage.setItem('LoginType', 'JobSeeker');
      localStorage.setItem(
        'Profile Completion',
        response.data.userData?.profile_completion ? response.data.userData?.profile_completion : 0
      );
      setLoading(false);
      // resetTab1();

      setSnackbar({
        open: true,
        message: response.data.message,
        severity: 'success',
      });

      router.push('/dashboard');
    } catch (error) {
      setLoading(false);
      console.error('Error logging in:', error);
      setSnackbar({
        open: true,
        message: error.response.data.message,
        severity: 'error',
      });
    }
  };

  const onSubmitEmail = async (data: any) => {
    console.log('Tab 1 Data:', data);
    setLoading(true);
    try {
      const { email, otp } = emailMethods.getValues();
      console.log(email, otp);
      const data = {
        email: email,
        otp: parseInt(otp),
      };
      console.log('Logging in with use Details:', { email, otp });

      const response = await axios.post(api_route.JobSeekerLogin, data, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const { fullName, token, uuid } = response.data.userData;
      console.log('Success:', response.data.userData);
      localStorage.setItem('Token', token);
      localStorage.setItem('Full Name', fullName);
      localStorage.setItem('UUID', uuid);
      localStorage.setItem('City', response.data.userData.city);
      localStorage.setItem('State', response.data.userData.state);
      localStorage.setItem('LoginType', 'JobSeeker');
      localStorage.setItem(
        'Profile Completion',
        response.data.userData?.profile_completion ? response.data.userData?.profile_completion : 0
      );
      // resetTab1();

      setSnackbar({
        open: true,
        message: response.data.message,
        severity: 'success',
      });

      router.push('/dashboard');
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error('Error logging in:', error);
      setSnackbar({
        open: true,
        message: error.data.message,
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

  const onSubmitTab2 = async (data: any) => {
    try {
      const jsonData = {
        email: data.email,
        password: data.password,
      };

      console.log('Tab 2 Data:', JSON.stringify(jsonData));

      const response = await axios.post(api_route.EmployerLogin, JSON.stringify(jsonData), {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      console.log('Success:', response.data);

      const { token } = response.data;
      const {
        fullName,
        user_uuid,
        plan_name,
        profile_completion,
        purchase_plan_uuid,
        purchased_plan_expiry,
        company_name,
      } = response.data.clientData;

      setSnackbar({
        open: true,
        message: response.data.messge,
        severity: 'success',
      });

      localStorage.setItem('Token', token);
      localStorage.setItem('Full Name', fullName);
      localStorage.setItem('UUID', user_uuid);
      localStorage.setItem('PlanName', plan_name);
      localStorage.setItem('PlanPurchaseUUID', purchase_plan_uuid);
      localStorage.setItem('PlanExpiry', purchased_plan_expiry);
      localStorage.setItem('LoginType', 'Employer');
      localStorage.setItem('CompanyName',company_name);
      localStorage.setItem(
        'Profile Completion',
        profile_completion ? profile_completion : 0
      );

      setSnackbar({
        open: true,
        message: 'Login successful!',
        severity: 'success',
      });

      resetTab2();

      router.push(
        profile_completion >= 90 ? '/employersDashboard' : '/employersAccountSetup'
      );
    } catch (error) {
      console.error('API error:', error.response ? error.response.data : error.message);

      setSnackbar({
        open: true,
        message: error.response.data.message,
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
      setValueMobile('otp', '');
      setValue('otp', '');
      await otpOpen();
      startResendTimer();
      SendOtp();
    } catch (error) {
      console.error('Error resending OTP:', error);
    }
  };

  return (
    <TabContext value={tabValue}>
      <Box>
        <TabList
          onChange={handleTabChange}
          aria-label="lab API tabs example"
          indicatorColor="primary"
          sx={{
            '& .MuiTabs-indicator': {
              backgroundColor: '#FA541C',
            },
          }}
        >
          <Tab label="Job Seeker" value="JobSeeker" />
          <Tab label="Employer" value="Employer" />
        </TabList>
      </Box>

      <TabPanel value="JobSeeker" sx={{ width: '100%', paddingInline: 0 }}>
        <FormProvider {...mobileMethods}>
          <Stack component="form" spacing={3} sx={sx}>
            <RHFTextField
              name="mobileno"
              label={<span>Mobile No</span>}
              control={controlmobile}
              error={!!errorsmobile?.mobileno}
              helperText={errorsmobile?.mobileno?.message}
              InputProps={{
                startAdornment: <InputAdornment position="start">+91</InputAdornment>,
              }}
            />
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
          </Stack>
        </FormProvider>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingBlock: '15px',
          }}
        >
          <Divider sx={{ flex: 1 }} />
          <Box sx={{ mx: 2, textAlign: 'center', fontWeight: 'bold', color: '#888' }}>OR</Box>
          <Divider sx={{ flex: 1 }} />
        </Box>
        <FormProvider {...emailMethods}>
          <Stack component="form" spacing={3} sx={sx}>
            <Controller
              name="email"
              control={controlEmail}
              render={({ field }) => (
                <RHFTextField
                  {...field}
                  label="Email"
                  type="email"
                  InputLabelProps={{ shrink: true }}
                  error={!!errorsEmail.email}
                  helperText={errorsEmail.email?.message}
                />
              )}
            />
            {isEmailValid && otp && (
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

            <LoadingButton
              fullWidth
              size="large"
              type="submit"
              variant="contained"
              loading={loading || isSubmittingPhone || isSubmittingEmail}
              onClick={async (e) => {
                e.preventDefault();
                if (mobileno) {
                  otp ? handleSubmitMobile(onSubmitMobile)() : SendOtp();
                } else if (email) {
                  otp ? handleSubmitEmail(onSubmitEmail)() : SendOtp();
                } else {
                  setSnackbar({
                    open: true,
                    message: 'Please provide a valid OTP.',
                    severity: 'error',
                  });
                }
              }}
            disabled={!(isMobileValid || isEmailValid || isOtpValid)}
            >
              {otp ? 'Log In' : 'Send OTP'}
            </LoadingButton>
          </Stack>
        </FormProvider>
      </TabPanel>

      <TabPanel value="Employer" sx={{ paddingInline: 0 }}>
        <FormProvider {...tab2Methods}>
          <Stack component="form" spacing={3} sx={sx}>
            <RHFTextField
              name="email"
              label="Email address"
              InputLabelProps={{ shrink: true }}
              control={controlTab2}
            />
            <RHFTextField
              name="password"
              label="Password"
              control={controlTab2}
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
            <Link
              component={RouterLink}
              href={paths.resetPassword}
              variant="body2"
              color="inherit"
              sx={{ alignSelf: 'flex-end' }}
            >
              Forgot password?
            </Link>
            <LoadingButton
              fullWidth
              color="inherit"
              size="large"
              type="submit"
              variant="contained"
              onClick={handleSubmitTab2(onSubmitTab2)}
              loading={isSubmittingTab2}
            >
              Log In
            </LoadingButton>
          </Stack>
        </FormProvider>
      </TabPanel>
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
    </TabContext>
  );
}
