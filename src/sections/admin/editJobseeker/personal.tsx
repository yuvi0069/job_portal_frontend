"use client";
import React, { useEffect, useState } from 'react';
import { Avatar, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, Typography } from '@mui/material';
import { Box } from '@mui/system';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { RHFSelect, RHFTextField } from 'src/components/hook-form';
import { IoCloudUploadOutline } from 'react-icons/io5';
import axios from 'axios';
import { api_route } from 'src/api/api';
import Select from 'react-select';
import { State, City } from "country-state-city";
import { _jobTitles } from 'src/_mock';
import { MenuItem } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import PhoneInput from 'react-phone-input-2';
import { InputAdornment } from '@mui/material';


type Props = {
    profile: any;
    id: any;
    fetchExperiences: () => Promise<void>;
};

const Personal = (
    { profile, fetchExperiences, id }: Props
) => {
    const [openProfileDialog, setOpenProfileDialog] = useState(false); // Dialog state
    const [avatarImage, setAvatarImage] = useState(
        profile?.userDetails?.gender === 'Male'
            ? '/assets/images/avatar/avatar-18.webp'
            : '/assets/images/avatar/avatar-5.webp');
    const [uploadedImage, setUploadedImage] = useState<string | null>(null); // Stores uploaded image preview
    const [profileData, setProfileData] = useState<any>('');

    const handleOpenDialog = () => setOpenProfileDialog(true); // Open dialog

    const handleCloseDialog = () => {
        profileMethods.reset();
        setUploadedImage(null);
        setOpenProfileDialog(false);
    };
    const profileSchema = Yup.object().shape({
        fullName: Yup.string().nullable(),
        // lastName: Yup.string().nullable(),
        email: Yup.string().nullable(),
        mobileNo: Yup.string().nullable(),
        country_code: Yup.string().nullable(),
        role: Yup.string().nullable(),
        gender: Yup.string().nullable(),
        state: Yup.string().nullable(),
        city: Yup.string().nullable(),
        profile_pic: Yup.mixed().required('Company Logo is required'),
    });

    const profileMethods = useForm({
        resolver: yupResolver(profileSchema),
        defaultValues: {
            fullName: profile?.fullName || '',
            // lastName: profile?.last_name || '',
            email: profile?.email || '',
            mobileNo: profile?.mobile_number || '',
            country_code: profile?.country_code || '+91',
            role: profile?.userDetails?.user_role || '',
            gender: profile?.userDetails?.gender || '',
            state: profile?.userDetails?.state || '',
            city: profile?.userDetails?.city || '',
            profile_pic: profile?.userDetails?.profile_pic || '',
        },
    });
    const token = localStorage.getItem('Admin Token');

    const { handleSubmit, control, setValue, getValues, reset, formState: { isSubmitting } } = profileMethods;

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const fileUrl = URL.createObjectURL(file);
            setUploadedImage(fileUrl);
            setValue('profile_pic', file, { shouldValidate: true });
        }
    };


    const handleSaveChanges = async (data: any) => {
        console.log(data)
        try {
            const token = localStorage.getItem('Admin Token');
            const formData = new FormData();
            formData.append('fullName', data.fullName);
            // formData.append('last_name', data.lastName);
            formData.append('mobile_number', data.mobileNo);
            formData.append('email', data.email);
            formData.append('user_role', data.role);
            formData.append('gender', data.gender);
            formData.append('state', data.state);
            formData.append('city', data.city);
            formData.append('profile_pic', data.profile_pic);
            const response = await axios.post(api_route.updateUserProfileByAdmin, formData, {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                    'user_uuid': id
                },
            });
            console.log(formData)
            console.log('Success:', response.data.message, data);

            const updatedProfile = {
                ...data,
                avatarImage: uploadedImage || avatarImage,
            };

            setProfileData(updatedProfile);
            fetchExperiences();
            handleCloseDialog();
        } catch (error) {
            console.error('API Error:', error.response ? error.response.data : error.message);
        }
    };

    const [selectedState, setSelectedState] = useState(null);
    const [cityOptions, setCityOptions] = useState<{ value: string; label: string }[]>([]);

    const stateOptions: { value: string; label: string }[] = State.getStatesOfCountry("IN").map((state) => ({
        value: state.isoCode,
        label: state.name,
    }));

    const handleStateChange = (selectedOption: any) => {
        setSelectedState(selectedOption);

        const cities = City.getCitiesOfState("IN", selectedOption?.value || "").map((city) => ({
            value: city.name,
            label: city.name,
        }));
        setCityOptions(cities);
    };

    const gender = [
        { label: 'Male', value: 'Male' },
        { label: 'Female', value: 'Female' },
        { label: 'Other', value: 'Other' },
    ];

    return (
        <>
            <Typography variant="h4" component="h1" align="left" gutterBottom>
                Edit Jobseeker Profile
                <Button
                    variant="contained"
                    size="small"
                    sx={{
                        float: 'right',
                        textTransform: 'none',
                        backgroundColor: '#F156251A',
                        color: '#F15625',
                        mt: 10,
                        '&:hover': { backgroundColor: '#d04d20', color: '#FFFFFF' },
                    }}
                    onClick={handleOpenDialog} // Open dialog on click
                >
                    Edit
                </Button>
            </Typography>

            <Box display="flex" gap={2} mb={3} sx={{ mt: 5 }}>
                <Avatar src={profile?.userDetails?.profile_pic || avatarImage} alt="Applicant" sx={{ width: 50, height: 50, mt: 1 }} />
                <Box>
                    <Typography variant="h5">{profile?.fullName}</Typography>
                    <Typography variant="subtitle2" color="text.secondary">
                        {profile?.userDetails?.user_role ? profile?.userDetails?.user_role : 'Job Role'}
                    </Typography>
                </Box>
            </Box>

            <Grid container spacing={2} mb={6}>
                <Grid item xs={6}>
                    <Typography>Email Address</Typography>
                    <Typography variant="subtitle1" sx={{ mt: 1 }}>
                        {profile?.email ? profile?.email : 'abc@example.com'}
                    </Typography>
                </Grid>
                <Grid item xs={6}>
                    <Typography>Gender</Typography>
                    <Typography variant="subtitle1" sx={{ mt: 1 }}>
                        {profile?.userDetails?.gender ? profile?.userDetails?.gender : 'Gender'}
                    </Typography>
                </Grid>
                <Grid item xs={6}>
                    <Typography>Phone Number</Typography>
                    <Typography variant="subtitle1" sx={{ mt: 1 }}>
                        {profile?.mobile_number ? "+91" + " "+profile?.mobile_number : '+91 98700 XXXXX'}
                    </Typography>
                </Grid>
                <Grid item xs={6}>
                    <Typography>Location</Typography>
                    <Typography variant="subtitle1" sx={{ mt: 1 }}>
                        {profile?.userDetails?.city && profile?.userDetails?.state
                            ? `${profile?.userDetails?.city}, ${profile?.userDetails?.state}`
                            : localStorage.getItem('City') && localStorage.getItem('State')
                                ? `${localStorage.getItem('City')}, ${localStorage.getItem('State')}`
                                : "City, State"
                        }
                    </Typography>
                </Grid>
            </Grid>

            {/* Dialog for Editing */}
            <Dialog open={openProfileDialog} onClose={handleCloseDialog}>
                <DialogTitle>
                    Edit Profile
                    <img
                        src="/assets/images/jobseekersettings/close.svg"
                        alt="closeicon"
                        style={{
                            cursor: 'pointer',
                            width: '10px',
                            height: '10px',
                            position: 'absolute',
                            top: '20px',
                            right: '20px',
                        }}
                        onClick={handleCloseDialog}
                    />
                </DialogTitle>
                <DialogContent>
                    <FormProvider {...profileMethods}>
                        <form onSubmit={handleSubmit(handleSaveChanges)}>
                            <RHFTextField control={control} name="fullName" label="Full Name" sx={{ mb: 2 }} />
                            {/* <RHFTextField control={control} name="lastName" label="Last Name" sx={{ mb: 2 }} /> */}
                            <RHFTextField control={control} name="email" label="Email" sx={{ mb: 2 }} />
                            {/* <RHFTextField control={control} name="mobileNo" label="Mobile Number" sx={{ mb: 2 }} disabled /> */}
                             <RHFTextField 
                                          name="mobileNo"
                                          label={<span>Mobile Number</span>}
                                          control={control}
                                          InputProps={{
                                            startAdornment: <InputAdornment position="start">+91</InputAdornment>,
                                          }}
                                          disabled
                                          sx={{ mb: 2 }}
                                        />
                            {/* <Controller
                                name="mobileNo"
                                control={control}
                                render={({ field }) => (
                                    <PhoneInput
                                        {...field}
                                        disabled
                                        value={`${getValues("country_code") || ""}${getValues("mobileNo") || ""}`}
                                        enableSearch={true}
                                        inputStyle={{
                                            width: "100%",
                                            height: "56px",
                                            borderRadius: "8px",
                                            paddingLeft: "48px",
                                            border:'none',
                                            fontSize: "16px",
                                            backgroundColor: "#F6F7F8",
                                        }}
                                        buttonStyle={{
                                            borderRadius: "8px 0 0 8px",
                                            backgroundColor: "#F6F7F8",
                                            border:'none',
                                        }}
                                        containerStyle={{
                                            border:'none',
                                            width: "100%",
                                        }}
                                        dropdownStyle={{
                                            borderRadius: "8px",
                                            backgroundColor: "#F6F7F8",
                                            border:'none',
                                            zIndex: 1000,
                                        }}
                                        countryCodeEditable={false}
                                    />
                                )}
                            /> */}
                            <RHFSelect
                                control={control}
                                name="role"
                                label="Job Role"
                                sx={{ mb: 2 }}
                            >
                                {_jobTitles.map((title) => (
                                    <MenuItem key={title} value={title}>
                                        {title}
                                    </MenuItem>
                                ))}
                            </RHFSelect>
                            <RHFSelect control={control} name="gender" label="Gender" sx={{ mb: 2 }}>
                                {gender.map((option) => (
                                    <MenuItem key={option.value} value={option.value}>
                                        {option.label}
                                    </MenuItem>
                                ))}
                            </RHFSelect>

                            <Box mb={2}>
                                <Controller
                                    name="state"
                                    control={control}
                                    render={({ field }) => (
                                        <Select
                                            styles={{
                                                control: (base: any) => ({
                                                    ...base,
                                                    borderRadius: "8px",
                                                    paddingBlock: '9.5px',
                                                    zIndex: 10,
                                                    border: 'none',
                                                    backgroundColor: 'rgb(246, 247, 248)',
                                                    "&:hover": {
                                                        backgroundColor: "#EDEFF1",
                                                    },
                                                }),
                                                menu: (base: any) => ({
                                                    ...base,
                                                    zIndex: 20,
                                                }),
                                                placeholder: (base: any) => ({
                                                    ...base,
                                                    color: "#919EAB",
                                                    fontSize: '14px',
                                                }),
                                                dropdownIndicator: (base: any) => ({
                                                    ...base,
                                                    color: "#637381",
                                                    transform: "scale(1,0.9)",
                                                }),
                                            }}
                                            options={stateOptions}
                                            placeholder="Select State"
                                            isClearable
                                            onChange={(option: { value: string; label: string } | null) => {
                                                field.onChange(option ? option.label : null);
                                                handleStateChange(option);
                                            }}
                                            value={stateOptions.find((option) => option.label === field.value) || null}
                                        />
                                    )}
                                />
                            </Box>
                            <Box mb={2}>

                            <RHFTextField control={control} name="city" label="City" sx={{ mb: 2 }} />

                                {/* <Controller
                                    name="city"
                                    control={control}
                                    render={({ field }) => (
                                        <Select
                                            styles={{
                                                control: (base: any) => ({
                                                    ...base,
                                                    borderRadius: "8px",
                                                    paddingBlock: '9.5px',
                                                    zIndex: 10,
                                                    border: 'none',
                                                    backgroundColor: 'rgb(246, 247, 248)',
                                                    "&:hover": {
                                                        backgroundColor: "#EDEFF1",
                                                    },
                                                }),
                                                menu: (base: any) => ({
                                                    ...base,
                                                    zIndex: 20,
                                                }),
                                                placeholder: (base: any) => ({
                                                    ...base,
                                                    color: "#919EAB",
                                                    fontSize: '14px',
                                                }),
                                                dropdownIndicator: (base: any) => ({
                                                    ...base,
                                                    color: "#637381",
                                                    transform: "scale(1,0.9)",
                                                }),
                                            }}
                                            options={cityOptions}
                                            placeholder="Select City"
                                            isDisabled={!selectedState}
                                            isClearable
                                            onChange={(option: { value: string; label: string } | null) => {
                                                field.onChange(option ? option.value : null);
                                            }}
                                            value={cityOptions.find((option) => option.value === field.value) || null}
                                        />
                                    )}
                                /> */}
                            </Box>
                            <Box
                                sx={{
                                    width: '100%',
                                    paddingBlock: '10px',
                                    paddingInline: '5px',
                                    borderRadius: '5px'
                                }}
                            >
                                <Typography
                                    variant="body2"
                                    sx={{
                                        paddingBottom: '5px',
                                        paddingLeft: '8px',
                                        color: '#637381',
                                        fontWeight: '500',
                                        fontSize: '13px'
                                    }}
                                >
                                    Profile Photo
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
                                        borderRadius: '10px',
                                        overflow: 'hidden',
                                    }}
                                >
                                    {uploadedImage ? (
                                        <img
                                            src={uploadedImage}
                                            alt="Uploaded Logo"
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                            }}
                                        />
                                    ) : (
                                        <>
                                            <IoCloudUploadOutline
                                                style={{
                                                    width: '50px',
                                                    height: '50px',
                                                    strokeWidth: 0,
                                                    color: 'rgb(173, 178, 186)'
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
                                    )}
                                    <input
                                        name="profile_pic"
                                        id="logoUpload"
                                        type="file"
                                        accept="image/*"
                                        style={{ display: 'none' }}
                                        onChange={handleFileUpload}

                                    />
                                </Box>
                            </Box>

                            <DialogActions sx={{
                                padding: '16px',
                                background: 'white',
                                justifyContent: 'space-between',
                            }}>
                                <LoadingButton variant="contained" onClick={handleCloseDialog}
                                    sx={{
                                        textTransform: 'none',
                                        backgroundColor: '#F156251A',
                                        color: '#F15625',
                                        "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                                    }}>
                                    Cancel
                                </LoadingButton>
                                <LoadingButton type="submit" variant="contained" color="primary" loading={isSubmitting}>
                                    Save Changes
                                </LoadingButton>
                            </DialogActions>
                        </form>
                    </FormProvider>
                </DialogContent>
            </Dialog >
        </>
    );
}

export default Personal
