import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Button, Divider, Dialog, DialogTitle, DialogContent, DialogActions,
  IconButton, TextField,
  DialogContentText,
  Grid,
  FormControlLabel,
  Autocomplete
} from '@mui/material';
import { FiEdit3 } from 'react-icons/fi';
import { AiOutlineDelete } from 'react-icons/ai';
import { useForm, Controller, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { RHFDatePicker, RHFTextField, RHFYearPicker } from 'src/components/hook-form';
import { State, City } from "country-state-city";
import Select from 'react-select';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { LoadingButton } from '@mui/lab';
import dayjs from 'dayjs';
import { Checkbox } from '@mui/material';
import { MenuItem } from '@mui/material';
import { _jobTitles } from 'src/_mock';


// Types for Experience
interface Experience {
  experience_uuid: number;
  job_title: string;
  is_working: boolean;
  company_name: string;
  experience_years: string;
  state: string;
  city: string;
  start_year: any;
  end_year: any;
  timeline: string;
  activities: string;
  logo: string;
  experince_delete_id: string;
}

// Props for ExperienceSection
// interface ExperienceSectionProps {
//   experiences: Experience[];
// }

// Form Data Type
type FormData = {
  role: string;
  company: string;
  // location: string;
  state: string;
  city: string;
  start_year: string;
  end_year: string;
  activities: string;
};

// Validation Schema
// const validationSchema = yup.object().shape({
//   role: yup.string().required('Role is required'),
//   company: yup.string().required('Company is required'),
//   // location: yup.string().required('Location is required'),
//   state: yup.string().required('State is required'),
//   city: yup.string().required('City is required'),
//   start_year: yup.string().required('Start Year is required'),
//   end_year: yup.string().required('End Year is required'),
//   activities: yup.string().required('Activities are required'),
// });

const validationSchemaYes = yup.object().shape({
  currentRole: yup.string().required('Role is required'),
  currentCompany: yup.string().required('Company is required'),
  totalExperience: yup.string().nullable(),
  currentCity: yup.string().nullable(),
  // currentStart_year: yup.string().nullable(),
  // currentActivities: yup.string().nullable(),
});

const validationSchemaNo = yup.object().shape({
  previousRole: yup.string().required('Role is required'),
  previousCompany: yup.string().required('Company is required'),
  totalPreviousExperience: yup.string().nullable(),
  previousCity: yup.string().nullable(),
  // previousStart_year: yup.string().nullable(),
  // previousEnd_year: yup
  //   .string()
  //   .nullable()
  //   .test('endDateAfterStartDate', 'Leaving Date must be after Joining Date', function (value) {
  //     const { previousStart_year } = this.parent;
  //     if (previousStart_year && value) {
  //       const startDate = dayjs(previousStart_year);
  //       const endDate = dayjs(value);
  //       return endDate.isAfter(startDate);
  //     }
  //     return true;
  //   }),
  // previousActivities: yup.string().nullable(),
});



type Props = {
  experiences: any;
  fetchExp: () => Promise<void>;
};

const ExperienceSection = ({ experiences, fetchExp }: Props) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogMode, setDialogMode] = useState<'add' | 'edit'>('add');
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [fetchedExperiences, setFetchedExperiences] = useState<Experience[]>([]);
  const [deleteExperince, setDeleteExperince] = useState<Experience | null>(null);
  const [alertDialogOpen, setAlertDialogOpen] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  // const [selectedOption, setSelectedOption] = useState('yes');

  // const methods = useForm<FormData>({
  //   resolver: yupResolver(validationSchema),
  //   defaultValues: {
  //     role: '',
  //     company: '',
  //     state: '',
  //     city: '',
  //     start_year: '',
  //     end_year: '',
  //     activities: '',
  //   },
  // });
  const [selectedOption, setSelectedOption] = useState<'yes' | 'no'>('yes'); // Default to "Yes"

  const noMethods = useForm({
    resolver: yupResolver(validationSchemaNo),
    defaultValues: {
      previousRole: '',
      previousCompany: '',
      totalPreviousExperience: '',
      previousCity: '',
      // previousStart_year: '',
      // previousEnd_year: '',
      // previousActivities: '',
    },
  });

  const yesMethods = useForm({
    resolver: yupResolver(validationSchemaYes),
    defaultValues: {
      currentRole: '',
      currentCompany: '',
      // currentState: '',
      totalExperience: '',
      currentCity: '',
      // currentStart_year: '',
      // currentActivities: '',
    },
  });

  // // Revalidate the form when selectedOption changes
  // useEffect(() => {
  //   methods.reset(methods.getValues()); // Reset form values while preserving input
  // }, [selectedOption]);



  const handleToggleText = (index: number) => {
    setExpandedIndex(prevIndex => (prevIndex === index ? null : index));  // Toggle the expanded state for that index
  };

  const { handleSubmit: yesHandleSubmit,
    reset: yesReset,
    control: yesControl,
    formState: { isSubmitting: yesSubmitting, errors: yesErrors }
  } = yesMethods;

  const { handleSubmit: noHandleSubmit,
    reset: noReset,
    control: noControl,
    formState: { isSubmitting: noSubmitting, errors: noErrors }
  } = noMethods;


  const handleOpenDialog = (mode: 'add' | 'edit', experience?: Experience) => {
    setDialogMode(mode);
    console.log(experience);
    setSelectedExperience(experience || null);
    if (mode === 'edit' && experience) {
      setSelectedExperience(experience);
      console.log('abc', experience);
      if (experience.is_working === false) {
        setSelectedOption('no')
        noMethods.reset({
          previousRole: experience.job_title || '',
          previousCompany: experience.company_name || '',
          totalPreviousExperience: experience.experience_years || '',
          previousCity: experience.city || '',
          // previousStart_year: experience.start_year || '',
          // previousEnd_year: experience.end_year || '',
          // previousActivities: experience.activities || '',
        });
      } else {
        setSelectedOption('yes')

        yesMethods.reset({
          currentRole: experience.job_title || '',
          currentCompany: experience.company_name || '',
          totalExperience: experience.experience_years || '',
          currentCity: experience.city || '',
          // currentStart_year: experience.start_year || '',
          // currentActivities: experience.activities || '',
        });
      }
    } else {
      setSelectedExperience(null);
    }

    noReset();
    yesReset();
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    noMethods.reset({
      previousRole: '',
      previousCompany: '',
      totalPreviousExperience: '',
      previousCity: '',
      // previousStart_year: '',
      // previousEnd_year: '',
      // previousActivities: '',
    });

    yesMethods.reset({
      currentRole: '',
      currentCompany: '',
      totalExperience: '',
      currentCity: '',
      // currentStart_year: '',
      // currentActivities: '',
    });

    setSelectedExperience(null);
  };

  const handleFormSubmit = async (data: any) => {
    console.log(data)
    try {
      const token = localStorage.getItem('Token');
      const experienceData =
        // deleteExperince
        //   ? { experience_id_delete: deleteExperince?.experience_uuid }
        //   : 
        selectedOption === 'yes'
          ? {
            is_working: true,
            job_title: data.currentRole,
            company_name: data.currentCompany,
            experience_years: data.totalExperience,
            city: data.currentCity,
          }
          : {
            is_working: false,
            job_title: data.previousRole,
            company_name: data.previousCompany,
            experience_years: data.totalPreviousExperience,
            city: data.previousCity,
          };


      if (dialogMode === 'add') {
        // Call ADD API

        const response = await axios.post(api_route.AddExperience, experienceData, {
          headers: {
            'x-auth-token': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        setFetchedExperiences((prevExperiences) => [
          ...prevExperiences,
          { ...data, id: response.data.id },
        ]);
        console.log('Success:', response.data.message);
        localStorage.setItem('profileData', JSON.stringify(response.data.profile));
        fetchExp();
        handleCloseDialog();
      } else if (dialogMode === 'edit' && selectedExperience?.experience_uuid) {
        // Include the experience ID in the body for editing
        const editPayload = {
          ...experienceData,
          experience_uuid: selectedExperience.experience_uuid,
        };

        const response = await axios.put(api_route.UpdateExperience, editPayload, {
          headers: {
            'x-auth-token': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
        setFetchedExperiences((prevExperiences) => [
          ...prevExperiences,
          { ...data, id: response.data.id },
        ]);
        console.log('Edit Success:', response.data.message);
        localStorage.setItem('profileData', JSON.stringify(response.data.profile));
        fetchExp();
        handleCloseDialog();
      }

    } catch (error: any) {
      console.error('API Error:', error.response ? error.response.data : error.message);
    }
  };

  // const handleFormSubmit = async (data: any) => {
  //   console.log('form Data', data)
  // }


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

  const hadleOpenDelete = (data: any) => {
    setDeleteExperince(data)
    console.log(data);
    setAlertDialogOpen(true);
    // handleFormSubmit(data)
  }

  const Experience = Array.from({ length: 10 }, (_, i) => {
    const start = i;
    const end = i + 1;
    return `${start}-${end} Year${end === 1 ? '' : 's'}`;
  });

  const handleDelete = async () => {
    try {
      const token = localStorage.getItem('Token');

      const response = await axios.delete(
        `${api_route.DeleteExperience}?experience_uuid=${deleteExperince?.experience_uuid}`,
        {
          headers: {
            'x-auth-token': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      fetchExp();
    } catch (error: any) {
      console.error('API Error:', error.response ? error.response.data : error.message);
    }
  };


  return (
    <Box mb={3} sx={{ mt: 5 }}>
      <Typography variant="h5" gutterBottom>
        <img
          src='/assets/images/employer/experiences.svg'
          style={{ verticalAlign: 'middle', width: '30px', height: '23px', marginRight: '8px', marginTop: '-9px' }}
          alt="Experiences Icon"
        />
        Experiences
        <Button
          variant="contained"
          size="small"
          sx={{
            float: 'right',
            textTransform: "none",
            backgroundColor: "#F156251A",
            color: '#F15625',
            "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
          }}
          onClick={() => handleOpenDialog('add')}
        >
          Add Experience
        </Button>
      </Typography>
      <Divider sx={{ mb: 2, mt: 4 }} />
      {experiences?.length > 0 && (
        experiences?.map((experience: any, index: number) => (
          <Box key={index} display="flex" alignItems="flex-start" mb={2} sx={{ mt: 4, width: '100%', flexWrap: 'wrap' }}>
            {/* <Box mr={2}>
            <img
              src={experience.logo}
              alt={`${experience.company} logo`}
              style={{ width: 50, height: 50, borderRadius: '50%' }}
            />
          </Box> */}
            <Box sx={{ flex: 1, width: '90%' }}>
              <Box
                sx={{
                  fontWeight: '600',
                  fontSize: '12px',
                  color: '#26AA43',
                  backgroundColor: '#26AA431A',
                  display: 'flex',
                  justifyContent: 'center',
                  borderRadius: '20px',
                  width: '130px',
                }}
              >
                {experience.is_working === true ? 'Currenly Employed' : ''}
              </Box>
              <Typography variant="subtitle1" fontWeight="bold" sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}>
                {experience.job_title}
              </Typography>
              <Typography variant="subtitle2" sx={{ color: '#1C1C1ECC', whiteSpace: 'normal', wordBreak: 'break-word' }}>
                {experience.company_name}
              </Typography>
              <Typography variant="subtitle2" sx={{ color: '#1C1C1ECC', whiteSpace: 'normal', wordBreak: 'break-word' }}>
                {experience.experience_years} Experience
              </Typography>
              {experience.city && (
                <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}>
                  {experience.city}
                </Typography>
              )}
              {/* {experience.start_year && experience.end_year && (
                <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}>{experience.start_year} {experience?.end_year && '- ' + experience?.end_year}
                </Typography>)}

              {experience.activities && (
                <Typography variant="body2" sx={{ whiteSpace: 'normal', wordBreak: 'break-word' }}>
                  {expandedIndex === index ? experience.activities : `${experience.activities.slice(0, 50)}...`}{' '}
                  <a
                    href="#"
                    style={{ color: '#F15625', textDecoration: 'none' }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleToggleText(index);
                    }}
                  >
                    {expandedIndex === index ? 'See less' : 'See more'}
                  </a>
                </Typography>
              )} */}
            </Box>
            <Box>
              <IconButton onClick={() => handleOpenDialog('edit', experience)}>
                <FiEdit3 color="#F15625" />
              </IconButton>
              <IconButton onClick={() => hadleOpenDelete(experience)}>
                <AiOutlineDelete color="#F15625" />
              </IconButton>
            </Box>
          </Box>
        ))
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {dialogMode === 'add' ? 'Add Experience' : 'Edit Experience'}
          <img
            src="/assets/images/jobseekersettings/close.svg"
            alt="closeicon"
            style={{ cursor: 'pointer', width: '10px', height: '10px', position: 'absolute', top: '20px', right: '20px' }}
            onClick={handleCloseDialog}
          />
          <Box sx={{ paddingTop: 1 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={selectedOption === 'yes'}
                  onChange={(e) => {
                    const isChecked = e.target.checked;
                    setSelectedOption(isChecked ? 'yes' : 'no');
                  }}
                  color="primary"
                />
              }
              label="Is this your current company?"
            />
          </Box>
        </DialogTitle>
        <DialogContent
        >
          <FormProvider {...yesMethods}>
            <form onSubmit={yesHandleSubmit(handleFormSubmit)}>

              {selectedOption === 'yes' && (
                <>
                  {/* Yes */}
                  <Controller
                    name="currentCompany"
                    control={yesControl}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Current Company Name"
                        fullWidth
                        error={!!yesErrors.currentCompany}
                        helperText={yesErrors.currentCompany?.message}
                        sx={{ mb: 2 }}
                      />
                    )}
                  />
                  <Controller
                    name="currentRole"
                    control={yesControl}
                    render={({ field: { onChange, value, ref }, fieldState: { error } }) => (
                      <Autocomplete
                        fullWidth
                        options={_jobTitles}
                        value={value || null}
                        onChange={(_, newValue) => onChange(newValue)}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Current Job Title"
                            inputRef={ref}
                            error={!!yesErrors.currentRole}
                            helperText={yesErrors.currentRole?.message}
                            sx={{ mb: 2 }}
                          />
                        )}
                      />
                    )}
                  />
                  {/* <Box mb={2}>
                    <RHFDatePicker
                      name='currentStart_year'
                      control={yesControl}
                      label='Joining Date'
                      minDate={dayjs('1800-01-01')}
                      shouldDisableYear={(date) => date.isAfter(dayjs(), 'date')}
                    >
                    </RHFDatePicker>
                  </Box> */}

                  <Grid item xs={12} mb={2}>
                    <Controller
                      name="totalExperience"
                      control={yesControl}
                      render={({ field }) => (
                        <RHFTextField
                          {...field}
                          select
                          label="Total Experience"
                          control={yesControl}
                          sx={{ mb: 2 }}
                        >
                          {Experience.map((title, index) => (
                            <MenuItem key={index} value={title}>
                              {title}
                            </MenuItem>
                          ))}
                        </RHFTextField>
                      )}
                    />

                    <Grid item xs={12} >
                      <Controller
                        name="currentCity"
                        control={yesControl}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            label="Enter Current Job City"
                            fullWidth
                            error={!!yesErrors.currentCity}
                            helperText={yesErrors.currentCity?.message}
                          />
                        )}
                      />
                      {yesErrors.currentCity && (
                        <Typography color="error" sx={{ paddingLeft: "15px", fontSize: '12px' }}>
                          {yesErrors.currentCity.message}
                        </Typography>
                      )}
                    </Grid>
                  </Grid>
                  {/* <Controller
                    name="currentActivities"
                    control={yesControl}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Description"
                        multiline
                        rows={3}
                        fullWidth
                        error={!!yesErrors.currentActivities}
                        helperText={yesErrors.currentActivities?.message}
                        sx={{ mb: 2 }}
                      />
                    )}
                  /> */}


                  <DialogActions
                    sx={{
                      padding: '16px 0px',
                      background: 'white',
                      justifyContent: 'space-between',
                    }}
                  >
                    <LoadingButton
                      onClick={handleCloseDialog}
                      variant="contained"
                      sx={{
                        textTransform: 'none',
                        backgroundColor: '#F156251A',
                        color: '#F15625',
                        "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                      }}
                    >
                      Cancel
                    </LoadingButton>
                    <LoadingButton type="submit" variant="contained" color="primary" loading={yesSubmitting}>
                      {dialogMode === 'add' ? 'Save' : 'Save Changes'}
                    </LoadingButton>
                  </DialogActions>

                </>
              )}
            </form>
          </FormProvider>
          <FormProvider {...noMethods}>
            <form onSubmit={noHandleSubmit(handleFormSubmit)}>
              {selectedOption === 'no' && (
                <>
                  {/* No */}
                  <Controller
                    name="previousCompany"
                    control={noControl}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Previous Company Name"
                        fullWidth
                        error={!!noErrors.previousCompany}
                        helperText={noErrors.previousCompany?.message}
                        sx={{ mb: 2 }}
                      />
                    )}
                  />
                  <Controller
                    name="previousRole"
                    control={noControl}
                    render={({ field: { onChange, value, ref }, fieldState: { error } }) => (
                      <Autocomplete
                        fullWidth
                        options={_jobTitles}
                        value={value || null}
                        onChange={(_, newValue) => onChange(newValue)}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Previous Job Title"
                            inputRef={ref}
                            error={!!noErrors.previousRole}
                            helperText={noErrors.previousRole?.message}
                            sx={{ mb: 2 }}
                          />
                        )}
                      />
                    )}
                  />
                  <Controller
                    name="totalPreviousExperience"
                    control={noControl}
                    render={({ field }) => (
                      <RHFTextField
                        {...field}
                        select
                        label="Total Experience"
                        sx={{ mb: 2 }}
                      >
                        {Experience.map((title, index) => (
                          <MenuItem key={index} value={title}>
                            {title}
                          </MenuItem>
                        ))}
                      </RHFTextField>
                    )}
                  />
                  {/* <Grid container spacing={2} mb={2}>
                    <Grid item xs={6}>
                      <RHFDatePicker
                        name="previousStart_year"
                        control={noControl}
                        label="Joining Date"
                        minDate={dayjs('1800-01-01')}
                        shouldDisableYear={(date) => date.isAfter(dayjs(), 'date')}
                      />
                    </Grid>

                    <Grid item xs={6}>
                      <RHFDatePicker
                        name="previousEnd_year"
                        control={noControl}
                        label="Leaving Date"
                        minDate={dayjs('1800-01-01')}
                        shouldDisableYear={(date) => date.isAfter(dayjs(), 'date')}
                      />
                    </Grid>
                  </Grid> */}

                  {/* <Grid container spacing={2}> */}
                  {/* <Grid item xs={6} mb={2}>
                      <Controller
                        name="previousState"
                        control={noControl}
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
                            placeholder="Previous Job State"
                            isClearable
                            onChange={(option: { value: string; label: string } | null) => {
                              field.onChange(option ? option.label : null);
                              handleStateChange(option);
                            }}
                            value={stateOptions.find((option) => option.label === field.value) || null}
                          />
                        )}
                      />
                      {noErrors.previousState && (
                        <Typography color="error" sx={{ paddingLeft: "15px", fontSize: '12px' }}>
                          {noErrors.previousState.message}
                        </Typography>
                      )}
                    </Grid> */}
                  <Grid item xs={12} mb={2}>
                    <Controller
                      name="previousCity"
                      control={noControl}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          label="Enter Previous Job City"
                          fullWidth
                          error={!!noErrors.previousCity}
                          helperText={noErrors.previousCity?.message}
                        />
                      )}
                    />
                    {noErrors.previousCity && (
                      <Typography color="error" sx={{ paddingLeft: "15px", fontSize: '12px' }}>
                        {noErrors.previousCity.message}
                      </Typography>
                    )}
                  </Grid>
                  {/* </Grid> */}
                  {/* <Controller
                    name="previousActivities"
                    control={noControl}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Description"
                        multiline
                        rows={3}
                        fullWidth
                        error={!!noErrors.previousActivities}
                        helperText={noErrors.previousActivities?.message}
                        sx={{ mb: 2 }}
                      />
                    )}
                  /> */}


                  <DialogActions
                    sx={{
                      padding: '16px 0px',
                      background: 'white',
                      justifyContent: 'space-between',
                    }}
                  >
                    <LoadingButton
                      onClick={handleCloseDialog}
                      variant="contained"
                      sx={{
                        textTransform: 'none',
                        backgroundColor: '#F156251A',
                        color: '#F15625',
                        "&:hover": { backgroundColor: "#d04d20", color: '#FFFFFF' },
                      }}
                    >
                      Cancel
                    </LoadingButton>
                    <LoadingButton type="submit" variant="contained" color="primary" loading={noSubmitting}>
                      {dialogMode === 'add' ? 'Save' : 'Save Changes'}
                    </LoadingButton>
                  </DialogActions>
                </>
              )}
            </form>
          </FormProvider>
        </DialogContent>
      </Dialog >

      <Dialog open={alertDialogOpen} PaperProps={{
        style: { width: '500px' },
      }} onClose={() => setAlertDialogOpen(false)}>
        <DialogTitle>Delete Experience
          <IconButton
            aria-label="close"
            onClick={() => setAlertDialogOpen(false)}
            sx={{
              position: 'absolute',
              right: 25,
              top: 18,
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold',
            }}
          >
            X
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete your experience?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAlertDialogOpen(false)} color="inherit">Cancel</Button>
          <Button
            onClick={handleDelete}
            color="primary">Yes</Button>
        </DialogActions>
      </Dialog>
    </Box >
  );
};

export default ExperienceSection;
