'use client';

import { useParams } from "next/navigation";
import { EditJobseekerLandingView } from "src/sections/admin/view/editJobseeker-landing-view";

import withAuth from 'src/utils/auth'; 

const Page = () => {
  const params = useParams();

  const { id } = params;
  return <EditJobseekerLandingView id={`${id}`} />;
};

export default withAuth(Page, { allowedRoles: ['Admin','Super Admin'] });
