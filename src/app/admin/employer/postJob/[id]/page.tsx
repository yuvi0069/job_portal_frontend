'use client';

import { useParams } from "next/navigation";
import { PostjobLandingView } from "src/sections/admin/view/postjob-landing-view";

import withAuth from 'src/utils/auth'; 

const Page = () => {
  const params = useParams();

  const { id } = params;
  return <PostjobLandingView id={`${id}`}/>;
};

export default withAuth(Page, { allowedRoles: ['Admin','Super Admin'] });
