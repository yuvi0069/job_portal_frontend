import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import Grid from '@mui/material/Grid';
import { Typography, Divider, Box, Alert } from '@mui/material';
import Snackbar from '@mui/material/Snackbar';
import { LoadingButton } from '@mui/lab';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import axios from 'axios';
import { Field, RHFSelect } from 'src/components/hook-form';
import { useEffect, useState } from 'react';
import { api_route } from 'src/api/api';
import { LoadingScreen } from 'src/components/loading-screen';
import { useRouter } from 'src/routes/hooks/use-router';
import PhoneInput from 'react-phone-input-2';
import { MenuItem } from '@mui/material';

export default function AccountSettings({ data, onSave, id }: any) {
  console.log(id);
  const token = localStorage.getItem('Admin Token');
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'info' | 'warning',
  });
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(false);

  const contactValidationSchema = Yup.object().shape({
    contactPersonName: Yup.string().required('Contact Person Name is required'),
    designation: Yup.string().required('Designation is required'),
    phoneno: Yup.string()
      .matches(/^\d{10}$/, 'Mobile number must be exactly 10 digits')
      .required('Phone number is required'),
    email: Yup.string().email('Invalid email address').required('Email is required'),
    // country_code: Yup.string(),
  });

  const contactForm = useForm({
    resolver: yupResolver(contactValidationSchema),
    defaultValues: {
      contactPersonName: data.contactPersonName || '',
      designation: data.designation || '',
      phoneno: data.phoneno || '',
      email: data.email || '',
      //   country_code: '+91',
    },
  });

  const {
    handleSubmit: handleSubmitContact,
    setValue,
    control,
    getValues,
    formState: { errors, isSubmitting: isSubmittingContact },
  } = contactForm;

  const handleContactSubmit = async (formData: any) => {
    setLoader(true);
    const { email, location, phoneno, contactPersonName, designation } = formData;
    onSave(formData);
    const data = {
      mobile_number: phoneno,
      full_name: contactPersonName,
      designation: designation,
      // 'new_password': location,
      email: email,
    };
    try {
      const response = await axios.post(api_route.updateClientByAdmin, data, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
          user_uuid: id,
        },
      });
      console.log(response.data.message);
      setSnackbar({
        open: true,
        message: response.data.message,
        severity: 'success',
      });

      setLoader(false);
    } catch (error) {
      setSnackbar({
        open: true,
        message: error.response.data.message,
        severity: 'error',
      });
      console.error('API error:', error.response ? error.response.data : error.message);
      setLoader(false);
    }
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const designation = [
    { label: 'Owner', value: 'Owner' },
    { label: 'Partner', value: 'Partner' },
    { label: 'Manager', value: 'Manager' },
    { label: 'Brand HR Manager', value: 'Brand HR Manager' },
    { label: 'Hiring Agent', value: 'Hiring Agent' },
    { label: 'Staff', value: 'Staff' },
  ];

  return (
    <>
      {loading ? (
        <LoadingScreen />
      ) : (
        <>
          <Stack direction="column">
            <Typography variant="h5" sx={{ paddingBottom: '15px' }}>
              Contact Information
            </Typography>
            <FormProvider {...contactForm}>
              <form onSubmit={handleSubmitContact(handleContactSubmit)}>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <Typography sx={{ mb: '5px', ml: '2px' }}>Contact Person Name</Typography>
                    <Field.Text
                      name='contactPersonName'
                      label="Contact Person Name"
                      control={control}
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Typography sx={{ mb: '5px', ml: '2px' }}>Designation</Typography>
                    <RHFSelect
                      name='designation'
                      label="Designation"
                      control={control}
                    >
                      {designation.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </RHFSelect>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography sx={{ mb: '5px', ml: '2px' }}>Phone</Typography>
                    <Box
                      sx={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <Grid item xs={1.8}>
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            backgroundColor: 'rgb(246, 247, 248)',
                            paddingBlock: '15px',
                            borderRadius: '8px',
                            paddingInline: '3px',
                            color: '#919EAB',
                          }}
                        >
                          <img
                            src="/assets/images/employeraccount/indiaflag.svg"
                            alt="icon"
                            style={{
                              width: 25,
                              height: 25,
                              marginRight: '14px',
                              marginLeft: '10px',
                            }}
                          />
                          + 91
                        </Box>
                      </Grid>

                      <Divider orientation="vertical" variant="middle" flexItem sx={{ mx: 0.2 }} />

                      <Grid item xs={10.2}>
                        <Field.Text disabled name="phoneno" label="Phone Number" fullWidth />
                      </Grid>
                    </Box>
                    {/* <Controller
                                            name="phoneno"
                                            control={control}
                                            render={({ field }) => (
                                                <PhoneInput
                                                    {...field}
                                                    disabled
                                                    value={`${getValues("country_code") || ""}${getValues("phoneno") || ""}`}
                                                    onChange={(value, country: any) => {
                                                        const countryCode = `+${country.dialCode}`;
                                                        var phoneNumber = value.replace(countryCode, "").trim();
                                                        if (countryCode !== getValues('country_code')) {

                                                            setValue("country_code", countryCode);
                                                            phoneNumber = '';
                                                        }
                                                        setValue("phoneno", phoneNumber);
                                                        field.onChange(`${countryCode}${phoneNumber}`);
                                                    }}
                                                    enableSearch={true}
                                                    inputStyle={{
                                                        width: "100%",
                                                        height: "56px",
                                                        borderRadius: "8px",
                                                        paddingLeft: "48px",
                                                        fontSize: "16px",
                                                        backgroundColor: "#E5E8EB",
                                                        border:'none',
                                                    }}
                                                    buttonStyle={{
                                                        borderRadius: "8px 0 0 8px",
                                                        backgroundColor: "#E5E8EB",
                                                        border:'none',
                                                    }}
                                                    containerStyle={{
                                                        width: "100%",
                                                        border:'none',
                                                    }}
                                                    dropdownStyle={{
                                                        borderRadius: "8px",
                                                        backgroundColor: "#E5E8EB",
                                                        zIndex: 1000,
                                                        border:'none',
                                                    }}
                                                    countryCodeEditable={false}
                                                />
                                            )}
                                        /> */}
                  </Grid>
                  <Grid item xs={12}>
                    <Typography sx={{ mb: '5px', ml: '2px' }}>Email</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Field.Text
                        name="email"
                        control={control}
                        label={
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <EmailOutlinedIcon
                              style={{
                                width: 25,
                                height: 25,
                                color: '#6c757d',
                                marginRight: '14px',
                              }}
                            />
                            Email Address
                          </Box>
                        }
                      />
                    </Box>
                  </Grid>
                  <Grid item>
                    <Stack direction="row" sx={{ paddingBottom: '40px' }} gap={3}>
                      <LoadingButton
                        type="submit"
                        variant="contained"
                        loading={isSubmittingContact || loader}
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
                        Save Changes
                      </LoadingButton>
                    </Stack>
                  </Grid>
                </Grid>
              </form>
            </FormProvider>
          </Stack>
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
        </>
      )}
    </>
  );
}
