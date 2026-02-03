'use client';

import { JobseekerSettingsLandingView } from 'src/sections/jobseeker/view/jobseekersettings-landing-view';
import withAuth from 'src/utils/auth';

// ----------------------------------------------------------------------
const Page = () => {
    return <JobseekerSettingsLandingView />
};

export default withAuth(Page, { allowedRoles: ['JobSeeker'] });