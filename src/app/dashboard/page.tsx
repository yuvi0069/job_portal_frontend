'use client';

import { DashboardLandingView } from 'src/sections/jobseeker/view/dashboard-landing-view';
import withAuth from 'src/utils/auth';

// ----------------------------------------------------------------------
const Page = () => {
    return <DashboardLandingView />
};

export default withAuth(Page, { allowedRoles: ['JobSeeker'] });