import type { IJobProps } from 'src/types/job';
import type { CardProps } from '@mui/material/Card';
import type { Theme, SxProps } from '@mui/material/styles';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';

import { fDate } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { fCurrency } from 'src/utils/format-number';

// ----------------------------------------------------------------------

type Props = CardProps & {
  data: any;
  // level: IJobProps['level'];
  // deadline: IJobProps['deadline'];
  // createdAt: IJobProps['createdAt'];
  // languages: IJobProps['languages'];
  // experience: IJobProps['experience'];
};

export function CareerJobDetailsInfo({
  sx,
  data,

  // level,
  // deadline,
  // createdAt,
  // languages,
  // experience,
  ...other
}: Props) {

  function formatDate(data: any) {
    const date = new Date(data);

    const day = String(date.getDate()).padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    const year = date.getFullYear();

    return `${day} ${month} ${year}`;
  }
  return (
    <Card
      sx={{
        p: 3,
        gap: 2,
        display: 'flex',
        flexDirection: 'column',
        ...sx,
      }}
      {...other}
    >
      <Item icon="solar:calendar-mark-outline" label="Date posted" value={formatDate(data?.created_date)} />

      {/* <Item
        icon="solar:hourglass-line-outline"
        label="Expiration date"
        value={formatDate(data?.expirationDate)}
        sx={{ color: 'error.main' }}
      /> */}

      <Item icon="carbon:increase-level" label="Experience"
        value={`${data?.experience}  exp`}
      />

      <Item icon="solar:banknote-2-outline" label="Salary"
        value={data?.min_salary === 0 || data?.max_salary === 0
          ? ' '
          : (typeof data?.min_salary === 'number'
            ? fCurrency(data?.min_salary)
            : data?.min_salary) +
          '-' +
          (typeof data?.max_salary === 'number'
            ? fCurrency(data?.max_salary)
            : data?.max_salary)}
      />

      <Item icon="solar:user-rounded-outline" label="Level" value={data?.job_level} />

      <Item icon="solar:book-outline" label="Education" value={data?.education} />

      <Item icon="mdi:gender-male-female" label="Gender" value={data?.gender} />

      <Item icon="solar:calendar-outline" label="Age" value={data?.age_group} />

      {/* <Item
        icon="carbon:translate"
        label="Language"
        value={typeof languages === 'string' ? languages : languages.join(', ')}
      /> */}
    </Card>
  );
}

// ----------------------------------------------------------------------

type ItemProps = {
  icon: string;
  label: string;
  value: string | null;
  sx?: SxProps<Theme>;
};

function Item({ icon, label, value, sx }: ItemProps) {
  return (
    <Box gap={2} display="flex" sx={{ typography: 'subtitle2' }}>
      <Iconify width={24} icon={icon} />
      <div>
        {label}
        <Box
          component="span"
          sx={{
            display: 'block',
            typography: 'body2',
            color: 'text.secondary',
            ...sx,
          }}
        >
          {value || '-'}
        </Box>
      </div>
    </Box>
  );
}
