import React from 'react';
import type { BoxProps } from '@mui/material/Box';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';
import { Markdown } from 'src/components/markdown';

type Props = BoxProps & {
  profile: any;
};

const Summary = ({ sx, profile, ...other }: Props) => {
  const Description = profile?.company_description ? profile?.company_description : '-';
  console.log(profile?.company_vision);

  const CONTENT = `
<h5>Why Us</h5>
${
  profile?.company_vision ? (
    <ul>
      <li>{profile?.company_vision}</li>
    </ul>
  ) : (
    '-'
  )
}
`;

  const Offices = `
<h5>Our Offices</h5>
${
  profile?.company_vision ? (
    <ul>
      <li>${profile?.company_vision}</li>
    </ul>
  ) : (
    '-'
  )
}
`;

  return (
    <Box
      gap={4}
      display="flex"
      flexDirection="column"
      sx={{ overflowX: 'auto', wordBreak: 'break-word' }}
      {...other}
    >
      <Typography component="h6" variant="h5" sx={{ mb: 1 }}>
        About {profile?.company_name}
      </Typography>
      <Markdown content={Description} />
      {/* <Markdown content={CONTENT} /> */}
      {/* <Markdown content={Offices} /> */}
      <h3>Why Us</h3>
      <Typography>{profile?.company_vision ? profile?.company_vision : '-'}</Typography>
      <h3>Our Offices</h3>
      <Typography>{profile?.company_location ? profile?.company_location : '-'}</Typography>

      {/* <div>
        <Typography component="h6" variant="h5" sx={{ mb: 3 }}>
          Location
        </Typography>
        <Map locations={locationMap} sx={{ borderRadius: 2 }} />
      </div> */}
    </Box>
  );
};
export default Summary;
