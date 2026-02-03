'use client';

import { EmployerLandingView } from "src/sections/admin/view/employer-landing-view";

import withAuth from 'src/utils/auth'; 

const Page = () => {
  return <EmployerLandingView/>;
};

export default withAuth(Page, { allowedRoles: ['Admin','Super Admin'] });
