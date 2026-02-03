'use client';

import { CreateLandingView } from "src/sections/admin/view/create-landing-view";

import withAuth from 'src/utils/auth'; 

const Page = () => {
  return <CreateLandingView />;
};

export default withAuth(Page, { allowedRoles: ['Admin','Super Admin'] });
