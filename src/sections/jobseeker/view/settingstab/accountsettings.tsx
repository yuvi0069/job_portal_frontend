import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import Grid from '@mui/material/Grid';
import VerifiedIcon from '@mui/icons-material/Verified';
import {
  Typography,
  Divider,
  Button,
  Alert,
  Snackbar,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { Field, RHFCheckbox, RHFSwitch } from 'src/components/hook-form';
import { Box } from '@mui/system';
import { LoadingButton } from '@mui/lab';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import RoomOutlinedIcon from '@mui/icons-material/RoomOutlined';
import EditIcon from '@mui/icons-material/Edit';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { useRouter } from 'src/routes/hooks/use-router';
import { LoadingScreen } from 'src/components/loading-screen';
import PhoneInput from 'react-phone-input-2';

const notificationOptions = [
  { name: 'shortlisted', label: 'Notify me when employers shortlisted me' },
  { name: 'saved', label: 'Notify me when employers saved my profiles' },
  { name: 'expire', label: 'Notify me when my applied jobs expire' },
  { name: 'rejected', label: 'Notify me when employers rejected me' },
  { name: 'alerts', label: 'Notify me when I have up to 5 job alerts' },
];

export default function AccountSettings() {
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [code, setCode] = useState()
  const token = localStorage.getItem('Token');

  const [isEditable, setIsEditable] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'info' | 'warning',
  });
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const validationSchema = Yup.object().shape({
    phoneno: Yup.string().required('Phone No is required'),
    userName: Yup.string().required('Name No is required'),
    email: Yup.string().required('Email is required'),
    country_code: Yup.string().required('Country code is required'),
  });

  const privacyValidationSchema = Yup.object().shape({
    profiles: Yup.boolean(),
    resume: Yup.boolean(),
  });

  const notificationvalidationSchema = Yup.object().shape({
    shortlisted: Yup.boolean(),
    saved: Yup.boolean(),
    expire: Yup.boolean(),
    rejected: Yup.boolean(),
    alerts: Yup.boolean(),
    role: Yup.string().required('Role is required'),
    joblocation: Yup.string().required('Location is required'),
  });

  const methods = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      phoneno: '',
      email: '',
      userName: '',
      country_code: ''
    },
  });

  const privacyMethods = useForm({
    resolver: yupResolver(privacyValidationSchema),
    defaultValues: {
      profiles: false,
      resume: false,
    },
  });

  const notificationMethods = useForm({
    resolver: yupResolver(notificationvalidationSchema),
    defaultValues: {
      shortlisted: false,
      saved: false,
      expire: false,
      rejected: false,
      alerts: false,
      role: '',
      joblocation: '',
    },
  });

  const {
    handleSubmit: handleSubmit,
    formState: { isSubmitting, errors },
    control: getControl,
    setValue,
    getValues,
  } = methods;

  const { handleSubmit: handleSubmitProfile, control } = privacyMethods;

  const { handleSubmit: handleSubmitNotification } = notificationMethods;

  const jobSeekerProfile = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('Token');
      const response = await axios.get(api_route.GetJobSeekerProfile, {
        headers: {
          'x-auth-token': `Bearer ${token}`,
        },
      });
      setLoading(false);
      setValue('userName', response.data.userData.fullName);
      setValue('email', response.data.userData.email);
      setValue('phoneno', response.data.userData.mobile_number);
      setValue('country_code', response.data.userData.country_code);
      setIsEmailVerified(response.data.userData.email_verified);
      console.log('Fetched Experiences:', response.data.userData.userDetails.cv_url);
    } catch (error) {
      console.error(
        'Error fetching experiences:',
        error.response ? error.response.data : error.message
      );
    }
  };

  useEffect(() => {
    jobSeekerProfile();
  }, []);

  const onSubmit = async (data: any) => {
    console.log('Form Data:', data);

    try {
      const token = localStorage.getItem('Token');
      const profileData = {
        name: data.userName,
        mobile_number: data.phoneno,
      };

      const response = await axios.put(api_route.UpdateJobSeekerProfile, profileData, {
        headers: {
          'x-auth-token': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      const { first_name, last_name } = response.data.user;
      localStorage.setItem('First Name', first_name);
      localStorage.setItem('Last Name', last_name);
      setSnackbar({
        open: true,
        message: response.data.message,
        severity: 'success',
      });
      jobSeekerProfile();
    } catch (error: any) {
      setSnackbar({
        open: true,
        message: error.data.message,
        severity: 'error',
      });
      console.error(
        'Error saving education:',
        error.response ? error.response.data : error.message
      );
    }
  };

  const handleDialogOpen = () => {
    setOpenDialog(true);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
  };

  const handleAccountDeletion = async () => {
    setOpenDialog(false);

    try {
      const response = await axios.delete(api_route.DeleteJobSeekerProfile, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        },
      });
      console.log(response.data.message);
      localStorage.clear();
      router.push('/');
      setSnackbar({
        open: true,
        message: response.data.message,
        severity: 'success',
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: error.response.data.message,
        severity: 'error',
      });
      console.error('API error:', error.response ? error.response.data : error.message);
    }
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const notificationSubmit = (data: any) => {
    console.log(data);
  };

  const profileSubmit = (data: any) => {
    console.log(data);
  };
  const handleEditClick = () => {
    setIsEditable(true);
  };

  const handleEditCancleClick = () => {
    setIsEditable(false);
  };

  const SendEmailVerification = async () => {
    const email = methods.getValues('email');
    const Data = {
      email: email,
    };

    try {
      const response = await axios.put(api_route.SendEmailVerificationRequest, Data, {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': `Bearer ${token}`,
        },
      });
      setIsEmailVerified(true);
      setIsEditable(false);
      jobSeekerProfile();
      setSnackbar({
        open: true,
        message: response.data.message,
        severity: 'success',
      });
    } catch (error) {
      console.error('API error:', error);
      setSnackbar({
        open: true,
        message: error.response.data.message,
        severity: 'error',
      });
    }
  };

  return loading ? (
    <LoadingScreen />
  ) : (
    <Stack direction="column">
      <Typography variant="h5" sx={{ paddingBottom: '15px' }}>
        Contact Information
      </Typography>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography sx={{ mb: '5px', ml: '2px' }}>Name</Typography>
              <Field.Text
                name="userName"
                label="Name"
                fullWidth
                sx={{
                  backgroundColor: 'white',
                  borderRadius: '4px',
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Typography sx={{ mb: '5px', ml: '2px', mr: '3px' }}>Phone</Typography>
                <Box>
                  <VerifiedIcon sx={{ color: "#4AC156", fontSize: "20px" }} />
                </Box>
              </Box>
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
                      style={{ width: 25, height: 25, marginRight: '14px', marginLeft: '10px' }}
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
                control={getControl}
                render={({ field }) => (
                  <PhoneInput
                    {...field}
                    disabled
                    value={`${getValues("country_code") || ""}${getValues("phoneno") || ""}`}
                    enableSearch={true}
                    inputStyle={{
                      width: "100%",
                      height: "56px",
                      borderRadius: "8px",
                      paddingLeft: "48px",
                      fontSize: "16px",
                      backgroundColor: "#E5E8EB",
                      border: 'none',
                    }}
                    buttonStyle={{
                      borderRadius: "8px 0 0 8px",
                      backgroundColor: "#E5E8EB",
                      border: 'none',
                    }}
                    containerStyle={{
                      width: "100%",
                      border: 'none',
                    }}
                    dropdownStyle={{
                      borderRadius: "8px",
                      backgroundColor: "#E5E8EB",
                      border: 'none',
                      zIndex: 1000,
                    }}
                    countryCodeEditable={false}
                  />
                )}
              /> */}
            </Grid>

            <Grid item>
              <Stack direction="row" sx={{ paddingBottom: '40px' }} gap={3}>
                <LoadingButton
                  type="submit"
                  variant="contained"
                  loading={isSubmitting}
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
      </FormProvider >

      <Typography variant="h5" sx={{ paddingBottom: '15px' }}>
        Verify Your Email ID
      </Typography>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Typography sx={{ mb: '5px', ml: '2px', mr: '3px' }}>Email </Typography>
                <Box>
                  {isEmailVerified && <VerifiedIcon sx={{ color: "#4AC156", fontSize: "20px" }} />}</Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Field.Text
                  name="email"
                  disabled={!isEditable}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      {/* <EmailOutlinedIcon
                        style={{ width: 25, height: 25, color: '#6c757d', marginRight: '14px' }}
                      /> */}
                      Email Address
                    </Box>
                  }
                />
                <EditIcon
                  color="primary"
                  onClick={handleEditClick}
                  style={{ cursor: 'pointer', marginLeft: '10px', marginRight: '10px' }}
                />
              </Box>
            </Grid>
            {isEditable && (
              <Grid item>
                <Stack direction="row" sx={{ paddingBottom: '40px' }} gap={1}>
                  <Button
                    variant="contained"
                    onClick={SendEmailVerification}
                    sx={{
                      backgroundColor: '#F15625',
                      color: 'white',

                    }}
                  >
                    Verify
                  </Button>

                  <Button
                    variant="outlined"
                    onClick={handleEditCancleClick}
                  >
                    Cancel
                  </Button>
                </Stack>
              </Grid>
            )}
          </Grid>
        </form>
      </FormProvider>

      {/* <Typography variant="h5" sx={{ paddingBlock: '25px' }}>
        Notification
      </Typography>
      <FormProvider {...notificationMethods}>
        <form onSubmit={handleSubmitNotification(notificationSubmit)}>
          <Box sx={{ pl: '8px' }}>
            <Grid container>
              {notificationOptions.map((option, index) => (
                <Grid item xs={6} key={index}>
                  <RHFCheckbox
                    name={option.name}
                    label={option.label}
                    slotProps={{
                      checkbox: {
                        sx: {
                          color: '#F15625',
                          '&.Mui-checked': {
                            color: '#F15625',
                          },
                          '&:hover': {
                            color: '#F15625',
                          },
                        },
                      },
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
          <Typography variant="h5" sx={{ paddingBlock: '35px' }}>
            Jobs Alerts
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <Typography sx={{ mb: '5px', ml: '2px' }}>Role</Typography>
              <Field.Text
                name="role"
                fullWidth
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <PersonOutlineOutlinedIcon sx={{ paddingRight: '5px' }} />
                    Your job roles
                  </Box>
                }
                sx={{
                  backgroundColor: 'white',
                  borderRadius: '4px',
                }}
              />
            </Grid>
            <Grid item xs={6}>
              <Typography sx={{ mb: '5px', ml: '2px' }}>Location</Typography>
              <Field.Text
                name="joblocation"
                fullWidth
                sx={{
                  backgroundColor: 'white',
                  borderRadius: '4px',
                }}
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <RoomOutlinedIcon sx={{ paddingRight: '5px' }} />
                    City, state, country name
                  </Box>
                }
              />
            </Grid>
            <Grid item>
              <Stack direction="row" sx={{ paddingBottom: '40px' }} gap={3}>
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
                >
                  Save Changes
                </LoadingButton>
              </Stack>
            </Grid>
          </Grid>
        </form>
      </FormProvider>

      <FormProvider {...privacyMethods}>
        <form onSubmit={handleSubmitProfile(profileSubmit)}>
          <Grid container spacing={3} sx={{ paddingBottom: '30px' }}>
            <Grid item xs={6}>
              <Typography variant="h5" sx={{ paddingBlock: '25px' }}>
                Profile Privacy
              </Typography>
              <Box sx={{ paddingBlock: '5px', paddingInline: '12px', borderRadius: '10px' }}>
                <Grid item xs={12} sx={{ display: 'flex', alignItems: 'center' }}>
                  <Controller
                    name="profiles"
                    control={control}
                    defaultValue={false}
                    render={({ field }) => (
                      <>
                        <RHFSwitch {...field} label={field.value ? 'Yes' : 'No'} />
                        <Divider orientation="vertical" variant="middle" flexItem />
                        <Box sx={{ paddingLeft: '20px', width: '100%' }}>
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              backgroundColor: 'rgb(246, 247, 248)',
                              paddingBlock: '15px',
                              borderRadius: '8px',
                              paddingInline: '15px',
                              fontSize: '14px',
                              color: '#919EAB',
                            }}
                          >
                            {field.value ? 'Your Profile is private now' : 'Your Profile is public'}
                          </Box>
                        </Box>
                      </>
                    )}
                  />
                </Grid>
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="h5" sx={{ paddingBlock: '25px' }}>
                Resume Privacy
              </Typography>
              <Box sx={{ paddingBlock: '5px', paddingInline: '12px', borderRadius: '10px' }}>
                <Grid item xs={12} sx={{ display: 'flex', alignItems: 'center' }}>
                  <Controller
                    name="resume"
                    control={control}
                    defaultValue={false}
                    render={({ field }) => (
                      <>
                        <RHFSwitch {...field} label={field.value ? 'Yes' : 'No'} />
                        <Divider orientation="vertical" variant="middle" flexItem />
                        <Box sx={{ paddingLeft: '20px', width: '100%' }}>
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              backgroundColor: 'rgb(246, 247, 248)',
                              paddingBlock: '15px',
                              borderRadius: '8px',
                              paddingInline: '15px',
                              fontSize: '14px',
                              color: '#919EAB',
                            }}
                          >
                            {field.value ? 'Your Resume is private now' : 'Your Resume is public'}
                          </Box>
                        </Box>
                      </>
                    )}
                  />
                </Grid>
              </Box>
            </Grid>
            <Grid item>
              <Stack direction="row" sx={{ paddingBottom: '40px' }} gap={3}>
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
                >
                  Save Changes
                </LoadingButton>
              </Stack>
            </Grid>
          </Grid>
        </form>
      </FormProvider> */}

      <Divider sx={{ paddingBlock: '20px' }} />
      <Typography variant="h5" sx={{ paddingBlock: '25px' }}>
        Delete Your Account
      </Typography>
      <Box sx={{ width: '40%', paddingBottom: '20px' }}>
        <Typography variant="body2" sx={{ color: '#767F8C' }}>
          Deleting your TressTalent account will permanently remove your access to all our services
          and updates. Proceed with caution!
        </Typography>
      </Box>
      <Button
        variant="contained"
        onClick={handleDialogOpen}
        sx={{
          backgroundColor: '#F15625',
          color: 'white',
          width: '150px',
          '&:hover': {
            background: 'rgba(241, 86, 37, 0.1)',
            color: '#F15625',
            '& svg circle, & svg path': {
              stroke: '#F15625',
            },
            '& .close-account-text': {
              color: '#F15625',
            },
          },
        }}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 22 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="10"
            cy="10"
            r="9"
            stroke="white"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M12.999 7.0011L6.99902 13.0011"
            stroke="white"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M7.00098 7.0011L13.001 13.0011"
            stroke="white"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>

        <Typography
          variant="body2"
          className="close-account-text"
          sx={{ color: 'white', paddingLeft: '10px', fontWeight: 'bold' }}
        >
          Close Account
        </Typography>
      </Button>

      <Dialog
        open={openDialog}
        onClose={handleDialogClose}
        aria-labelledby="delete-account-dialog-title"
        aria-describedby="delete-account-dialog-description"
      >
        <DialogTitle
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          Delete Your Account
          <img
            src="/assets/images/jobseekersettings/close.svg"
            alt="closeicon"
            style={{ cursor: 'pointer', width: '10px', height: '10px' }}
            onClick={handleDialogClose}
          />
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-account-dialog-description">
            Are you sure you want to delete your account? This action is irreversible.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose} color="primary">
            Cancel
          </Button>
          <Button onClick={handleAccountDeletion} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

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
    </Stack >
  );
}
