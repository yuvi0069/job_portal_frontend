'use client';

import { JobseekerLandingView } from "src/sections/admin/view/jobseeker-landing-page";

import withAuth from 'src/utils/auth'; 

const Page = () => {
  return <JobseekerLandingView />;
};

export default withAuth(Page, { allowedRoles: ['Admin','Super Admin'] });
