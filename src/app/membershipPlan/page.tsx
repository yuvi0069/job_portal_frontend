'use client';

import { MembershipPlanLandingView } from 'src/sections/employer/view/membership-plan-landing-view';
// import { CONFIG } from 'src/config-global';
import withAuth from 'src/utils/auth'; 

// export const metadata = { title: `Employer Dashboard | Career - ${CONFIG.appName}` };

const Page = () => {
  return <MembershipPlanLandingView />;
};

export default withAuth(Page, { allowedRoles: ['Employer'] });
