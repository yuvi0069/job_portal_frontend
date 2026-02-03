'use client';

import withAuth from 'src/utils/auth';
import ProfileCompletedLandingView from 'src/sections/employer/employeraccount/view/profilecompleted-landing-view';

// ----------------------------------------------------------------------
const Page = () => {
    return <ProfileCompletedLandingView/>
    
};

export default withAuth(Page, { allowedRoles: ['Employer'] });