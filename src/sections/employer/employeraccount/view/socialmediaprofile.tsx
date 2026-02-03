import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, FormProvider, useFieldArray } from 'react-hook-form';
import Grid from '@mui/material/Grid';
import { MenuItem, Typography, Box, Divider, Button } from '@mui/material';
import { useEffect, useState } from 'react';
import { Field, RHFSelect } from 'src/components/hook-form';
import { LoadingButton } from '@mui/lab';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import axios from 'axios';
import { api_route } from 'src/api/api';

const validationSchema = Yup.object().shape({
    socialLinks: Yup.array().of(
        Yup.array().of(
            Yup.string()
                .nullable() // Allows empty values
                .test('urlValidation', 'Enter a valid URL', (value, context) => {
                    const fieldIndex = context.path.match(/\[(\d+)\]$/)?.[1];
                    return fieldIndex === '2' && value
                        ? Yup.string().url().isValidSync(value)
                        : true;
                })
        ).min(2, 'Both fields are required')
    ),
});


export default function SocialMediaSettings({ data, onSave, onRemoveLink }: any) {

    const [loader, setLoader] = useState(false)

    const methods = useForm({
        resolver: yupResolver(validationSchema),
        defaultValues: {
            socialLinks: data?.length
                ? data.map((item: any) => [item.id, item.platform, item.url]) // Include id, platform, and url
                : [['', '', '']], // Fallback to a single empty row with id
        },
    });

    const { control, handleSubmit, setValue, watch, reset, formState: { isSubmitting }, } = methods;

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'socialLinks',
    });

    const selectOptions = [
        { label: 'Facebook', value: 'Facebook', icon: <FacebookIcon sx={{ fontSize: 20, marginRight: 1, color: '#F15625' }} /> },
        { label: 'Twitter', value: 'Twitter', icon: <TwitterIcon sx={{ fontSize: 20, marginRight: 1, color: '#F15625' }} /> },
        { label: 'Instagram', value: 'Instagram', icon: <InstagramIcon sx={{ fontSize: 20, marginRight: 1, color: '#F15625' }} /> },
        { label: 'YouTube', value: 'YouTube', icon: <YouTubeIcon sx={{ fontSize: 20, marginRight: 1, color: '#F15625' }} /> },
    ];
    const socialLinks = watch('socialLinks') ?? [];

    // Reset the form when data changes
    useEffect(() => {
        if (data && data?.length > 0) {
            const transformedData = data.map((item: any) => [item.social_media_uuid, item.platform, item.url]); // Include id, platform, and url
            reset({ socialLinks: transformedData });
        } else {
            reset({ socialLinks: [['', '', '']] }); // Fallback for empty or invalid data
        }
    }, [data, reset]);

    const handleAddRow = () => {
        setValue('socialLinks', [...socialLinks, ['', '', '']]);
    };

    const handleRemoveRow = (id: string, index: number) => {
        if (onRemoveLink && id) {
            onRemoveLink(id);
        } 
        const updatedLinks = socialLinks.filter((_, i) => i !== index); // Remove by index
        setValue('socialLinks', updatedLinks);
    };


    // const onSubmit = (formData: any) => {
    //     const transformedData = formData.socialLinks.map(([id, platform, url]: [string, string, string]) => ({ id, platform, url }));
    //     onSave(transformedData);
    // };

    const onSubmit = async (formData: any) => {

        setLoader(true);
        try {
            console.log('Submitted Data:', formData);

            const newEntries = formData.socialLinks
                .filter(([id]: [string, string, string]) => !id)
                .map(([id, platform, url]: [string, string, string]) => ({ platform, url }));

            console.log('New Entries:', newEntries);
            onSave(newEntries);

            await new Promise((resolve) => setTimeout(resolve, 6000));
            setLoader(false);
        } catch (error) {
            console.log(error)
            setLoader(false);
        }
    };

    return (
        <Stack direction="column" sx={{ minHeight: '65vh' }}>
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={3}>
                        {fields.map((field: any, index: number) => (
                            <Grid item xs={12} key={field.id}> {/* Use id as the key */}
                                <Typography sx={{ mb: '5px', ml: '2px', display: 'flex', alignItems: 'center' }}>
                                    Social Link {index + 1}
                                </Typography>

                                <Box sx={{ width: '100%', display: 'flex', alignItems: 'center' }}>
                                    <Grid item xs={3}>
                                        <Field.Select
                                            name={`socialLinks[${index}][1]`} // platform value (index 1)
                                            label="Platform"
                                            fullWidth
                                            control={control}
                                        >
                                            {selectOptions.map(option => (
                                                <MenuItem key={option.value} value={option.value}>
                                                    {option.icon} {option.label}
                                                </MenuItem>
                                            ))}
                                        </Field.Select>
                                    </Grid>

                                    <Grid item xs={8} sx={{ paddingLeft: '10px' }}>
                                        <Field.Text
                                            name={`socialLinks[${index}][2]`} // URL value (index 2)
                                            label="Provide link or URL..."
                                            fullWidth
                                            control={control}
                                        />
                                    </Grid>

                                    <Grid item xs={1} sx={{ paddingLeft: '10px' }}>
                                        <Button
                                            variant="contained"
                                            onClick={() => {
                                                const id = socialLinks[index]?.[0];
                                                if (id) {
                                                    handleRemoveRow(id, index);
                                                } else {
                                                    handleRemoveRow(field[0], index)
                                                }
                                            }}
                                            disabled={socialLinks.length === 1}
                                            sx={{
                                                backgroundColor: '#F1F2F4',
                                                color: 'black',
                                                paddingInline: '5px',
                                                paddingBlock: '16px',
                                                borderRadius: '4px',
                                            }}
                                        >
                                            <img
                                                src="/assets/images/employeraccount/socialmediaclose.svg"
                                                alt="close"
                                                style={{ width: 22, height: 22 }}
                                            />
                                        </Button>

                                    </Grid>
                                </Box>
                            </Grid>
                        ))}

                        <Grid item xs={12} sx={{ paddingLeft: '10px' }}>
                            <Box
                                sx={{
                                    width: '98%',
                                    display: 'flex',
                                    background: '#F1F2F4',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '12px',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                }}
                                onClick={handleAddRow}
                            >
                                <img
                                    src="/assets/images/employeraccount/addicon.svg"
                                    alt="add"
                                    style={{ width: 22, height: 22, marginRight: '8px' }}
                                />
                                <Typography sx={{ color: '#F15625', fontWeight: 500 }}>
                                    Add New Social Link
                                </Typography>
                            </Box>
                        </Grid>

                        <Grid item>
                            <Stack direction="row" sx={{ paddingBlock: '20px' }} gap={3}>
                                {/* <LoadingButton type="submit" variant="contained" sx={{ backgroundColor: '#F1F2F4', color: 'black', width: '150px' }}>
                                    Previous
                                </LoadingButton> */}
                                <LoadingButton
                                    loading={isSubmitting || loader}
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
