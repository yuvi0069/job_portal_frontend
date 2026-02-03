'use client';

import { useParams } from "next/navigation";
import { JobseekerProfileLandingView } from "src/sections/admin/view/jobseekerprofile-landing-page";

import withAuth from 'src/utils/auth';

const Page = () => {

  const params = useParams();

  const { id } = params;
  return <JobseekerProfileLandingView id={`${id}`} />
};

export default withAuth(Page, { allowedRoles: ['Admin','Super Admin'] });
