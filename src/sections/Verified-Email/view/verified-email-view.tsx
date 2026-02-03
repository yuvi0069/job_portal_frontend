'use client';

import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { CONFIG } from 'src/config-global';
import { SimpleLayout } from 'src/layouts/simple';

import { varBounce, MotionContainer } from 'src/components/animate';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { api_route } from 'src/api/api';
import { CircleLoadingScreen, LoadingScreen, SplashScreen } from 'src/components/loading-screen';

type ViewProps = {
  token: any;
};

const VerifiedEmailView = ({ token }: ViewProps) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    GetCompanyProfile(token);
  }, [token]);

  const GetCompanyProfile = async (token: any) => {
    setLoading(true);

    const tokenData = {
      token: token,
    };
    try {
      const response = await axios.post(api_route.EmaliVerificationView, tokenData, {
        headers: {
          'Content-Type': 'application/json',
          token: token,
        },
      });
      console.log(response.data.company_profile);
      setLoading(false);
    } catch (error) {
      console.error('API error:', error.response ? error.response.data : error.message);
    }
  };
  return (
    loading ? (
      <CircleLoadingScreen />
    ):
      <SimpleLayout content={{ compact: true }}>
        <MotionContainer>
          <m.div variants={varBounce().in}>
            <Box
              component="img"
              alt="Page not found!"
              src={`${CONFIG.assetsDir}/assets/illustrations/success.png`}
              sx={{
                mx: 'auto',
                width: 100,
                maxWidth: 1,
                height: 100,
              }}
            />
          </m.div>
          <m.div variants={varBounce().in}>
            <Typography variant="h3" sx={{ mb: 1 }}>
              Success!
            </Typography>
          </m.div>

          <m.div variants={varBounce().in}>
            <Typography sx={{ color: 'text.secondary', mb: 2 }}>
              Your email has been verified
            </Typography>
          </m.div>

          <m.div variants={varBounce().in}>
            <Button
              component={RouterLink}
              href="/dashboard"
              size="medium"
              variant="contained"
              sx={{ background: '#F15625', mb: 2 }}
            >
              Continue to Dashboard
            </Button>
          </m.div>

          <m.div variants={varBounce().in}>
            <Button
              component={RouterLink}
              href="/"
              size="medium"
              color="inherit"
              variant="outlined"
            >
              Back to home
            </Button>
          </m.div>
        </MotionContainer>
      </SimpleLayout>
    
  );
};

export default VerifiedEmailView;
