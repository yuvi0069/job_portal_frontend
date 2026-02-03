import type { IJobFiltersProps } from 'src/types/job';
import type { Theme, SxProps } from '@mui/material/styles';
import type { UseSetStateReturn } from 'src/hooks/use-set-state';
import type { FormControlProps } from '@mui/material/FormControl';

import { useState, useCallback, useEffect } from 'react';

import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import Popover from '@mui/material/Popover';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';
import Autocomplete from '@mui/material/Autocomplete';
import InputAdornment from '@mui/material/InputAdornment';
import Checkbox, { checkboxClasses } from '@mui/material/Checkbox';
import { useBoolean } from 'src/hooks/use-boolean';
import { fCurrency } from 'src/utils/format-number';
import { Iconify } from 'src/components/iconify';
import { State } from 'country-state-city';
import StateSelect from 'react-select';
import { Grid } from '@mui/material';

type CareerFiltersProps = {
  sx?: SxProps<Theme>;
  filters: UseSetStateReturn<IJobFiltersProps>;
  onSearch: () => void;
  options: {
    types: string[];
    levels: string[];
    keywords: string[];
    benefits: string[];
    categories: string[];
  };
};

export function CareerFilters({ onSearch, filters, options, sx }: CareerFiltersProps) {
  const { state, setState, onResetState } = filters;

  const openForm = useBoolean();

  const [openSalary, setOpenSalary] = useState<HTMLElement | null>(null);

  const [selectedState, setSelectedState] = useState<{ value: string; label: string } | null>(null);
  const stateOptions: { value: string; label: string }[] = State.getStatesOfCountry('IN').map(
    (state) => ({
      value: state.isoCode,
      label: state.name,
    })
  );

  const handleStateChange = (selectedOption: { value: string; label: string } | null) => {
    if (selectedOption) {
      if (selectedOption.label !== filters.state.location) {
        filters.setState({ location: selectedOption.label });
        setSelectedState(selectedOption);
      }
    } else {
      if (filters.state.location !== null) {
        filters.setState({ location: null });
        setSelectedState(null);
      }
    }
  };

  useEffect(() => {
    if (state.location && selectedState?.label !== state.location) {
      const matchedState = stateOptions.find((option) => option.label === state.location);
      setSelectedState(matchedState || null);
    }
  }, [state.location, selectedState, stateOptions]);

  const handleOpenSalary = useCallback((event: React.MouseEvent<HTMLElement>) => {
    setOpenSalary(event.currentTarget);
  }, []);

  const handleCloseSalary = useCallback(() => {
    setOpenSalary(null);
  }, []);

  const renderKeyword = (
    <Autocomplete
      sx={{ width: 1 }}
      options={options.keywords}
      value={state.keyword}
      onChange={(event, newValue: string | null) => setState({ keyword: newValue })}
      clearIcon={state.keyword ? undefined : null}
      renderInput={(params) => (
        <TextField
          {...params}
          hiddenLabel
          placeholder="Job title, keywords..."
          InputProps={{
            ...params.InputProps,
            autoComplete: 'search',
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="carbon:search" sx={{ color: 'text.disabled', ml: 0.5 }} />
              </InputAdornment>
            ),
          }}
        />
      )}
    />
  );

  const renderLocation = (
    <StateSelect
      styles={{
        control: (base: any) => ({
          ...base,
          borderRadius: '8px',
          padding: '9.5px',
          zIndex: 10,
          border: 'none',
          backgroundColor: 'rgb(246, 247, 248)',
          '&:hover': {
            backgroundColor: '#EDEFF1',
          },
        }),
        menu: (base: any) => ({
          ...base,
          zIndex: 20,
        }),
        placeholder: (base: any) => ({
          ...base,
          color: '#919EAB',
        }),
        dropdownIndicator: (base: any) => ({
          ...base,
          color: '#637381',
          transform: 'scale(1,0.9)',
        }),
      }}
      options={stateOptions}
      placeholder="Location"
      isClearable
      onChange={handleStateChange}
      value={selectedState || null}
    />
  );

  const renderCategories = (
    <Autocomplete
      sx={{ width: 1 }}
      options={options.categories}
      value={state.categories}
      clearIcon={state.categories ? undefined : null}
      onChange={(event, newValue: string | null) => setState({ categories: newValue })}
      renderInput={(params) => (
        <TextField
          {...params}
          hiddenLabel
          placeholder="Categories"
          InputProps={{
            ...params.InputProps,
            autoComplete: 'search',
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="carbon:baggage-claim" sx={{ color: 'text.disabled', ml: 0.5 }} />
              </InputAdornment>
            ),
          }}
        />
      )}
    />
  );

  const renderSalary = (size?: FormControlProps['size']) => (
    <>
      <FormControl
        fullWidth
        hiddenLabel
        size={size}
        onClick={handleOpenSalary}
        sx={{ maxWidth: { md: 180 } }}
      >
        <Select
          open={false}
          displayEmpty
          value=""
          inputProps={{
            id: `salary-filter-select`,
          }}
          renderValue={() => {
            const min = state.salary[0];
            const max = state.salary[1];

            if (min === 0 && max > min) {
              return (
                <Typography variant="body2" sx={{ color: 'text.disabled' }}>
                  Salary ranges
                </Typography>
              );
            }
            return (
              <Typography variant="subtitle2" component="span">{`${fCurrency(
                min
              )} - ${fCurrency(max)}`}</Typography>
            );
          }}
        />
      </FormControl>

      <Popover
        open={!!openSalary}
        onClose={handleCloseSalary}
        anchorEl={openSalary}
        anchorOrigin={{ vertical: 'center', horizontal: 'center' }}
        transformOrigin={{ vertical: 'center', horizontal: 'center' }}
        slotProps={{
          paper: {
            sx: {
              pt: 3,
              pb: 1,
              px: 5,
              width: 1,
              maxWidth: 360,
              overflow: 'unset',
            },
          },
        }}
      >
        <Typography variant="overline" sx={{ mb: 6, display: 'block', color: 'text.disabled' }}>
          Value based on 1 month
        </Typography>

        <Slider
          marks
          step={1000}
          min={3000}
          max={500000}
          valueLabelDisplay="on"
          valueLabelFormat={(value) => `₹${value}`}
          value={state.salary}
          onChange={(event: Event, newValue: number | number[]) =>
            setState({ salary: newValue as number[] })
          }
        />
        <Button
          variant="outlined"
          size="small"
          onClick={() => {
            setState({ salary: [0, 100000] }); 
            handleCloseSalary(); 
          }}
        >
          Reset
        </Button>
      </Popover>
    </>
  );

  const renderDesktop = (
    <Box
      sx={{
        gap: 2,
        flexDirection: 'column',
        display: { xs: 'none', md: 'flex' },
        ...sx,
      }}
    >
      <Grid container width="100%" gap={1} display="flex" alignItems="center">
        <Grid item xs={2.15}>
          {renderKeyword}
        </Grid>
        <Grid item xs={2.15}>
          {renderCategories}
        </Grid>
        <Grid item xs={2.15}>
          {renderLocation}
        </Grid>
        <Grid item xs={2.15}>
          <FilterSelect
            name="type"
            label="Job type"
            filters={filters}
            options={options.types}
          />
        </Grid>
        <Grid item xs={2.15}>
          <FilterSelect
            name="level"
            label="All levels"
            filters={filters}
            options={options.levels}
          />
        </Grid>
        <Grid item xs={0.8}>
          {/* {renderSalary('small')} */}
          <Button size="medium" variant="contained" color="primary" sx={{ height: "52px" }} onClick={onSearch}>
            <Iconify icon="carbon:search" />
          </Button>
        </Grid>
      </Grid>
    </Box>
  );

  const renderMobile = (
    <>
      <Box
        sx={{
          textAlign: 'right',
          display: { md: 'none' },
          ...sx,
        }}
      >
        <Button
          color="inherit"
          variant="contained"
          startIcon={<Iconify icon="solar:filter-outline" />}
          onClick={openForm.onTrue}
        >
          Filters
        </Button>
      </Box>
      <Drawer
        anchor="right"
        open={openForm.value}
        onClose={openForm.onFalse}
        PaperProps={{
          sx: {
            p: 3,
            gap: 2.5,
            width: 280,
            display: 'flex',
            flexDirection: 'column',
          },
        }}
      >
        {renderKeyword}
        {renderCategories}
        {renderLocation}
        <FilterSelect name="type" label="Job type" filters={filters} options={options.types} />
        <FilterSelect name="level" label="All levels" filters={filters} options={options.levels} />
        {renderSalary('medium')}
        <FilterSelect
          name="benefits"
          label="Benefits"
          filters={filters}
          options={options.benefits}
        />
        <Button
          size="large"
          variant="contained"
          startIcon={<Iconify icon="carbon:search" />}
          onClick={onSearch}
        >
          Search
        </Button>
      </Drawer>
    </>
  );

  return (
    <>
      {renderDesktop}
      {renderMobile}
    </>
  );
}

// ----------------------------------------------------------------------

type FilterSelectProps = {
  label: string;
  options: string[];
  sx?: SxProps<Theme>;
  name: keyof IJobFiltersProps;
  size?: FormControlProps['size'];
  filters: UseSetStateReturn<IJobFiltersProps>;
};

export function FilterSelect({ sx, name, size, label, options, filters }: FilterSelectProps) {
  const { state, setField } = filters;

  const value = state[name] as string | undefined;

  const handleToggle = (selectedOption: string) => {
    if (value === selectedOption) {
      setField(name, '');
    } else {
      setField(name, selectedOption);
    }
  };

  return (
    <FormControl fullWidth size={size} hiddenLabel sx={{ ...sx }}>
      <Select
        displayEmpty
        value={value ?? ''}
        renderValue={(selected) => {
          if (selected) {
            return (
              <Typography variant="subtitle2" component="span">
                {selected}
              </Typography>
            );
          }
          return (
            <Typography variant="body2" sx={{ color: 'text.disabled' }}>
              {label}
            </Typography>
          );
        }}
      >
        {options.map((option) => {
          const isChecked = value === option;

          return (
            <MenuItem
              key={option}
              value={option}
              onClick={() => handleToggle(option)}
            >
              <Checkbox
                size="small"
                checked={isChecked}
                sx={{ [`&.${checkboxClasses.root}`]: { p: 0, mr: 1 } }}
              />
              {option}
            </MenuItem>
          );
        })}
      </Select>
    </FormControl>
  );
}
