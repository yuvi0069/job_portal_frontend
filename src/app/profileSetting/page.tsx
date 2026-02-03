'use client';

import { ProfileLandingView } from 'src/sections/jobseeker/view/profile-landing-view';
import withAuth from 'src/utils/auth';

// ----------------------------------------------------------------------
const Page = () => {
    return <ProfileLandingView />
};

export default withAuth(Page, { allowedRoles: ['JobSeeker'] });