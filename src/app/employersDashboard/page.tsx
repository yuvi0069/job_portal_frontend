'use client';

import { DashboardLandingView } from 'src/sections/employer/view/dashboard-landing-view';
// import { CONFIG } from 'src/config-global';
import withAuth from 'src/utils/auth'; 

// export const metadata = { title: `Employer Dashboard | Career - ${CONFIG.appName}` };

const Page = () => {
  return <DashboardLandingView />;
};

export default withAuth(Page, { allowedRoles: ['Employer'] });
