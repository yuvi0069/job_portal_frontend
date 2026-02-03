import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
import { useEffect, useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import Grid from '@mui/material/Grid';
import MenuItem from '@mui/material/MenuItem';
import { Field, RHFYearPicker, RHFSelect } from 'src/components/hook-form';
import { Typography } from '@mui/material';
import dayjs from 'dayjs';
import { LoadingButton } from '@mui/lab';
import { _tags } from 'src/_mock';

export default function FoundingInfo({ data, onSave }: any) {

    const [loader, setLoader] = useState(false)

    const validationSchema = Yup.object().shape({
        companylocation: Yup.string().required('Salon Location is required'),
        industrytype: Yup.string().required('Salon Type is required'),
        teamsize: Yup.string().required('Team Size is required'),
        establishment: Yup.string().required('establishment is required'),
        companywebsite: Yup.string(),
        companyvision: Yup.string(),
    });

    const methods = useForm({
        resolver: yupResolver(validationSchema),
        defaultValues: {
            companylocation: data.companylocation || '',
            industrytype: data.industrytype || '',
            teamsize: data.teamsize || '',
            establishment: data.establishment || '',
            companywebsite: data.companywebsite || '',
            companyvision: data.companyvision || ''
        },
    });


    useEffect(() => {
        if (data) {
            methods.reset({
                companylocation: data.companylocation || '',
                industrytype: data.industrytype || '',
                teamsize: data.teamsize || '',
                establishment: data.establishment || '',
                companywebsite: data.companywebsite || '',
                companyvision: data.companyvision || ''
            });
        }
    }, [data, methods]);

    const {
        control,
        handleSubmit,
        setValue,
        formState: { errors, isSubmitting },
    } = methods;

    const onSubmit = async (formData: any) => {
        setLoader(true);
        try{
        onSave(formData);

        await new Promise((resolve) => setTimeout(resolve, 6000));
        setLoader(false);
        }catch(error){
            console.log(error)
            setLoader(false);
        }
    };

    const teamSize = [
        { label: '0-10', value: '0-10' },
        { label: '10-20', value: '10-20' },
        { label: '20-30', value: '20-30' },
        { label: '30-40', value: '30-40' },
        { label: '40-50', value: '40-50' },
    ];


    return (
        <Stack direction='column'>
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={3}>
                        <Grid item xs={4} >
                            {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Company Location</Typography> */}
                            <Field.Text name="companylocation" label="Salon Location" />
                        </Grid>
                        <Grid item xs={4} >
                            {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Industry Type</Typography> */}
                            <Controller
                                name="industrytype"
                                control={control}
                                render={({ field }) => (
                                    <RHFSelect
                                        {...field}
                                        label="Salon Type"
                                        control={methods.control}
                                    >
                                        {_tags.map((title, index) => (
                                            <MenuItem key={index} value={title}>
                                                {title}
                                            </MenuItem>
                                        ))}
                                    </RHFSelect>
                                )}
                            />
                        </Grid>
                        <Grid item xs={4} >
                            {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Team Size</Typography> */}
                            <Controller
                                name="teamsize"
                                control={control}
                                render={({ field }) => (
                                    <RHFSelect
                                        {...field}
                                        label="Team Size"
                                        control={methods.control}
                                        error={!!errors.teamsize}
                                        helperText={errors.teamsize ? String(errors.teamsize.message) : ''}
                                    >
                                        {teamSize.map((option) => (
                                            <MenuItem key={option.value} value={option.value}>
                                                {option.label}
                                            </MenuItem>
                                        ))}
                                    </RHFSelect>
                                )}
                            />
                        </Grid>
                        <Grid item xs={4} >
                            {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Year of Establishment</Typography> */}
                            <RHFYearPicker
                                name="establishment"
                                control={control}
                                label="Year of Establishment"
                                views={['year']}
                                minDate={dayjs('1800-01-01')}
                                shouldDisableYear={(year) => year.isAfter(dayjs(), 'year')}
                            />
                        </Grid>
                        <Grid item xs={4} >
                            {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Company Website</Typography> */}
                            <Field.Text name="companywebsite" label="Salon Website" />
                        </Grid>
                        <Grid item xs={12}>
                            {/* <Typography sx={{ mb: '5px', ml: '2px' }}>Company Vision</Typography> */}
                            <Field.Text name="companyvision" multiline rows={6} label="Salon Vision" />
                        </Grid>
                        <Grid item>
                            <Stack direction="row" sx={{ paddingBlock: '20px' }} gap={3}>
                                {/* <LoadingButton type="submit" variant="contained" sx={{ backgroundColor: '#F1F2F4', color: 'black', width: '150px' }} loading={isSubmitting}>
                                    Previous
                                </LoadingButton> */}
                                <LoadingButton type="submit" variant="contained" sx={{
                                    backgroundColor: '#F15625', color: 'white', width: '150px',
                                    '&:hover': {
                                        background: 'rgba(241, 86, 37, 0.1)',
                                        color: '#F15625',
                                    }
                                }} loading={isSubmitting || loader}>
                                    Save & Next
                                </LoadingButton>
                            </Stack>
                        </Grid>

                    </Grid>

                </form>
            </FormProvider>
        </Stack>
    );
}
