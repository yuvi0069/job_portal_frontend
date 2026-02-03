import { BoxProps, Button, Divider, Grid } from '@mui/material';
import { Container } from '@mui/material';
import React from 'react';
import Summary from '../sections/summary';
import CompanyDetailInfo from '../sections/company-info';
import { _mock } from 'src/_mock';
import { Advertisement } from 'src/sections/advertisement';
import Link from 'next/link';
import { paths } from 'src/routes/paths';

type Props = BoxProps & {
  profile: any;
};

const Description = ({ profile }: Props) => {
  const login = localStorage.getItem('LoginType');
  return (
    <>
      <Container
        sx={{
          pb: 10,
          mt: { xs: 5, md: 5 },
        }}
      >
        <Grid container spacing={{ xs: 5, md: 8 }}>
          <Grid item xs={12} md={7} lg={8}>
            <Summary profile={profile} />
          </Grid>
          <Grid
            item
            xs={12}
            md={5}
            lg={4}
            sx={{ gap: 5, display: 'flex', flexDirection: 'column' }}
          >
            <CompanyDetailInfo profile={profile} />

            <Advertisement
              title="Advertisement"
              description="Duis leo. Donec orci lectus, aliquam ut, faucibus non"
              imageUrl={_mock.image.career(2)}
              action={
                !login && (
                  <Link href={paths.signUp}>
                    <Button variant="contained" color="primary">
                      Go now
                    </Button>
                  </Link>
                )
              }
            />
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default Description;
