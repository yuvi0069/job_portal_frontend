'use client';

import { JobsalertLandingView } from 'src/sections/jobseeker/view/jobsalert-landing-view';
import withAuth from 'src/utils/auth';

// ----------------------------------------------------------------------
const Page = () => {
    return <JobsalertLandingView />
};

export default withAuth(Page, { allowedRoles: ['JobSeeker'] });