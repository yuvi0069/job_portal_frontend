'use client';

import { CompleteMembershipLandingView } from 'src/sections/employer/view/complete-membership-landing-view';
// import { CONFIG } from 'src/config-global';
import withAuth from 'src/utils/auth'; 

// export const metadata = { title: `Employer Dashboard | Career - ${CONFIG.appName}` };

const Page = () => {
  return <CompleteMembershipLandingView />;
};

export default withAuth(Page, { allowedRoles: ['Employer'] });
