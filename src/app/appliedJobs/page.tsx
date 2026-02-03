'use client';

import { AppliedjobLandingView } from 'src/sections/jobseeker/view/appliedjob-landing-view';
import withAuth from 'src/utils/auth';

// ----------------------------------------------------------------------
const Page = () => {
    return <AppliedjobLandingView />
};

export default withAuth(Page, { allowedRoles: ['JobSeeker'] });