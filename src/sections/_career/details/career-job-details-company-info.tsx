import type { IJobProps } from 'src/types/job';
import type { PaperProps } from '@mui/material/Paper';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { paths } from 'src/routes/paths';

// ----------------------------------------------------------------------

type Props = PaperProps & {
  data: any;
  // company?: IJobProps['company'];
};

export function CareerJobDetailsCompanyInfo({ data, sx, ...other }: Props) {
  const defaultCompanyId = '1';

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 3,
        gap: 2,
        borderRadius: 2,
        display: 'flex',
        alignItems: 'center',
        bgcolor: 'transparent',
        ...sx,
      }}
      {...other}
    >
      {data?.company_logo && (
        <Box
          component="img"
          alt={data?.company_name}
          src={data?.company_logo}
          sx={{ width: 48, height: 48, borderRadius: 1 }}
        />
      )}

      <div>
        <Typography variant="h6">{data?.company_name}</Typography>
        <Link href={paths.companyProfile(data?.user_uuid)} variant="body2" color="primary">
          Company profiles
        </Link>
      </div>
    </Paper>
  );
}
