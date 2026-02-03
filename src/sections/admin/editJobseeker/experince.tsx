import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Button, Divider, Dialog, DialogTitle, DialogContent, DialogActions,
  IconButton, TextField,
  DialogContentText,
  Grid,
  MenuItem,
  Autocomplete,
  FormControlLabel,
} from '@mui/material';
import { FiEdit3 } from 'react-icons/fi';
import { AiOutlineDelete } from 'react-icons/ai';
import { useForm, Controller, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { RHFDatePicker, RHFTextField, RHFYearPicker } from 'src/components/hook-form';
import { State, City } from "country-state-city";
import Select from 'react-select';
import axios from 'axios';
import { api_route } from 'src/api/api';
import { LoadingButton } from '@mui/lab';
import dayjs from 'dayjs';
import { _jobTitles } from 'src/_mock';
import { Checkbox } from '@mui/material';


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
  timeline: string;
  activities: string;
  end_year: any;
  logo: string;
  experince_delete_id: string;
}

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
  id: any;
  fetchExp: () => Promise<void>;
};

const ExperienceSection = (
  { experiences, fetchExp, id }: Props
) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogMode, setDialogMode] = useState<'add' | 'edit'>('add');
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [fetchedExperiences, setFetchedExperiences] = useState<Experience[]>([]);
  const [deleteExperince, setDeleteExperince] = useState<Experience | null>(null);
  const [alertDialogOpen, setAlertDialogOpen] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<'yes' | 'no'>('yes'); // Default to "Yes"
  console.log('experiences', experiences);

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
      const token = localStorage.getItem('Admin Token');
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

        const response = await axios.post(api_route.AddExperienceByAdmin, experienceData, {
          headers: {
            'x-auth-token': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'user_uuid': id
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

        const response = await axios.put(api_route.UpdateExperienceByAdmin, editPayload, {
          headers: {
            'x-auth-token': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'user_uuid': id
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
  }

  const Experience = Array.from({ length: 10 }, (_, i) => {
    const start = i;
    const end = i + 1;
    return `${start}-${end} Year${end === 1 ? '' : 's'}`;
  });

  const handleDelete = async () => {
    try {
      const token = localStorage.getItem('Admin Token');

      const response = await axios.delete(
        `${api_route.DeleteExperienceByAdmin}?experience_uuid=${deleteExperince?.experience_uuid}`,
        {
          headers: {
            'user_uuid': id,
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
          <Box key={index} display="flex" alignItems="flex-start" mb={2} sx={{ mt: 4, width: '100%' }}>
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
