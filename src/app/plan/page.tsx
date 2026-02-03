'use client';

import { PlanLandingView } from 'src/sections/employer/view/plan-view';
// import { CONFIG } from 'src/config-global';
import withAuth from 'src/utils/auth'; 

// export const metadata = { title: `Employer Dashboard | Career - ${CONFIG.appName}` };

const Page = () => {
  return <PlanLandingView />;
};

export default withAuth(Page, { allowedRoles: ['Employer'] });
