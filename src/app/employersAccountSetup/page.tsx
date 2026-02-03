'use client';

import EmployerAccountSetupLandingView from 'src/sections/employer/employeraccount/view/employeraccountsetup-landing-view';
import withAuth from 'src/utils/auth';
// import { CONFIG } from 'src/config-global';
// export const metadata = { title: `Account Setup - ${CONFIG.appName}` };

const Page = () => {
    return <EmployerAccountSetupLandingView />;
};

export default withAuth(Page, { allowedRoles: ['Employer'] });
