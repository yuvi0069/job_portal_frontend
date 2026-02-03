'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import * as yup from 'yup';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { CONFIG } from 'src/config-global';

import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import { useBoolean } from 'src/hooks/use-boolean';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { Alert, Snackbar } from '@mui/material';
import { useRouter } from 'src/routes/hooks/use-router';

const ResetPasswordSchema = yup.object().shape({
  email: yup.string().email('Invalid email address').required('Email is required'),
});

const UpdatePasswordSchema = yup.object().shape({
  otp: yup.string().required('OTP is required').length(6, 'OTP must be exactly 6 characters'),
  newPassword: yup
    .string()
    .required('New password is required')
    .min(8, 'Password must be at least 8 characters')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
    .matches(/[0-9]/, 'Password must contain at least one number')
    .matches(/[@$!%*?&#]/, 'Password must contain at least one special character'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('newPassword')], 'Passwords do not match')
    .required('Confirm password is required'),
});

export function ResetPasswordView() {
  const [isUpdateMode, setIsUpdateMode] = useState(false);
  const token = localStorage.getItem('Token');
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'info' | 'warning',
  });

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const methodsResetPassword = useForm({
    resolver: yupResolver(ResetPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const methodsUpdatePassword = useForm({
    resolver: yupResolver(UpdatePasswordSchema),
    defaultValues: {
      otp: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
    control,
  } = isUpdateMode ? methodsUpdatePassword : methodsResetPassword;

  const onSubmit = handleSubmit(async (data: any) => {
    console.log(data);

    try {
      if (!isUpdateMode) {
        setEmail(data.email);
        const response = await axios.post(
          api_route.SendOtpToResetForEmployer,
          { email: data.email },
          {
            headers: {
              'Content-Type': 'application/json',
              'x-auth-token': `Bearer ${token}`,
            },
          }
        );

        console.log('OTP Sent:', response.data);
        setSnackbar({
          open: true,
          message: response.data.message || 'OTP sent successfully!',
          severity: 'success',
        });
        setIsUpdateMode(true);
      } else {
        const updateResponse = await axios.post(
          api_route.ForgotPasswordForEmployer,
          {
            otp: parseInt(data.otp, 10),
            email: email,
            new_password: data.confirmPassword,
            // confirmPassword: data.confirmPassword,
          },
          {
            headers: {
              'Content-Type': 'application/json',
              'x-auth-token': `Bearer ${token}`,
            },
          }
        );

        console.log('Password Updated:', data);
        setSnackbar({
          open: true,
          message: updateResponse.data.message || 'Password updated successfully!',
          severity: 'success',
        });

        if (updateResponse.data.status === true) {
          reset();
          router.push('/signIn/Employer');
        }
      }
    } catch (error) {
      console.error('Error:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Something went wrong',
        severity: 'error',
      });
    }
  });

  const showPassword = useBoolean();
  const showConfirmPassword = useBoolean();

  const renderForm = isUpdateMode ? (
    <>
      <Field.Code name="otp" control={control} />
      <Link
        component={RouterLink}
        href={paths.resetPassword}
        variant="body2"
        color="inherit"
        sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2, mb: 2 }}
      >
        Resend OTP?
      </Link>
      <Field.Text
        name="newPassword"
        hiddenLabel
        placeholder="New Password"
        control={control}
        type={showPassword.value ? 'text' : 'password'}
        sx={{ mb: 2 }}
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
      <Field.Text
        name="confirmPassword"
        hiddenLabel
        placeholder="Confirm Password"
        control={control}
        type={showConfirmPassword.value ? 'text' : 'password'}
        sx={{ mb: 2 }}
        InputLabelProps={{ shrink: true }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={showConfirmPassword.onToggle} edge="end">
                <Iconify
                  icon={
                    showConfirmPassword.value ? 'solar:eye-outline' : 'solar:eye-closed-outline'
                  }
                />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      <LoadingButton
        fullWidth
        size="large"
        color="inherit"
        type="submit"
        variant="contained"
        loading={isSubmitting}
      >
        Update Password
      </LoadingButton>
    </>
  ) : (
    <>
      <Field.Text
        name="email"
        hiddenLabel
        placeholder="Email address"
        control={control}
        sx={{ mb: 3 }}
      />

      <LoadingButton
        fullWidth
        size="large"
        color="inherit"
        type="submit"
        variant="contained"
        loading={isSubmitting}
      >
        Send Request
      </LoadingButton>
    </>
  );

  return (
    <Stack sx={{ textAlign: 'center' }}>
      <Box
        component="img"
        alt="Reset password"
        src={`${CONFIG.assetsDir}/assets/icons/auth/ic-lock-password.svg`}
        sx={{ mb: 3, width: 96, height: 96, mx: 'auto' }}
      />

      <Typography variant="h4">
        {isUpdateMode ? 'Update your password' : 'Forgot your password?'}
      </Typography>

      <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2, mb: 5 }}>
        {isUpdateMode
          ? `Enter the OTP sent to your email and create a new password.`
          : `Please enter the email address associated with your account and we'll email you a link to reset your password.`}
      </Typography>

      <Form
        methods={isUpdateMode ? methodsUpdatePassword : methodsResetPassword}
        onSubmit={onSubmit}
      >
        {renderForm}
      </Form>

      {!isUpdateMode && (
        <Link
          component={RouterLink}
          href={paths.signIn('Employer')}
          color="inherit"
          variant="subtitle2"
          sx={{
            mt: 3,
            gap: 1,
            mx: 'auto',
            alignItems: 'center',
            display: 'inline-flex',
          }}
          passHref
        >
          <Iconify width={16} icon="solar:alt-arrow-left-outline" />
          Return to Log In
        </Link>
      )}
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
  );
}
