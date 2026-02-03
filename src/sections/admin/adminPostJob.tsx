import React, { useEffect, useState } from 'react';
import {
    Box, Typography, Grid, MenuItem, Button, Alert, Autocomplete, Checkbox, Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from '@mui/material';
import { _jobTitles, _tags } from 'src/_mock';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { RHFTextField } from 'src/components/hook-form/rhf-text-field';
import { RHFDatePicker } from 'src/components/hook-form';
import { _countryNames } from 'src/_mock';
import { State, City } from "country-state-city";
import Select from 'react-select';
import type { Breakpoint } from '@mui/material/styles';
import { Dashboardfooter } from 'src/sections/jobseeker/dashboardnavbar/dashboardfooter';
import LoadingButton from '@mui/lab/LoadingButton';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { useRouter } from "src/routes/hooks/use-router";
import { Snackbar } from '@mui/material';
import dayjs, { Dayjs } from "dayjs";
import { LoadingScreen } from 'src/components/loading-screen';
import { TextField } from '@mui/material';
import { Chip } from '@mui/material';

type Skill = {
    id: number;
    title: string;
};

type FormData = {
    job_title: string;
    // tag: string;
    categories: string[];
    benefits: string[];
    skills: string[];
    job_role: string;
    min_salary: string;
    max_salary: string;
    education: string;
    experience: string;
    job_type: string;
    vacancies: number;
    expirationDate: string;
    job_level: string;
    gender: string;
    age: string;
    language: string[];
    state: string;
    city: string;
    job_description: string;
};

const schema = Yup.object().shape({

    job_title: Yup.string().required('Job title is required'),
    // tag: Yup.string().nullable()
    //     .test(
    //         'min-if-filled',
    //         'Tag must be at least 2 characters',
    //         value => !value || value.length >= 2
    //     ),
    job_role: Yup.string().required('Job role is required'),
    categories: Yup.array()
        .of(Yup.string())
        .min(1, 'At least one category is required')
        .required('Categories is required'),

    min_salary: Yup.string().nullable().test('min-salary-check', 'Minimum salary should be at least 3000', (value) => {
        if (!value) return true;
        const num = Number(value);
        return !isNaN(num) && num >= 3000;
    }).test('min-salary-max', 'Minimum salary cannot be more than 500000', (value) => {
        if (!value) return true;
        const num = Number(value);
        return !isNaN(num) && num <= 500000;
    }),
    max_salary: Yup.string().nullable()
        .test('max-salary-check', 'Maximum salary should be at least 3000', (value) => {
            if (!value) return true;
            const num = Number(value);
            return !isNaN(num) && num >= 3000;
        })
        .test('max-salary-max', 'Maximum salary cannot be more than 500000', (value) => {
            if (!value) return true;
            const num = Number(value);
            return !isNaN(num) && num <= 500000;
        })
    ,
    gender: Yup.string().required('Gender is required'),
    age: Yup.string().required('Age is required'),
    language: Yup.array()
        .of(Yup.string())
        .min(1, 'At least one Language is required')
        .required('Language is required'),
    skills: Yup.array()
        .of(Yup.string())
        .min(1, 'At least one skill is required')
        .required('Skills are required'),
    benefits: Yup.array()
        .of(Yup.string())
        .min(1, 'At least one benefit must be selected')
        .required('Benefits are required'),
    education: Yup.string().required('Education is required'),
    experience: Yup.string().required('Experience is required'),
    job_type: Yup.string().required('Job type is required'),
    vacancies: Yup.number().required('vacancies are required').min(1, 'At least 1 vacancy is required'),
    job_level: Yup.string().required('Job level is required'),
    state: Yup.string().required('State is required'),
    city: Yup.string().required('City is required'),
    job_description: Yup.string().required('Job Description is required'),
    expirationDate: Yup.string().required('Expiration Date is required'),

});

type ViewProps = {
    id: any;
};



const AdminPostAJob = ({ id }: ViewProps) => {


    const methods = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            job_title: '',
            // tag: '',
            job_role: '',
            categories: [],
            min_salary: '',
            max_salary: '',
            education: '',
            experience: '',
            job_type: '',
            vacancies: 1,
            job_level: '',
            gender: '',
            age: '',
            language: [],
            benefits: [],
            skills: [],
            state: '',
            city: '',
            job_description: '',
            expirationDate: '',
        },
    });

    const { control, handleSubmit, reset, watch, setValue, formState: { errors, isSubmitting } } = methods;
    const router = useRouter();
    const token = localStorage.getItem('Admin Token');
    const [profile, setProfile] = useState<any>()
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [Skills, setSkills] = useState<any[]>([]);
    const [selectedSkills, setSelectedSkills] = useState<Skill[]>([]);
    const [tempSkills, setTempSkills] = useState<Skill[]>([]);
    const benifits = ['Incentives', 'Accommodation', 'Food', 'Transportation'];
    const selectedBenefits = watch('benefits', []);
    const toggle = (item: string) => {
        const newBenefits = selectedBenefits.includes(item)
            ? selectedBenefits.filter((name) => name !== item)
            : [...selectedBenefits, item];

        setValue('benefits', newBenefits);

        console.log('newBenefits', newBenefits)
    };

    const handleToggleSkill = (skill: { id: number; title: string }) => {
        setTempSkills((prev) => {
            const exists = prev.find((s) => s.id === skill.id);
            if (exists) {
                return prev.filter((s) => s.id !== skill.id);
            } else {
                return [...prev, skill];
            }
        });
    };

    const handleSave = () => {
        setSelectedSkills(tempSkills);
        setOpen(false);
        setValue('skills', tempSkills.map((s) => s.title));
        console.log('tempSkills', tempSkills);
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

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success' as 'success' | 'error' | 'info' | 'warning',
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };


    const onSubmit = async (data: any) => {
        console.log("Submitted Data:", data);

        try {
            const jsonData = {
                job_title: data.job_title.trim(),
                // tag: data.tag.trim(),
                job_role: data.job_role.trim(),
                categories: data.categories,
                min_salary: Number(data.min_salary),
                max_salary: Number(data.max_salary),
                education: data.education.trim(),
                experience: data.experience.trim(),
                job_type: data.job_type.trim(),
                vacancies: data.vacancies,
                gender: data.gender.trim(),
                age_group: data.age.trim(),
                skills: data.skills,
                expirationDate: data.expirationDate.trim(),
                job_level: data.job_level.trim(),
                state: data.state.trim(),
                city: data.city.trim(),
                job_description: data.job_description.trim(),
                languages: data.language,
                benefits: data.benefits,
            };

            const response = await axios.post(api_route.AdminPostJob, JSON.stringify(jsonData), {
                headers: {
                    'x-auth-token': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                    'user_uuid': id
                },
            });

            setSnackbar({
                open: true,
                message: 'Job post created successfully!',
                severity: 'success',
            });
            reset();

            router.push('/admin/employer');


        } catch (error) {
            console.error('API error:', error.response ? error.response.data : error.message);
            setSnackbar({
                open: true,
                message: error.response?.data?.message || 'Job post failed. Please try again.',
                severity: 'error',
            });

        }
    };

    useEffect(() => {

        GetCompanyProfile(id);
    }, [id]);

    const GetCompanyProfile = async (id: any) => {
        setLoading(true);
        try {
            const response = await axios.post(api_route.getGlobalCompanyProfile, { user_uuid: id }, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            setProfile(response.data.company_profile)
            setLoading(false);
        } catch (error) {
            console.error(
                'API error:',
                error.response ? error.response.data : error.message
            );
        }
    };

    useEffect(() => {
        GetSkill();
    }, []);

    const GetSkill = async () => {
        setLoading(true);
        try {
            const response = await axios.get(api_route.GetSkill, {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': `Bearer ${token}`,
                },
            });
            console.log(response.data)
            setSkills(response.data.data)
        } catch (error) {
            console.error(
                'API error:',
                error.response ? error.response.data : error.message
            );
        }
    };


    const layoutQuery: Breakpoint = 'md';

    return (
        <>
            {loading ? (
                <LoadingScreen />
            ) : (
                <>
                    <FormProvider {...methods}>
                        <Box sx={{
                            borderRadius: '5px',
                            padding: '30px',
                            bgcolor: 'white'
                        }}>
                            <Typography variant="h4" sx={{ mb: 4 }}>
                                Post a Job for <span style={{ color: '#f15625' }}>{profile?.company_name}</span>
                            </Typography>

                            {/* Job Title */}
                            <Box sx={{ mb: 4 }}>
                                <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'regular' }}>
                                    <span>
                                        Job Title {' '}
                                        <Typography component="span" style={{ color: '#F15625' }}>
                                            *
                                        </Typography>
                                    </span>
                                </Typography>
                                <Controller
                                    name="job_title"
                                    control={control}
                                    render={({ field, fieldState: { error } }) => (
                                        <Autocomplete
                                            {...field}
                                            id="free-solo-demo"
                                            freeSolo
                                            options={_jobTitles}
                                            value={field.value || ''}
                                            onChange={(_, newValue) => field.onChange(newValue)}
                                            onInputChange={(_, newInputValue) => field.onChange(newInputValue)}
                                            renderInput={(params) =>
                                                <TextField
                                                    {...params}
                                                    label="Add job title, role, vacancies etc"
                                                    error={!!error}
                                                    helperText={error?.message}
                                                />}
                                        />
                                    )}
                                />

                            </Box>

                            {/* Tag & Job Role */}
                            <Grid container spacing={2} sx={{ mb: 4 }}>
                                {/* <Grid item xs={12} md={4}>
                                    <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'regular' }}>
                                        Tag
                                    </Typography>
                                    <Controller
                                        name="tag"
                                        control={control}
                                        render={({ field }) => (
                                            <RHFTextField
                                                label="Job keywords, tag etc..."
                                                fullWidth
                                                variant="outlined"
                                                placeholder="Job keywords, tag etc..."
                                                error={!!errors.tag}
                                                helperText={errors.tag?.message}
                                                {...field}
                                            />
                                        )}
                                    />
                                </Grid> */}
                                <Grid item xs={12} md={6}>
                                    <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'regular' }}>
                                        <span>
                                            Categories {' '}
                                            <Typography component="span" style={{ color: '#F15625' }}>
                                                *
                                            </Typography>
                                        </span>
                                    </Typography>
                                    <Controller
                                        name="categories"
                                        control={control}
                                        render={({ field: { onChange, value }, fieldState: { error } }) => (
                                            <Autocomplete
                                                multiple
                                                disableCloseOnSelect
                                                options={_tags}
                                                value={value || []}
                                                onChange={(_, newValue) => onChange(newValue)}
                                                getOptionLabel={(option) => option ?? ""}
                                                renderTags={(tagValue, getTagProps) =>
                                                    tagValue.map((option, index) => (
                                                        <Chip
                                                            label={option}
                                                            {...getTagProps({ index })}
                                                            sx={{
                                                                backgroundColor: '#f15625',
                                                                color: 'white',
                                                                fontWeight: 500,
                                                                '&:hover': {
                                                                    backgroundColor: '#f15625',
                                                                },
                                                            }}
                                                        />
                                                    ))
                                                }
                                                renderOption={(props, option, { selected }) => (
                                                    <li {...props}>
                                                        <Checkbox
                                                            style={{ marginRight: 8 }}
                                                            checked={selected}
                                                        />
                                                        {option}
                                                    </li>
                                                )}
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        label="Select..."
                                                        variant="outlined"
                                                        error={!!error}
                                                        helperText={error?.message}
                                                    />
                                                )}
                                            />
                                        )}
                                    />

                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'regular' }}>
                                        <span>
                                            Job Role {' '}
                                            <Typography component="span" style={{ color: '#F15625' }}>
                                                *
                                            </Typography>
                                        </span>
                                    </Typography>
                                    <Controller
                                        name="job_role"
                                        control={control}
                                        render={({ field }) => (
                                            <RHFTextField
                                                select
                                                fullWidth
                                                label="Select..."
                                                variant="outlined"
                                                error={!!errors.job_role}
                                                helperText={errors.job_role?.message}
                                                {...field}
                                            >
                                                {_jobTitles.map((title, index) => (
                                                    <MenuItem key={index} value={title}>
                                                        {title}
                                                    </MenuItem>
                                                ))}
                                            </RHFTextField>
                                        )}
                                    />
                                </Grid>
                            </Grid>

                            {/* Salary */}
                            <Box sx={{ mb: 4 }}>
                                <Typography variant="h5" sx={{ mb: 2 }}>
                                    Salary
                                </Typography>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} md={6}>
                                        <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'regular' }}>
                                            <span>
                                                Min Salary {' '}
                                                <Typography component="span" style={{ color: '#F15625' }}>
                                                    *
                                                </Typography>
                                            </span>
                                        </Typography>
                                        <Controller
                                            name="min_salary"
                                            control={control}
                                            render={({ field }) => (
                                                <RHFTextField
                                                    label="₹ Minimum Salary"
                                                    fullWidth
                                                    type="number"
                                                    error={!!errors.min_salary}
                                                    helperText={errors.min_salary?.message}
                                                    {...field}
                                                />
                                            )}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'regular' }}>
                                            <span>
                                                Max Salary {' '}
                                                <Typography component="span" style={{ color: '#F15625' }}>
                                                    *
                                                </Typography>
                                            </span>
                                        </Typography>
                                        <Controller
                                            name="max_salary"
                                            control={control}
                                            render={({ field }) => (
                                                <RHFTextField
                                                    label="₹ Maximum Salary"
                                                    fullWidth
                                                    type="number"
                                                    error={!!errors.max_salary}
                                                    helperText={errors.max_salary?.message}
                                                    {...field}
                                                />
                                            )}
                                        />
                                    </Grid>
                                </Grid>
                            </Box>

                            {/* Advance Information */}
                            <Box sx={{ mb: 4 }}>
                                <Typography variant="h5" sx={{ mb: 2 }}>
                                    Advance Information
                                </Typography>
                                <Grid container spacing={2}>
                                    {[
                                        { label: 'Education', field: 'education', type: 'select', options: ['Any', '10th', '12th', 'Diploma', 'Graduation', 'Above'] },
                                        {
                                            label: 'Experience',
                                            field: 'experience',
                                            type: 'select',
                                            options: Array.from({ length: 10 }, (_, i) => {
                                                const start = i;
                                                const end = i + 1;
                                                return `${start}-${end} Year${start === 0 || end === 1 ? '' : 's'}`;
                                            }),
                                        },
                                        { label: 'Job Type', field: 'job_type', type: 'select', options: ['Full-Time', 'Part-Time', 'Freelance'] },
                                        { label: 'Vacancies', field: 'vacancies', type: 'select', options: [1, 2, 3, 4, 5] },
                                        { label: 'Expiration Date', field: 'expirationDate', type: 'date' },
                                        { label: 'Job Level', field: 'job_level', type: 'select', options: ['Beginners', 'Junior', 'Senior'] },
                                        { label: 'Gender', field: 'gender', type: 'select', options: ['Male', 'Female', 'Other'] },
                                        { label: 'Age', field: 'age', type: 'select', options: ['18-20', '20-30', '30+'] },
                                        { label: 'Language', field: 'language', type: 'select', options: ['English', 'Hindi', 'Marathi', 'Gujarati', 'Malayalam', 'Telugu', 'Kannada', 'Bengali', 'Nepali', 'Tamil'] },
                                    ].map((item, index) => {
                                        const fieldName = item.field as keyof FormData;



                                        return (
                                            <Grid item xs={12} md={4} key={index}>
                                                <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'regular' }}>
                                                    <span>
                                                        {item.label} {' '}
                                                        <Typography component="span" style={{ color: '#F15625' }}>
                                                            *
                                                        </Typography>
                                                    </span>
                                                </Typography>
                                                {item.field === 'language' ? (
                                                    <Controller
                                                        name={fieldName}
                                                        control={control}
                                                        render={({ field: { onChange, value }, fieldState: { error } }) => (
                                                            <Autocomplete
                                                                multiple
                                                                options={(item.options || []) as string[]}
                                                                disableCloseOnSelect
                                                                getOptionLabel={(option) => option ?? ""}
                                                                value={Array.isArray(value) ? value : []}
                                                                onChange={(_, newValue) => onChange(newValue)}
                                                                renderTags={(tagValue, getTagProps) =>
                                                                    tagValue.map((option, index) => (
                                                                        <Chip
                                                                            label={option}
                                                                            {...getTagProps({ index })}
                                                                            sx={{
                                                                                backgroundColor: '#f15625',
                                                                                color: 'white',
                                                                                fontWeight: 500,
                                                                                '&:hover': {
                                                                                    backgroundColor: '#f15625',
                                                                                },
                                                                            }}
                                                                        />
                                                                    ))
                                                                }
                                                                renderOption={(props, option, { selected }) => (
                                                                    <li {...props}>
                                                                        <Checkbox
                                                                            style={{ marginRight: 8 }}
                                                                            checked={selected}
                                                                        />
                                                                        {option}
                                                                    </li>
                                                                )}
                                                                renderInput={(params) => (
                                                                    <TextField
                                                                        {...params}
                                                                        label="Select..."
                                                                        variant="outlined"
                                                                        error={!!error}
                                                                        helperText={error?.message}
                                                                    />
                                                                )}
                                                            />
                                                        )}
                                                    />
                                                ) :
                                                    item.type === 'select' ? (
                                                        <Controller
                                                            name={fieldName}
                                                            control={control}
                                                            render={({ field }) => (
                                                                <RHFTextField
                                                                    select
                                                                    fullWidth
                                                                    label="Select..."
                                                                    variant="outlined"
                                                                    error={!!errors[fieldName]}
                                                                    helperText={errors[fieldName]?.message}
                                                                    {...field}
                                                                >
                                                                    {item.options &&
                                                                        item.options.map((option, i) => (
                                                                            <MenuItem key={i} value={option}>
                                                                                {option}
                                                                            </MenuItem>
                                                                        ))}
                                                                </RHFTextField>
                                                            )}
                                                        />
                                                    ) : (
                                                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                            <Controller
                                                                name={fieldName}
                                                                control={control}
                                                                render={({ field }) => (
                                                                    <RHFDatePicker
                                                                        name={fieldName}
                                                                        control={control}
                                                                        label='DD/MM/YYYY'
                                                                        disablePast
                                                                        shouldDisableDate={(date) => dayjs(date).isSame(dayjs(), 'day')}
                                                                    >
                                                                    </RHFDatePicker>
                                                                )}
                                                            />
                                                        </LocalizationProvider>



                                                    )
                                                }
                                            </Grid>
                                        );
                                    })}
                                </Grid>
                            </Box>
                            <Box sx={{ mb: 4 }}>
                                <Typography variant="h5" sx={{ mb: 2 }}>
                                    <span>
                                        Benefits{' '}
                                        <Typography component="span" style={{ color: '#F15625' }}>
                                            *
                                        </Typography>
                                    </span>
                                </Typography>
                                <Grid container spacing={2}>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, paddingLeft: '15px' }}>
                                        {benifits.map((item) => (
                                            <Button
                                                key={item}
                                                variant={selectedBenefits.includes(item) ? 'contained' : 'outlined'}
                                                onClick={() => toggle(item)}
                                                sx={{
                                                    backgroundColor: selectedBenefits.includes(item) ? '#f15625' : 'transparent',
                                                    color: selectedBenefits.includes(item) ? 'white' : '#gray',
                                                    fontWeight: "normal",
                                                    borderRadius: '20px',
                                                    borderColor: '#gray',
                                                    '&:hover': {
                                                        backgroundColor: selectedBenefits.includes(item) ? '#d94a1f' : '#ffe3d6',
                                                    },
                                                }}
                                            >
                                                {item}
                                            </Button>
                                        ))}
                                    </Box>
                                </Grid>

                                {errors.benefits && (
                                    <Typography sx={{ color: 'error.main', paddingTop: '15px', paddingLeft: '10px', fontSize: '14px' }}>
                                        {errors.benefits.message}
                                    </Typography>
                                )}
                            </Box>

                            <Box sx={{ mb: 4 }}>
                                <Typography variant="h5" sx={{ mb: 2 }}>
                                    Add Skill
                                </Typography>
                                <Grid container spacing={2}>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                        <Box sx={{ paddingLeft: '15px', MarginTop: '20px' }}>
                                            <Button variant="outlined" sx={{ borderRadius: '20px', color: "gray" }} onClick={() => setOpen(true)}>
                                                <span>
                                                    Add Skill {' '}
                                                    <Typography component="span" style={{ color: '#F15625' }}>
                                                        *
                                                    </Typography>
                                                </span>
                                            </Button>
                                        </Box>
                                        {selectedSkills.length > 0 && (
                                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, paddingLeft: '15px' }}>
                                                {selectedSkills.map((skill) => (
                                                    <Button
                                                        key={skill.id}
                                                        variant="contained"
                                                        color="primary"
                                                        sx={{ fontWeight: "normal" }}
                                                    >
                                                        {skill.title}
                                                    </Button>
                                                ))}
                                            </Box>
                                        )}
                                        {errors.skills && (
                                            <Typography sx={{ color: 'error.main', paddingLeft: '25px', fontSize: '14px' }}>
                                                {errors.skills.message}
                                            </Typography>
                                        )}

                                    </Box>

                                    <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
                                        <DialogTitle>Select Skills</DialogTitle>
                                        <DialogContent>

                                            <DialogContent>
                                                {Skills.map((skillCategory) => (
                                                    <Box sx={{ mb: 2 }} key={skillCategory.id}>
                                                        <Typography variant="subtitle1" sx={{ mb: 1 }}>
                                                            {skillCategory?.category}
                                                        </Typography>

                                                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                                            {skillCategory.skills.map((skillItem: any) => (
                                                                <Button
                                                                    key={skillItem.id}
                                                                    variant={tempSkills.some((s) => s.id === skillItem.id) ? 'contained' : 'outlined'}
                                                                    onClick={() => handleToggleSkill({ id: skillItem.id, title: skillItem.title })}
                                                                    sx={{
                                                                        backgroundColor: tempSkills.some((s) => s.id === skillItem.id) ? '#f15625' : 'transparent',
                                                                        color: tempSkills.some((s) => s.id === skillItem.id) ? 'white' : 'gray',
                                                                        fontWeight: 'normal',
                                                                        borderColor: 'gray',
                                                                        '&:hover': {
                                                                            backgroundColor: tempSkills.some((s) => s.id === skillItem.id) ? '#d94a1f' : '#ffe3d6',
                                                                        },
                                                                    }}
                                                                >
                                                                    {skillItem.title}
                                                                </Button>

                                                            ))}
                                                        </Box>
                                                    </Box>
                                                ))}
                                            </DialogContent>
                                        </DialogContent>
                                        <DialogActions>
                                            <Button onClick={() => setOpen(false)}>Cancel</Button>
                                            <Button onClick={handleSave} color="primary" variant="contained">
                                                Save
                                            </Button>
                                        </DialogActions>
                                    </Dialog>
                                </Grid>
                            </Box>

                            <Box sx={{ backgroundColor: '#F156250D', p: 2, borderRadius: 1, mb: 4 }}>
                                <Typography variant="h5" sx={{ mb: 2 }}>
                                    Location
                                </Typography>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} md={6}>
                                        <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'regular' }}>
                                            <span>
                                                State {' '}
                                                <Typography component="span" style={{ color: '#F15625' }}>
                                                    *
                                                </Typography>
                                            </span>
                                        </Typography>
                                        <Controller
                                            name="state"
                                            control={control}
                                            render={({ field }) => (
                                                <Select
                                                    styles={{
                                                        control: (base) => ({
                                                            ...base,
                                                            borderRadius: "10px",
                                                            padding: '10px',
                                                            zIndex: 10,
                                                        }),
                                                        menu: (base) => ({
                                                            ...base,
                                                            zIndex: 20,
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
                                        {errors.state && (
                                            <Typography color="error" variant="body2" sx={{ paddingLeft: "20px" }}>
                                                {errors.state.message}
                                            </Typography>
                                        )}
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'regular' }}>
                                            <span>
                                                City {' '}
                                                <Typography component="span" style={{ color: '#F15625' }}>
                                                    *
                                                </Typography>
                                            </span>
                                        </Typography>
                                        <Controller
                                            name="city"
                                            control={control}
                                            render={({ field }) => (
                                                <RHFTextField
                                                    label="Enter City"
                                                    fullWidth
                                                    sx={{ backgroundColor: 'white', height: "55px" }}
                                                    variant="outlined"
                                                    error={!!errors.city}
                                                    helperText={errors.city?.message}
                                                    {...field}
                                                />
                                            )}
                                        />
                                    </Grid>
                                </Grid>
                            </Box>

                            <Box sx={{ mb: 4 }}>
                                <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'regular' }}>
                                    <span>
                                        Job Description {' '}
                                        <Typography component="span" style={{ color: '#F15625' }}>
                                            *
                                        </Typography>
                                    </span>
                                </Typography>
                                <Controller
                                    name="job_description"
                                    control={control}
                                    render={({ field }) => (
                                        <RHFTextField
                                            label="Describe job, role, skills etc."
                                            fullWidth
                                            multiline
                                            rows={4}
                                            variant="outlined"
                                            error={!!errors.job_description}
                                            helperText={errors.job_description?.message}
                                            {...field}
                                        />
                                    )}
                                />
                            </Box>

                            <Box sx={{ display: 'flex', justifyContent: 'start' }}>
                                <LoadingButton variant="contained" sx={{
                                    backgroundColor: '#F15625', color: 'white', width: '100px',
                                    '&:hover': {
                                        background: 'rgba(241, 86, 37, 0.1)',
                                        color: '#F15625',
                                    }
                                }} loading={isSubmitting}
                                    onClick={handleSubmit(onSubmit)}
                                >
                                    Post Job
                                </LoadingButton>
                            </Box>
                        </Box>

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
                    </FormProvider>
                    <Dashboardfooter layoutQuery={layoutQuery} />
                </>
            )
            }
        </>
    );
};

export default AdminPostAJob;
