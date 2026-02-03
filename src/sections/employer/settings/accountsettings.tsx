import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import Grid from '@mui/material/Grid';
import { Typography, InputAdornment, IconButton, Button, Divider, Box, DialogTitle, Dialog, DialogContent, DialogContentText, DialogActions, Alert, MenuItem } from '@mui/material';
import Snackbar from '@mui/material/Snackbar';
import { LoadingButton } from '@mui/lab';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import { useBoolean } from 'src/hooks/use-boolean';
import { Iconify } from 'src/components/iconify';
import axios from 'axios';
import { Field, RHFSelect } from 'src/components/hook-form';
import { useEffect, useState } from 'react';
import { api_route } from 'src/api/api';
import { LoadingScreen, SplashScreen } from 'src/components/loading-screen';
import { useRouter } from "src/routes/hooks/use-router";
import PhoneInput from "react-phone-input-2";

export default function AccountSettings({ data, onSave }: any) {
    const token = localStorage.getItem('Token');
    const UUID = localStorage.getItem("UUID");
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success' as 'success' | 'error' | 'info' | 'warning',
    });
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [loader, setLoader] = useState(false)
    const currentpasswordVisibility = useBoolean();
    const newPasswordVisibility = useBoolean();
    const confirmPasswordVisibility = useBoolean();

    const contactValidationSchema = Yup.object().shape({
        contactPersonName: Yup.string().required('Contact Person Name is required'),
        designation: Yup.string().required('Designation is required'),
        phoneno: Yup.string()
            // .matches(/^\d{10}$/, 'Mobile number must be exactly 10 digits')
            .required('Phone number is required'),
        email: Yup.string().email('Invalid email address').required('Email is required'),
        country_code: Yup.string().required('Country code is required'),
    });

    const passwordValidationSchema = Yup.object().shape({
        currentpassword: Yup
            .string()
            .min(8, 'Password must be at least 8 characters')
            .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
            .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
            .matches(/[0-9]/, 'Password must contain at least one number')
            .matches(/[@$!%*?&#]/, 'Password must contain at least one special character')
            .required('Old Password is required'),
        newPassword: Yup
            .string()
            .min(8, 'Password must be at least 8 characters')
            .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
            .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
            .matches(/[0-9]/, 'Password must contain at least one number')
            .matches(/[@$!%*?&#]/, 'Password must contain at least one special character')
            .required('New Password is required'),
        confirmNewPassword: Yup
            .string()
            .min(8, 'Password must be at least 8 characters')
            .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
            .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
            .matches(/[0-9]/, 'Password must contain at least one number')
            .matches(/[@$!%*?&#]/, 'Password must contain at least one special character')
            .required('Confirm Password is required'),
    });

    const contactForm = useForm({
        resolver: yupResolver(contactValidationSchema),
        defaultValues: {
            contactPersonName: data.contactPersonName || '',
            designation: data.designation || '',
            phoneno: data.phoneno || '',
            country_code: data.country_code || '',
            email: data.email || '',
        },
    });

    const passwordForm = useForm({
        resolver: yupResolver(passwordValidationSchema),
        defaultValues: {
            currentpassword: '',
            newPassword: '',
            confirmNewPassword: '',
        },
    });

    const {
        handleSubmit: handleSubmitPassword,
        formState: { isSubmitting: isSubmittingPassword },
        reset: passwordReset,
    } = passwordForm;

    const {
        handleSubmit: handleSubmitContact,
        control,
        setValue,
        getValues,
        formState: { errors, isSubmitting: isSubmittingContact },
    } = contactForm;

    const handleContactSubmit = async (formData: any) => {
        setLoader(true)
        const { email, phoneno, contactPersonName, designation } = formData;
        onSave(formData);
        const data = {
            'full_name': contactPersonName,
            'designation': designation,
            'mobile_number': phoneno,
            // 'new_password': location,
            'email': email,
        }
        try {
            const response = await axios.post(api_route.UpdateClient, data, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                },
            });
            console.log(response.data.message);
            setSnackbar({
                open: true,
                message: response.data.message,
                severity: 'success',
            });

            setLoader(false)

        } catch (error) {
            setSnackbar({
                open: true,
                message: error.response.data.message,
                severity: 'error',
            });
            console.error(
                'API error:',
                error.response ? error.response.data : error.message
            );
            setLoader(false)
        }
    };

    const handlePasswordSubmit = async (formData: any) => {
        const { currentpassword, newPassword, confirmNewPassword } = formData;
        onSave(formData);
        const data = {
            'current_password': currentpassword,
            'new_password': newPassword,
        }
        try {
            const response = await axios.post(api_route.UpdateClientPassword, data, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                },
            });
            console.log(response.data.message);
            setSnackbar({
                open: true,
                message: response.data.message,
                severity: 'success',
            });
            handleDialogClosePassword()
            passwordReset()

        } catch (error) {
            setSnackbar({
                open: true,
                message: error.response.data.message,
                severity: 'error',
            });
            console.error(
                'API error:',
                error.response ? error.response.data : error.message
            );
        }
    };

    const [openDialog, setOpenDialog] = useState(false);
    const [openDialogPassword, setOpenDialogPassword] = useState(false);

    const handleDialogOpen = () => {
        setOpenDialog(true);
    };

    const handleDialogOpenPaswword = () => {
        setOpenDialogPassword(true);
    };


    const handleDialogClose = () => {
        setOpenDialog(false);
    };

    const handleDialogClosePassword = () => {
        setOpenDialogPassword(false);
    };


    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const handleAccountDeletion = async () => {
        setOpenDialog(false);
        const data = {
            'userUuid': UUID
        }
        try {
            const response = await axios.post(api_route.DeleteEmployerProfile, data, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                },
            });
            console.log(response.data.message);
            localStorage.clear();
            router.push('/')
            setSnackbar({
                open: true,
                message: response.data.message,
                severity: 'success',
            });

        } catch (error) {
            setSnackbar({
                open: true,
                message: 'error.message',
                severity: 'error',
            });
            console.error(
                'API error:',
                error.response
            );
        }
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
                        <Typography variant="h5" sx={{ paddingBottom: '15px' }}>Contact Information</Typography>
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
                                        {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Phone</Typography>
                                        <Controller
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
                                                            style={{ width: 25, height: 25, color: '#6c757d', marginRight: '14px', }}
                                                        />
                                                        Email Address
                                                    </Box>
                                                }
                                            />
                                        </Box>
                                    </Grid>
                                    <Grid item>
                                        <Stack direction="row" sx={{ paddingBottom: '40px' }} gap={3}>
                                            <LoadingButton type="submit" variant="contained"
                                                loading={isSubmittingContact || loader}
                                                sx={{
                                                    backgroundColor: '#F15625', color: 'white', width: '150px',
                                                    '&:hover': {
                                                        background: 'rgba(241, 86, 37, 0.1)',
                                                        color: '#F15625',
                                                    }
                                                }}>
                                                Save Changes
                                            </LoadingButton>
                                        </Stack>
                                    </Grid>
                                </Grid>
                            </form>
                        </FormProvider>

                        <Divider />

                        <Typography variant="h5" sx={{ paddingBlock: '25px' }}>Change Password</Typography>
                        <FormProvider {...passwordForm}>
                            <form onSubmit={handleSubmitPassword(handlePasswordSubmit)}>
                                <Grid container spacing={3}>
                                    <Grid item xs={4}>
                                        <Typography sx={{ mb: '10px', ml: '2px' }}>Current Password</Typography>
                                        <Field.Text
                                            name="currentpassword"
                                            label="Password"
                                            type={currentpasswordVisibility.value ? 'text' : 'password'}
                                            InputProps={{
                                                endAdornment: (
                                                    <InputAdornment position="end">
                                                        <IconButton
                                                            onClick={currentpasswordVisibility.onToggle}
                                                            edge="end"
                                                            aria-label="Toggle password visibility"
                                                        >
                                                            <Iconify
                                                                icon={currentpasswordVisibility.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'}
                                                            />
                                                        </IconButton>
                                                    </InputAdornment>
                                                ),
                                            }} />
                                    </Grid>
                                    <Grid item xs={4}>
                                        <Typography sx={{ mb: '10px', ml: '2px' }}>New Password</Typography>
                                        <Field.Text
                                            name="newPassword"
                                            label="Password"
                                            type={newPasswordVisibility.value ? 'text' : 'password'}
                                            InputProps={{
                                                endAdornment: (
                                                    <InputAdornment position="end">
                                                        <IconButton
                                                            onClick={newPasswordVisibility.onToggle}
                                                            edge="end"
                                                            aria-label="Toggle password visibility"
                                                        >
                                                            <Iconify
                                                                icon={newPasswordVisibility.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'}
                                                            />
                                                        </IconButton>
                                                    </InputAdornment>
                                                ),
                                            }} />
                                    </Grid>
                                    <Grid item xs={4}>
                                        <Typography sx={{ mb: '10px', ml: '2px' }}>Confirm Password</Typography>
                                        <Field.Text
                                            name="confirmNewPassword"
                                            label="Password"
                                            type={confirmPasswordVisibility.value ? 'text' : 'password'}
                                            InputProps={{
                                                endAdornment: (
                                                    <InputAdornment position="end">
                                                        <IconButton onClick={confirmPasswordVisibility.onToggle}>
                                                            <Iconify icon={confirmPasswordVisibility.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                                                        </IconButton>
                                                    </InputAdornment>
                                                ),
                                            }}
                                        />
                                    </Grid>
                                    <Grid item>
                                        <Stack direction="row" sx={{ paddingBlock: '20px' }} gap={3}>
                                            <Button variant="contained"
                                                onClick={handleDialogOpenPaswword}
                                                sx={{
                                                    backgroundColor: '#F15625', color: 'white', width: '150px',
                                                    '&:hover': {
                                                        background: 'rgba(241, 86, 37, 0.1)',
                                                        color: '#F15625',
                                                    }
                                                }}>
                                                Change Password
                                            </Button>
                                        </Stack>
                                    </Grid>
                                </Grid>
                                <Dialog
                                    open={openDialogPassword}
                                    onClose={handleDialogClosePassword}
                                    aria-labelledby="delete-account-dialog-title"
                                    aria-describedby="delete-account-dialog-description"
                                >
                                    <DialogTitle
                                        sx={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                        }}>Change your password
                                        <img
                                            src="/assets/images/jobseekersettings/close.svg"
                                            alt="closeicon"
                                            style={{ cursor: 'pointer', width: '10px', height: '10px' }}
                                            onClick={handleDialogClosePassword}
                                        /></DialogTitle>
                                    <DialogContent>
                                        <DialogContentText id="delete-account-dialog-description">
                                            Are you sure you want to Change your password.
                                        </DialogContentText>
                                    </DialogContent>
                                    <DialogActions>
                                        <Button onClick={handleDialogClosePassword} color="primary">
                                            No
                                        </Button>
                                        <LoadingButton onClick={handleSubmitPassword(handlePasswordSubmit)} loading={isSubmittingPassword} color="error" variant="contained">
                                            Yes
                                        </LoadingButton>
                                    </DialogActions>
                                </Dialog>
                            </form>
                        </FormProvider>
                        <Divider />
                        <Typography variant="h5" sx={{ paddingBlock: '25px' }}>
                            Delete Your Account
                        </Typography>
                        <Box
                            sx={{ width: '45%', paddingBottom: '20px' }}>
                            <Typography variant="body2" sx={{ color: '#767F8C' }}>Deleting your TressTalent account will permanently remove your access to all our services and updates. Proceed with caution!</Typography>
                        </Box>
                        <Button variant="contained" onClick={handleDialogOpen} sx={{
                            backgroundColor: '#F15625', color: 'white', width: '150px',
                            '&:hover': {
                                background: 'rgba(241, 86, 37, 0.1)',
                                color: '#F15625',
                                '& svg circle, & svg path': {
                                    stroke: '#F15625',
                                },
                                '& .close-account-text': {
                                    color: '#F15625',
                                },
                            }
                        }}>
                            <svg width="15" height="15" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="10" cy="10" r="9" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M12.999 7.0011L6.99902 13.0011" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M7.00098 7.0011L13.001 13.0011" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>

                            <Typography variant="body2" className="close-account-text"
                                sx={{ color: 'white', paddingLeft: '10px', fontWeight: 'bold' }}>
                                Close Account</Typography>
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
                                }}>Delete Your Account
                                <img
                                    src="/assets/images/jobseekersettings/close.svg"
                                    alt="closeicon"
                                    style={{ cursor: 'pointer', width: '10px', height: '10px' }}
                                    onClick={handleDialogClose}
                                /></DialogTitle>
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
                    </Stack>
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
                </>
            )}
        </>
    );
}
