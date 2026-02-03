import type { MuiOtpInputProps } from 'mui-one-time-password-input';

import { MuiOtpInput } from 'mui-one-time-password-input';
import { Controller, useFormContext } from 'react-hook-form';
import { Control } from 'react-hook-form';
import FormHelperText from '@mui/material/FormHelperText';

// ----------------------------------------------------------------------

type RHFCodesProps = MuiOtpInputProps & {
  name: string;
  control?: Control<any>;
  helperText?: string;
  type?: string;
  error?: string;
};

export function RHFCode({ name, control, helperText, error, ...other }: RHFCodesProps) {
  const context = useFormContext();
  const formControl = context?.control;


  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div>
          <MuiOtpInput
            {...field}
            autoFocus
            gap={1.5}
            length={6}
            TextFieldsProps={{ error: !!error, placeholder: '-', hiddenLabel: true }}
            {...other}
          />

          {error && (
            <FormHelperText sx={{ px: 2 }} error>
              {error.message}
            </FormHelperText>
          )}
        </div>
      )}
    />
  );
}
