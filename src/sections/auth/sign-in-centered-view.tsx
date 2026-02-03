'use client';

import type { Theme, SxProps } from '@mui/material/styles';

import axios from 'axios';
import * as yup from 'yup';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, FormProvider } from 'react-hook-form';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';
import { Alert, Snackbar, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';

import { Iconify } from 'src/components/iconify';
import { Field } from 'src/components/hook-form';
import { Logo } from 'src/components/logo';
import { api_route } from 'src/api/api';

// ----------------------------------------------------------------------

type SignUpFormProps = {
  sx?: SxProps<Theme>;
};

const ValidationSchema = yup.object().shape({
  email: yup
    .string()
    .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Enter a valid email')
    .required('Email is required'),
  password: yup.string().required('Password is required'),
});

export function SignInCenteredView({ sx }: SignUpFormProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'info' | 'warning',
  });

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const showPassword = useBoolean();

  const methods = useForm({
    resolver: yupResolver(ValidationSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const {
    // control,
    handleSubmit,
    // reset,
    // setValue,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = async (data: any) => {
    console.log(data);

    try {
      const loginData = {
        email: data.email,
        password: data.password,
      };

      const response = await axios.post(api_route.AdminLogin, loginData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      console.log(response.data.message);

      const { token, uuid, mobile_number, email, name, type } = response.data.data;
      localStorage.setItem('Admin uuid', uuid);
      localStorage.setItem('Admin Token', token);
      localStorage.setItem('LoginType', type);
      localStorage.setItem('Email', email);
      localStorage.setItem('Mobile Number', mobile_number);
      localStorage.setItem('Name', name);
      setSnackbar({
        open: true,
        message: response.data.message,
        severity: 'success',
      });
      router.push('/admin/dashboard');
    } catch (error: any) {
      console.log(error.response.data.message);

      setSnackbar({
        open: true,
        message: error.response.data.message,
        severity: 'error',
      });
      console.error(
        'Error saving education:',
        error.response ? error.response.data : error.message
      );
    }
  };

  return (
    <>
      <Logo sx={{ textAlign: 'center', pb: 5, width: '100%' }} />
      {/* <Typography variant="h4" sx={{ textAlign: 'center', pb: 1 }}>
                Admin Login
            </Typography> */}
      {/* <Form methods={methods} onSubmit={onSubmit}> */}
      {/* <SignInForm /> */}
      {/* </Form> */}
      <FormProvider {...methods}>
        <Stack spacing={3} component="form" sx={sx} onSubmit={handleSubmit(onSubmit)}>
          <Field.Text name="email" label="Email address" InputLabelProps={{ shrink: true }} />

          <Field.Text
            name="password"
            label="Password"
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
            href={paths.adminResetPassword}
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
            loading={loading || isSubmitting}
          >
            Login
          </LoadingButton>
          <Snackbar
            open={snackbar.open}
            autoHideDuration={4000}
            onClose={handleSnackbarClose}
            anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
          >
            <Alert
              onClose={handleSnackbarClose}
              severity={snackbar.severity}
              sx={{ width: '100%' }}
            >
              {snackbar.message}
            </Alert>
          </Snackbar>
        </Stack>
      </FormProvider>
    </>
  );
}
