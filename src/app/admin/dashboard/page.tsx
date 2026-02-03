'use client';

import { DashboardLandingView } from "src/sections/admin/view/dashboard-landing-view";

import withAuth from 'src/utils/auth'; 

const Page = () => {
  return <DashboardLandingView />;
};

export default withAuth(Page, { allowedRoles: ['Admin','Super Admin'] });
