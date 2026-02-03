'use client';

import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import { useBoolean } from 'src/hooks/use-boolean';

import { _faqsSupport } from 'src/_mock';
import { CONFIG } from 'src/config-global';

import { Iconify } from 'src/components/iconify';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { PolicyHeader } from '../policy-header';
import { List, ListItem, ListItemIcon } from '@mui/material';
import Link from 'next/link';
import { paths } from 'src/routes/paths';
import { fontWeight } from '@mui/system';

// ----------------------------------------------------------------------

const iconPath = (name: string) => `${CONFIG.assetsDir}/assets/icons/support/${name}`;

// ----------------------------------------------------------------------

export function PrivacyPolicyView() {
  const [topic, setTopic] = useState('Payment');

  const openNavMobile = useBoolean();

  const handleChangeTopic = useCallback((event: React.SyntheticEvent, newValue: string) => {
    setTopic(newValue);
  }, []);

  useEffect(() => {
    if (openNavMobile.value) {
      openNavMobile.onFalse();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic]);

  return (
    <>
      <PolicyHeader />

      <Container component="section" sx={{ pb: { xs: 10, md: 15 } }}>
        <div className="mx-auto p-6">
          <Typography variant="h4" sx={{ mt: 6, fontWeight: 'bold' }}>
            INTRODUCTION
          </Typography>
          <Typography sx={{ mt: 2 }}>
            TressTalent (we, us, our) respects your privacy and complies with applicable data
            protection laws when handling your personal information. Personal information refers to
            any information about an identifiable individual.
          </Typography>
          <Typography sx={{ mt: 2 }}>
            This policy outlines how we collect, use, disclose, and protect your personal
            information when you use TressTalent’s services.
          </Typography>
          <Typography sx={{ mt: 2 }}>
            By using our platform, you consent to the practices described in this Privacy Policy.
          </Typography>

          <Typography variant="h4" sx={{ mt: 6, fontWeight: 'bold' }}>
            CHANGES TO THIS POLICY
          </Typography>
          <Typography sx={{ mt: 2 }}>
            We may update this Privacy Policy from time to time by posting a revised version on our
            platform. Changes will be effective from the date of publication.
          </Typography>

          <Typography variant="h4" sx={{ mt: 6, fontWeight: 'bold' }}>
            WHAT INFORMATION WE COLLECT
          </Typography>
          <Typography sx={{ mt: 2 }}>We collect personal information from:</Typography>
          <List sx={{ pl: 3 }}>
            {[
              'You, when you register, create a profile, post a job, apply for a job, or interact with our services.',
              'Third parties, where you have authorized this (e.g., linking your profile to social media accounts).',
              'Public sources, if the information is publicly available (e.g., professional portfolios linked to job applications).',
            ].map((text, index) => (
              <ListItem key={index}>
                <ListItemIcon sx={{ minWidth: '20px' }}>
                  <FiberManualRecordIcon sx={{ fontSize: '10px' }} />
                </ListItemIcon>

                {text}
              </ListItem>
            ))}
          </List>

          <Typography sx={{ mt: 2 }}>
            Providing some personal information is optional. However, if you do not provide certain
            details, you may not be able to use all our features.
          </Typography>

          <Typography variant="h4" sx={{ mt: 6, fontWeight: 'bold' }}>
            HOW WE USE YOUR INFORMATION
          </Typography>
          <List sx={{ pl: 3 }}>
            {[
              'Verify your identity and create your profile.',
              'Enable job seekers to apply for jobs and companies to post job listings.',
              'Connect employers and job seekers for recruitment purposes.',
              'Improve our services based on user interactions and feedback.',
              'Communicate with you about updates, promotions, or opportunities.',
              'Ensure security and fraud prevention.',
              'Comply with legal requirements.',
            ].map((text, index) => (
              <ListItem key={index}>
                <ListItemIcon sx={{ minWidth: '20px' }}>
                  <FiberManualRecordIcon sx={{ fontSize: '10px' }} />
                </ListItemIcon>

                {text}
              </ListItem>
            ))}
          </List>

          <Typography variant="h4" sx={{ mt: 6, fontWeight: 'bold' }}>
            DISCLOSURE OF YOUR INFORMATION
          </Typography>
          <Typography sx={{ mt: 2 }}>We may share your personal information with:</Typography>
          <List sx={{ pl: 3 }}>
            {[
              'Employers or job seekers, depending on your interactions on the platform.',
              'Service providers that help us operate the platform (e.g., hosting providers).',
              'Law enforcement or regulatory authorities when required by law.',
              'Any third party authorized by you.',
            ].map((text, index) => (
              <ListItem key={index}>
                <ListItemIcon sx={{ minWidth: '20px' }}>
                  <FiberManualRecordIcon sx={{ fontSize: '10px' }} />
                </ListItemIcon>

                {text}
              </ListItem>
            ))}
          </List>

          <Typography sx={{ mt: 2 }}>
            We do not sell or rent your personal information to third parties.
          </Typography>

          <Typography variant="h4" sx={{ mt: 6, fontWeight: 'bold' }}>
            PROTECTING YOUR INFORMATION
          </Typography>
          <Typography sx={{ mt: 2 }}>
            We implement security measures to protect your personal data from unauthorized access,
            loss, or misuse. These include:
          </Typography>
          <List sx={{ pl: 3 }}>
            {[
              'Secure encryption of sensitive data.',
              'Controlled access to user information.',
              'Regular security audits and updates.',
            ].map((text, index) => (
              <ListItem key={index}>
                <ListItemIcon sx={{ minWidth: '20px' }}>
                  <FiberManualRecordIcon sx={{ fontSize: '10px' }} />
                </ListItemIcon>

                {text}
              </ListItem>
            ))}
          </List>

          <Typography sx={{ mt: 2 }}>
            However, while we take steps to protect your information, we cannot guarantee complete
            security of data transmitted over the internet.
          </Typography>

          <Typography variant="h4" sx={{ mt: 6, fontWeight: 'bold' }}>
            INTERNET USE & COOKIES
          </Typography>
          <Typography sx={{ mt: 2 }}>
            We may use cookies to enhance your experience and analyze website traffic. You can
            manage cookie preferences in your browser settings, but disabling cookies may limit some
            features of our platform.
          </Typography>
          <Typography sx={{ mt: 2 }}>
            If you follow links to third-party sites, their privacy policies will apply to any data
            you provide them.
          </Typography>

          <Typography variant="h4" sx={{ mt: 6, fontWeight: 'bold' }}>
            ACCESSING AND UPDATING YOUR INFORMATION
          </Typography>
          <Typography sx={{ mt: 2 }}>
            You have the right to access and correct your personal information. You can update your
            details through your account settings or contact us for assistance.
          </Typography>
          <Typography sx={{ mt: 2 }}>
            If you request access or corrections, we may ask for verification to confirm your
            identity.
          </Typography>

          <Typography variant="h4" sx={{ mt: 6, fontWeight: 'bold' }}>
            CONTACT US
          </Typography>
          <Typography sx={{ mt: 2 }}>
            If you have questions about this Privacy Policy or wish to exercise your rights, please
            contact us at{' '}
            <Link
              href={paths.contact}
              style={{ fontWeight: 'bold', color: 'primary.main', textDecoration: 'none' }}
            >
              here
            </Link>
            .
          </Typography>

          <Typography sx={{ mt: 6, fontWeight: 'bold' }}>
            By using TressTalent, you acknowledge that you have read and understood this Privacy
            Policy.
          </Typography>
        </div>
      </Container>
    </>
  );
}
