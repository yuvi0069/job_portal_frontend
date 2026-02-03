'use client';

import ProfileView from "src/sections/admin/profile";
import { CreateLandingView } from "src/sections/admin/view/create-landing-view";
import { ProfileLandingView } from "src/sections/admin/view/profile-landing-view";

import withAuth from 'src/utils/auth';

const Page = () => {
  return <ProfileLandingView/>;
};

export default withAuth(Page, { allowedRoles: ['Admin','Super Admin'] });
