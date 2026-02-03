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
import { Grid, InputLabel } from '@mui/material';

type IJobFiltersWithGender = IJobFiltersProps & { gender?: string | null };

type CareerFiltersProps = {
    sx?: SxProps<Theme>;
    filters: UseSetStateReturn<IJobFiltersWithGender>;
    onSearch: () => void;
    options: {
        keywords: string[];
    };
};

export function CadidateFilter({ onSearch, filters, options, sx }: CareerFiltersProps) {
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

    const genderOptions = ["Male", "Female", "Other"];

    const renderGenderSelect = (
        <Autocomplete
            sx={{ width: 1 }}
            options={genderOptions}
            value={state.gender}
            onChange={(event, newValue: string | null) => setState({ gender: newValue })}
            renderInput={(params) => (
                <TextField
                    {...params}
                    hiddenLabel
                    placeholder="Select Gender"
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

  const renderKeyword = (
    <Autocomplete
      sx={{ width: 1 }}
      options={options.keywords}
      value={state.keyword}
      clearIcon={state.keyword ? undefined : null}
      onChange={(event, newValue: string | null) => setState({ keyword: newValue })}
      renderInput={(params) => (
        <TextField
          {...params}
          hiddenLabel
          placeholder="Job role, keywords..."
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
                <Grid item xs={3.7}>
                    {renderKeyword}
                </Grid>
                <Grid item xs={3.7}>
                    {renderLocation}
                </Grid>
                <Grid item xs={3.7}>
                    {renderGenderSelect}
                </Grid>
                <Grid item xs={0.3}>
                    <Button size="medium" variant="contained" color="primary" sx={{height:'54px'}} onClick={onSearch}>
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
                {renderLocation}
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

    const value = state[name];

    return (
        <FormControl fullWidth size={size} hiddenLabel sx={{ maxWidth: { md: 180 }, ...sx }}>
            <Select
                multiple
                displayEmpty
                value={value}
                inputProps={{
                    id: `${name}-filter-select`,
                }}
                onChange={(event) => {
                    const newValue =
                        typeof event.target.value === 'string'
                            ? event.target.value.split(',')
                            : event.target.value;

                    setField(name, newValue);
                }}
                renderValue={(selected) => {
                    if (Array.isArray(selected) && selected?.length) {
                        return (
                            <Typography variant="subtitle2" component="span">
                                {selected.join(', ')}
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
                {options.map((option) => (
                    <MenuItem key={option} value={option}>
                        <Checkbox
                            size="small"
                            checked={(state[name] as string[])?.includes(option)}
                            sx={{ [`&.${checkboxClasses.root}`]: { p: 0, mr: 1 } }}
                        />

                        {option}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}
