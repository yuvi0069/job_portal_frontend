import type { TextFieldProps } from '@mui/material/TextField';
import { Control, Controller, useFormContext } from 'react-hook-form';
import TextField from '@mui/material/TextField';

// ----------------------------------------------------------------------

type Props = TextFieldProps & {
  name: string;
  control?: Control<any>;
  // label?: string;
  helperText?: string;
  type?: string;
};

export function RHFTextField({
  name,
  label,
  helperText,
  type = 'text',
  control,
  ...other
}: Props) {
  const context = useFormContext();
  const formControl = context?.control;

  return (
    <Controller
      name={name}
      control={control || formControl}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          fullWidth
          type={type}
          value={type === 'number' && field.value === 0 ? '' : field.value}
          onChange={(event) => {
            const inputValue = event.target.value;
            if (type === 'number') {
              field.onChange(inputValue === '' ? '' : Number(inputValue));
            } else {
              field.onChange(inputValue);
            }
          }}
          error={!!error}
          helperText={error?.message || helperText}
          inputProps={{
            autoComplete: 'off',
          }}
          label={label}
          {...other}
        />
      )}
    />
  );
}
